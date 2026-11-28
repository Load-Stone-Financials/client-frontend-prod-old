import { loanStage, type LoanSummary } from "@/types/lending";

const toneStyles = {
  pending: "bg-yellow-100 text-yellow-800",
  approved: "bg-green-100 text-green-800",
  active: "bg-blue-100 text-blue-800",
  paid: "bg-green-100 text-green-800",
  failed: "bg-red-100 text-red-800",
  unpaid: "bg-red-100 text-red-800",
} as const;

export default function LoanStatusBadge({ loan }: { loan: LoanSummary }) {
  const stage = loanStage(loan);
  return (
    <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${toneStyles[stage.tone]}`}>
      {stage.label}
    </span>
  );
}
