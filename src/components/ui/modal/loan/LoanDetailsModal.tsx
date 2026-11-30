import { useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { formatCurrency } from "@/lib/utils";
import { lendingStore } from "@/mobx_stores/RootStore";
import LoanStatusBadge from "@/components/dashboard/loan/LoanStatusBadge";
import { formatDate } from "@/lib/format";
import { REPAYING_STATUSES, type LoanDetail, type LoanPaymentRecord, type LoanSummary } from "@/types/lending";
import { FormAlert } from "@/components/dashboard/onboarding/fields";
import KeyFactsSummary from "@/components/dashboard/loan/KeyFactsSummary";

const TIMELINE = [
  { key: "requested", label: "Requested" },
  { key: "approved", label: "Approved" },
  { key: "paid_out", label: "Paid to your bank" },
  { key: "repaid", label: "Repaid" },
] as const;

function reached(loan: LoanSummary, key: (typeof TIMELINE)[number]["key"]) {
  const s = loan.status;
  if (key === "requested") return true;
  if (key === "approved") return ["pending_disburse", "disbursed", "overdue", "unpaid", "defaulted", "paid", "closed"].includes(s);
  if (key === "paid_out") return ["disbursed", "overdue", "unpaid", "defaulted", "paid", "closed"].includes(s);
  return ["paid", "closed"].includes(s);
}

const CHANNEL_LABEL: Record<LoanPaymentRecord["channel"], string> = {
  checkout: "Paystack",
  auto_debit: "Automatic",
  bank_transfer: "Bank transfer",
};

export default function LoanDetailsModal({ loan, onRepay }: { loan: LoanSummary | null; onRepay?: (loan: LoanSummary) => void }) {
  const [detail, setDetail] = useState<LoanDetail | null>(null);
  const [payments, setPayments] = useState<LoanPaymentRecord[] | null>(null);
  const [error, setError] = useState("");

  // The parent remounts this component per loan (key={loan.id}), so state
  // starts empty for each one.
  useEffect(() => {
    if (!loan) return;
    let stale = false;
    lendingStore.fetchLoan(loan.id).then((res) => {
      if (stale) return;
      if (res.ok) setDetail(res.data);
      else setError(res.message);
    });
    lendingStore.paymentHistory(loan.id).then((res) => {
      if (!stale) setPayments(res.ok ? res.data : []);
    });
    return () => {
      stale = true;
    };
  }, [loan]);

  if (!loan) return null;
  const d = detail ?? { ...loan, repayments: [] };
  const outstanding = Math.max(0, (d.totalRepayment ?? 0) - (d.totalPaidBack ?? 0));
  const canRepay = Boolean(onRepay) && REPAYING_STATUSES.includes(d.status) && outstanding > 0;

  return (
    <div className="space-y-6 text-start">
      <div className="flex flex-wrap items-start justify-between gap-3 border-b pb-4 pr-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{formatCurrency(d.amount)}</h2>
          <p className="mt-1 text-sm text-gray-500">
            {d.loanType} · {d.loanTenor} · requested {formatDate(d.createdAt)}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <LoanStatusBadge loan={d} />
          {canRepay && (
            <button
              type="button"
              onClick={() => onRepay?.(loan)}
              className="inline-flex h-10 items-center rounded-full bg-brand-purple px-5 text-sm font-semibold text-white hover:bg-brand-purple/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
            >
              Repay
            </button>
          )}
        </div>
      </div>

      {error && <FormAlert>{error}</FormAlert>}
      {d.status === "rejected" && (
        <FormAlert tone="info">
          This request was declined{d.underwriterNote ? `: ${d.underwriterNote}` : "."} You can apply again.
        </FormAlert>
      )}
      {d.disbursementStatus === "failed" && d.status === "pending_disburse" && (
        <FormAlert>We couldn't complete the payment to your bank. Our team is retrying and will contact you if anything is needed.</FormAlert>
      )}

      {d.status !== "rejected" && (
        <ol className="grid grid-cols-4 gap-2" aria-label="Loan progress">
          {TIMELINE.map((t) => {
            const on = reached(d, t.key);
            return (
              <li key={t.key} className="flex flex-col items-start gap-1">
                <span className={`h-1.5 w-full rounded-full ${on ? "bg-brand-purple" : "bg-gray-200"}`} aria-hidden="true" />
                <span className={`text-xs ${on ? "font-semibold text-gray-900" : "text-gray-500"}`}>
                  {t.label}
                  <span className="sr-only">{on ? " (done)" : " (pending)"}</span>
                </span>
              </li>
            );
          })}
        </ol>
      )}

      <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Item label="Purpose" value={d.reason} />
        <Item
          label="Total to repay"
          value={d.totalRepayment ? formatCurrency(d.totalRepayment) : d.keyFacts ? formatCurrency(d.keyFacts.totalRepayment) : "Set when paid out"}
        />
        <Item label="Repaid so far" value={formatCurrency(d.totalPaidBack ?? 0)} />
        <Item label="Outstanding" value={d.totalRepayment ? formatCurrency(outstanding) : "—"} />
        <Item label="Approved" value={formatDate(d.approvedAt)} />
        <Item label="Paid out" value={formatDate(d.disbursedAt)} />
        {d.disbursementAccount && (
          <Item
            label="Paid to"
            value={`${d.disbursementAccount.bankName} ${d.disbursementAccount.accountNumber} · ${d.disbursementAccount.accountName}`}
            wide
          />
        )}
        <Item label="Final repayment date" value={formatDate(d.paybackDate)} />
      </dl>

      {d.keyFacts && (
        <KeyFactsSummary
          facts={d.keyFacts}
          heading={d.keyFacts.acceptedAt ? `Key facts you accepted on ${formatDate(d.keyFacts.acceptedAt)}` : "Key facts"}
        />
      )}

      <section aria-labelledby="schedule-heading">
        <h3 id="schedule-heading" className="mb-2 font-semibold text-gray-900">
          Repayment schedule
        </h3>
        {!detail && !error ? (
          <Skeleton count={3} height={36} />
        ) : d.repayments.length ? (
          <div className="overflow-x-auto rounded-lg border border-gray-200">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th scope="col" className="px-4 py-2 text-start font-medium">Due</th>
                  <th scope="col" className="px-4 py-2 text-end font-medium">Amount</th>
                  <th scope="col" className="px-4 py-2 text-end font-medium">Paid</th>
                  <th scope="col" className="px-4 py-2 text-end font-medium">Left</th>
                  <th scope="col" className="px-4 py-2 text-start font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {d.repayments.map((r, i) => (
                  <tr key={i} className="border-t border-gray-100">
                    <td className="px-4 py-2 text-gray-800">{formatDate(r.dueDate)}</td>
                    <td className="px-4 py-2 text-end text-gray-900">{formatCurrency(r.amount)}</td>
                    <td className="px-4 py-2 text-end text-gray-700">{formatCurrency(r.paid)}</td>
                    <td className="px-4 py-2 text-end text-gray-700">{formatCurrency(r.remaining ?? Math.max(0, r.amount - r.paid))}</td>
                    <td className="px-4 py-2 capitalize text-gray-700">{r.status === "new" ? "upcoming" : r.status === "partial" ? "part paid" : r.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-500">Your schedule appears here once the loan is paid out.</p>
        )}
      </section>

      {payments && payments.length > 0 && (
        <section aria-labelledby="payments-heading">
          <h3 id="payments-heading" className="mb-2 font-semibold text-gray-900">
            Payments
          </h3>
          <ul className="divide-y divide-gray-100 rounded-lg border border-gray-200 bg-white">
            {payments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                <div className="min-w-0">
                  <p className="font-medium text-gray-900">
                    {CHANNEL_LABEL[p.channel]}
                    {p.payerDetail && <span className="font-normal text-gray-500"> · {p.payerDetail}</span>}
                  </p>
                  <p className="text-xs text-gray-500">{formatDate(p.paidAt ?? p.createdAt)}</p>
                </div>
                <div className="text-end">
                  <p className="font-semibold tabular-nums text-gray-900">{formatCurrency(p.amount)}</p>
                  <p
                    className={`text-xs font-medium ${
                      p.status === "success" ? "text-green-700" : p.status === "failed" ? "text-red-700" : "text-yellow-700"
                    }`}
                  >
                    {p.status === "success" ? "Received" : p.status === "failed" ? "Failed" : "Processing"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

function Item({ label, value, wide }: { label: string; value: string; wide?: boolean }) {
  return (
    <div className={`rounded-md bg-brand-white p-4 ${wide ? "sm:col-span-2" : ""}`}>
      <dt className="text-sm font-semibold text-gray-600">{label}</dt>
      <dd className="mt-1 text-gray-900">{value}</dd>
    </div>
  );
}
