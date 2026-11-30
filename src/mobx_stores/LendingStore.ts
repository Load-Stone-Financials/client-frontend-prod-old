import { makeAutoObservable, runInAction } from "mobx";
import { api, apiErrorMessage } from "@/lib/api";
import type {
  Bank,
  BusinessDetailsForm,
  ConsentStatus,
  KeyFacts,
  DisbursementAccount,
  LoanApplicationForm,
  LoanConfig,
  LoanDetail,
  LoanQuote,
  LoanPaymentRecord,
  LoanSummary,
  OnboardingStatus,
  RepaymentOption,
  RepaymentSummary,
  ResolvedAccount,
  SavedCard,
  VirtualAccount,
} from "@/types/lending";

type Result<T> = { ok: true; data: T; message?: string } | { ok: false; message: string };

async function run<T>(fn: () => Promise<{ data: { data?: T; message?: string } }>, fallback?: string): Promise<Result<T>> {
  try {
    const res = await fn();
    const body = res.data ?? {};
    // Our endpoints wrap results as { data, message }; data may legitimately be null.
    const data = body && typeof body === "object" && "data" in body ? body.data : body;
    return { ok: true, data: data as T, message: body?.message };
  } catch (error) {
    return { ok: false, message: apiErrorMessage(error, fallback) };
  }
}

/** Onboarding + loans for the bank-account lending flow. */
export class LendingStore {
  onboarding: OnboardingStatus | null = null;
  onboardingLoading = false;
  banks: Bank[] = [];
  account: DisbursementAccount | null = null;
  config: LoanConfig | null = null;
  loans: LoanSummary[] = [];
  loansLoading = false;
  loansError = "";

  constructor() {
    makeAutoObservable(this, {}, { autoBind: true });
  }

  get onboardingComplete() {
    return this.onboarding?.completed === true;
  }

  async fetchOnboarding() {
    this.onboardingLoading = true;
    const res = await run<OnboardingStatus>(() => api.get("/onboarding/status"));
    runInAction(() => {
      this.onboardingLoading = false;
      if (res.ok) this.onboarding = res.data;
    });
    return res;
  }

  async saveBusiness(form: BusinessDetailsForm) {
    const payload: Record<string, unknown> = {
      businessName: form.businessName.trim(),
      businessType: form.businessType,
      industry: form.industry,
      businessAddress: form.businessAddress.trim(),
      state: form.state.trim(),
      city: form.city.trim(),
      monthlySales: Number(String(form.monthlySales).replace(/[^\d.]/g, "")),
      businessDuration: form.businessDuration,
      registered: form.registered,
    };
    const expenses = String(form.monthlyExpenses ?? "").replace(/[^\d.]/g, "");
    if (expenses) payload.monthlyExpenses = Number(expenses);
    if (form.registered && form.rcNum.trim()) payload.rcNum = form.rcNum.trim();
    const res = await run(() => api.put("/onboarding/business", payload), "Could not save your business details.");
    if (res.ok) await this.fetchOnboarding();
    return res;
  }

  async fetchBanks() {
    if (this.banks.length) return { ok: true as const, data: this.banks };
    const res = await run<Bank[]>(() => api.get("/onboarding/banks"), "Could not load banks.");
    runInAction(() => {
      if (res.ok) this.banks = res.data;
    });
    return res;
  }

  async fetchAccount() {
    const res = await run<DisbursementAccount | null>(() => api.get("/onboarding/bank-account"));
    runInAction(() => {
      if (res.ok) this.account = res.data;
    });
    return res;
  }

  resolveAccount(bankCode: string, accountNumber: string) {
    return run<ResolvedAccount>(
      () => api.post("/onboarding/bank-account/resolve", { bankCode, accountNumber }),
      "We couldn't find that account. Check the number and bank.",
    );
  }

  async saveAccount(bankCode: string, accountNumber: string) {
    const res = await run<DisbursementAccount>(
      () => api.post("/onboarding/bank-account", { bankCode, accountNumber }),
      "Could not save this bank account.",
    );
    if (res.ok) {
      runInAction(() => {
        this.account = res.data;
      });
      await this.fetchOnboarding();
    }
    return res;
  }

  async uploadIdDocument(idType: string, file: File, idNumber?: string) {
    const form = new FormData();
    form.append("idType", idType);
    if (idNumber) form.append("idNumber", idNumber);
    form.append("file", file);
    const res = await run(() => api.post("/onboarding/identity/document", form), "Could not upload your ID.");
    if (res.ok) await this.fetchOnboarding();
    return res;
  }

