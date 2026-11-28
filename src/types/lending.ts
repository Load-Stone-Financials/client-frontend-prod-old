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
}

export type LoanStatus =
  | "new"
  | "pending_disburse"
  | "disbursed"
  | "overdue"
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
}

export interface LoanRepaymentRow {
  amount: number;
  status: string;
  dueDate: string;
  paid: number;
  paidAt: string | null;
}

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
      return { label: "Active", tone: "active" };
    case "overdue":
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
