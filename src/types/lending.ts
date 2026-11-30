export type OnboardingStepKey = "bvn" | "business" | "bankAccount" | "identity";

export interface OnboardingStep {
  key: OnboardingStepKey;
  title: string;
  completed: boolean;
  detail?: string;
}

export interface OnboardingStatus {
  completed: boolean;
  nextStep: OnboardingStepKey | null;
  steps: OnboardingStep[];
}

export interface Bank {
  name: string;
  code: string;
}

export interface ResolvedAccount {
  bankCode: string;
  bankName: string;
  accountNumber: string;
  accountName: string;
}

export interface DisbursementAccount {
  bankCode: string;
  bankName: string;
  accountNumber: string; // masked
  accountName: string;
  nameMatch: "personal" | "business";
  verifiedAt: string;
}

export interface BusinessDetailsForm {
  businessName: string;
  businessType: string;
  industry: string;
  businessAddress: string;
  state: string;
  city: string;
  monthlySales: string;
  monthlyExpenses: string;
  businessDuration: string;
  registered: boolean;
  rcNum: string;
}

export interface LoanConfig {
  minAmount: number;
  maxAmount: number;
  tenors: string[];
  loanTypes: string[];
  requiredGuarantors: number;
}

export interface KeyFacts {
  version: string;
  lender: string;
  amount: number;
  amountPaidToYou: number;
  fees: { name: string; amount: number }[];
  totalFees: number;
  loanTenor: string;
  tenorDays: number;
  monthlyInterestRate: number;
  totalInterestRate: number;
  totalInterest: number;
  costOfCredit: number;
  totalRepayment: number;
  installments: {
    count: number;
    amount: number;
    everyDays: number;
    schedule: { number: number; estimatedDueDate: string; amount: number }[];
  };
  latePenalty: { percent: number; description: string };
  earlyRepayment: string;
  repaymentMethods: string[];
  disbursement: string;
  /** Present on a loan: when the borrower accepted these terms. */
  acceptedAt?: string;
}

export interface ConsentStatus {
  required: boolean;
  current: { terms: string; privacy: string };
  accepted: {
    terms: { version: string; acceptedAt: string } | null;
    privacy: { version: string; acceptedAt: string } | null;
  };
}

export interface LoanQuote {
  amount: number;
  loanTenor: string;
  monthlyInterestRate: string | null;
  totalInterestRate: string | null;
  totalRepayment: number;
  totalInterest: number;
  installmentAmount: number;
  schedule: string[];
  finalPaybackDate: string | null;
  keyFacts: KeyFacts;
}

export type LoanStatus =
  | "new"
  | "pending_disburse"
  | "disbursed"
  | "overdue"
  | "unpaid"
  | "defaulted"
  | "paid"
  | "rejected"
  | "writtenOff"
  | "closed";

export interface LoanSummary {
  id: string;
  amount: number;
  loanType: string;
  loanTenor: string;
  reason: string;
  interest: number | null;
  status: LoanStatus;
  approvalStatus: "pending" | "approved" | "rejected";
  totalRepayment: number | null;
  totalPaidBack: number;
  paybackDate: string | null;
  approvedAt: string | null;
  disbursedAt: string | null;
  createdAt: string | null;
  underwriterNote: string | null;
  disbursementChannel: "wallet" | "bank_account";
  disbursementAccount: { bankName: string; accountNumber: string; accountName: string } | null;
  disbursementStatus: "initiated" | "otp_required" | "processing" | "success" | "failed" | "reversed" | null;
  /** An instalment is past its due date and not fully paid. */
  overdue?: boolean;
  overdueSince?: string | null;
  /** The key facts the borrower accepted when they applied. */
  keyFacts?: KeyFacts | null;
}

export interface LoanRepaymentRow {
  /** The installment's full amount. */
  amount: number;
  /** What is still owed on it. */
  remaining?: number;
  status: string;
  dueDate: string;
  paid: number;
  paidAt: string | null;
}

export interface SavedCard {
  id: string;
  brand?: string;
  last4?: string;
  bank?: string;
  expMonth?: string;
  expYear?: string;
}

export interface VirtualAccount {
  status: "none" | "pending" | "active" | "failed";
  accountNumber?: string | null;
  accountName?: string | null;
  bankName?: string | null;
  error?: string | null;
}

export interface RepaymentSummary {
  loanId: string;
  status: LoanStatus;
  repayable: boolean;
  outstanding: number;
  due: { amount: number; dueDate: string | null; overdue: boolean };
  totalRepayment: number | null;
  totalPaidBack: number;
  autoDebit: boolean;
  card: SavedCard | null;
  virtualAccount: VirtualAccount;
}

export interface LoanPaymentRecord {
  id: string;
  reference: string;
  loanId: string | null;
  amount: number;
  channel: "checkout" | "auto_debit" | "bank_transfer";
  status: "pending" | "success" | "failed";
  applied: boolean;
  appliedAmount: number;
  unappliedAmount: number;
  payerDetail: string | null;
  failureReason: string | null;
  paidAt: string | null;
  createdAt: string;
  /** Paystack's own status, returned by verify (e.g. "abandoned"). */
  providerStatus?: string | null;
}

export type RepaymentOption = "due" | "payoff" | "custom";

export interface LoanDetail extends LoanSummary {
  repayments: LoanRepaymentRow[];
}

export interface LoanApplicationForm {
  amount: string;
  loanType: string;
  loanTenor: string;
  reason: string;
  note: string;
}

/** What the borrower should read for each backend state. */
export function loanStage(loan: LoanSummary): { label: string; tone: "pending" | "approved" | "active" | "paid" | "failed" | "unpaid" } {
  switch (loan.status) {
    case "new":
      return { label: "Under review", tone: "pending" };
    case "pending_disburse":
      return loan.disbursementStatus === "processing" || loan.disbursementStatus === "otp_required"
        ? { label: "Paying out", tone: "active" }
        : { label: "Approved", tone: "approved" };
    case "disbursed":
      return loan.overdue ? { label: "Overdue", tone: "unpaid" } : { label: "Active", tone: "active" };
    case "overdue":
    case "unpaid":
    case "defaulted":
      return { label: "Overdue", tone: "unpaid" };
    case "paid":
    case "closed":
      return { label: "Repaid", tone: "paid" };
    case "rejected":
      return { label: "Declined", tone: "failed" };
    default:
      return { label: loan.status, tone: "pending" };
  }
}

/** Loans that are paid out and still being repaid. */
export const REPAYING_STATUSES: LoanStatus[] = ["disbursed", "overdue", "unpaid", "defaulted"];