  /** Liveness selfie matched against the BVN photo (Dojah via /users/bvn/add-selfie). */
  async submitSelfie(base64Jpeg: string): Promise<Result<{ matched: boolean }>> {
    const clean = base64Jpeg.includes(",") ? base64Jpeg.split(",")[1] : base64Jpeg;
    try {
      const res = await api.post("/users/bvn/add-selfie", { selfie_image: clean });
      if (res.data?.error) return { ok: false, message: res.data.message || "Face verification failed." };
      const matched = res.data?.dataResponse?.isLivenessMatched === true;
      if (!matched) {
        return { ok: false, message: "Your selfie didn't match your BVN photo. Face the camera in good light, remove glasses or caps, and try again." };
      }
      await this.fetchOnboarding();
      return { ok: true, data: { matched } };
    } catch (error) {
      return { ok: false, message: apiErrorMessage(error, "Face verification failed. Please try again.") };
    }
  }

  async fetchConfig() {
    if (this.config) return { ok: true as const, data: this.config };
    const res = await run<LoanConfig>(() => api.get("/loan-applications/config"));
    runInAction(() => {
      if (res.ok) this.config = res.data;
    });
    return res;
  }

  quote(amount: number, loanTenor: string, loanType?: string) {
    return run<LoanQuote>(() =>
      api.get("/loan-applications/quote", { params: { amount, loanTenor, loanType } }),
    );
  }

  async applyForLoan(form: LoanApplicationForm, keyFacts: KeyFacts) {
    const res = await run<LoanSummary>(
      () =>
        api.post("/loan-applications", {
          amount: Number(String(form.amount).replace(/[^\d.]/g, "")),
          loanType: form.loanType,
          loanTenor: form.loanTenor,
          reason: form.reason,
          note: form.note?.trim() || undefined,
          // The borrower ticked "I accept" on exactly these key facts.
          acceptKeyFacts: true,
          keyFactsVersion: keyFacts.version,
          quotedTotalRepayment: keyFacts.totalRepayment,
        }),
      "Could not submit your loan request.",
    );
    if (res.ok) await this.fetchLoans();
    return res;
  }

  async fetchLoans() {
    this.loansLoading = true;
    this.loansError = "";
    const res = await run<LoanSummary[]>(() => api.get("/loan-applications"), "Could not load your loans.");
    runInAction(() => {
      this.loansLoading = false;
      if (res.ok) this.loans = res.data;
      else this.loansError = res.message;
    });
    return res;
  }

  fetchLoan(id: string) {
    return run<LoanDetail>(() => api.get(`/loan-applications/${id}`), "Could not load this loan.");
  }

  // --------------------------------------------------------------- consent

  consentStatus() {
    return run<ConsentStatus>(() => api.get("/onboarding/consent"));
  }

  recordConsent(current: ConsentStatus["current"]) {
    return run<ConsentStatus>(
      () => api.post("/onboarding/consent", { termsVersion: current.terms, privacyVersion: current.privacy, channel: "web" }),
      "Could not save your acceptance. Please try again.",
    );
  }

  // ------------------------------------------------------------ repayments

  repaymentSummary(loanId: string) {
    return run<RepaymentSummary>(() => api.get(`/repayments/loans/${loanId}`), "Could not load your repayment details.");
  }

  /** Starts a Paystack checkout and returns the page to send the borrower to. */
  startCheckout(loanId: string, option: RepaymentOption, amount?: number) {
    return run<{ reference: string; amount: number; authorizationUrl: string }>(
      () => api.post(`/repayments/loans/${loanId}/checkout`, { option, amount }),
      "Could not start the payment.",
    );
  }

  verifyPayment(reference: string) {
    return run<LoanPaymentRecord>(() => api.get(`/repayments/verify/${encodeURIComponent(reference)}`), "Could not confirm this payment.");
  }

  paymentHistory(loanId?: string) {
    return run<LoanPaymentRecord[]>(() => api.get("/repayments/history", { params: { loanId } }));
  }

  paymentMethods() {
    return run<{ autoDebit: boolean; cards: SavedCard[]; virtualAccount: VirtualAccount }>(() => api.get("/repayments/methods"));
  }

  setAutoDebit(enabled: boolean) {
    return run<{ autoDebit: boolean }>(() => api.patch("/repayments/auto-debit", { enabled }), "Could not update automatic repayments.");
  }

  removeCard(id: string) {
    return run(() => api.delete(`/repayments/cards/${id}`), "Could not remove this card.");
  }

  virtualAccount() {
    return run<VirtualAccount>(() => api.get("/repayments/virtual-account"));
  }

  requestVirtualAccount() {
    return run<VirtualAccount>(() => api.post("/repayments/virtual-account"), "Could not create your repayment account.");
  }

  /** The loan currently in progress, if any (only one is allowed at a time). */
  get openLoan(): LoanSummary | undefined {
    return this.loans.find((l) => ["new", "pending_disburse", "disbursed", "overdue", "unpaid", "defaulted"].includes(l.status));
  }

  reset() {
    this.onboarding = null;
    this.account = null;
    this.loans = [];
  }
}
