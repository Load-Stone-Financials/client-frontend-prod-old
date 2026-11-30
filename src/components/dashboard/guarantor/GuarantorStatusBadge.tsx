import { GUARANTOR_STATUS, type Guarantor } from "@/types/guarantor";

export default function GuarantorStatusBadge({ status }: { status: Guarantor["status"] }) {
  const s = GUARANTOR_STATUS[status] ?? GUARANTOR_STATUS.pending;
  return <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-medium ${s.className}`}>{s.label}</span>;
}
