import { useCallback, useEffect, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { lendingStore } from "@/mobx_stores/RootStore";
import { cardBrand, dueLabel, formatNaira } from "@/lib/format";
import type { LoanSummary, RepaymentSummary } from "@/types/lending";
import { FormAlert } from "@/components/dashboard/onboarding/fields";

/**
 * "Next payment" card for the loan being repaid, with the Repay action and the
 * automatic-repayment setting. Mount with key={loan.id}.
 */
export default function RepaymentPanel({
  loan,
  onRepay,
}: {
  loan: LoanSummary;
  onRepay: () => void;
}) {
  const [summary, setSummary] = useState<RepaymentSummary | null>(null);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    const res = await lendingStore.repaymentSummary(loan.id);
    if (res.ok) setSummary(res.data);
    else setError(res.message);
  }, [loan.id]);

  useEffect(() => {
    let stale = false;
    lendingStore.repaymentSummary(loan.id).then((res) => {
      if (stale) return;
      if (res.ok) setSummary(res.data);
      else setError(res.message);
    });
    return () => {
      stale = true;
    };
  }, [loan.id]);

  if (error) return <FormAlert>{error}</FormAlert>;
  if (!summary) return <Skeleton height={168} borderRadius={16} />;
  if (!summary.repayable) return null;

  const total =
    summary.totalRepayment ?? summary.outstanding + summary.totalPaidBack;
  const paidPct =
    total > 0
      ? Math.min(100, Math.round((summary.totalPaidBack / total) * 100))
      : 0;
  const overdue = summary.due.overdue;

  return (
    <section
      aria-labelledby="next-payment-heading"
      className="overflow-hidden rounded-2xl border border-gray-200 bg-white text-start shadow-sm"
    >
      <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <h2
              id="next-payment-heading"
              className="text-sm font-semibold text-gray-600"
            >
              {overdue ? "Payment overdue" : "Next payment"}
            </h2>
            {overdue && (
              <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-800">
                Overdue
              </span>
            )}
            {summary.autoDebit && (
              <span className="rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-semibold text-green-800">
                Automatic
              </span>
            )}
          </div>
          <p
            className={`mt-1 text-3xl font-bold tabular-nums ${overdue ? "text-red-700" : "text-gray-900"}`}
          >
            {formatNaira(summary.due.amount)}
          </p>
          <p className="mt-0.5 text-sm text-gray-600">
            {dueLabel(summary.due.dueDate, overdue)}
            {summary.autoDebit &&
              summary.card &&
              !overdue &&
              ` · we'll charge your ${cardBrand(summary.card.brand)} card ending ${summary.card.last4}`}
          </p>

          <div className="mt-4 max-w-md">
            <div className="flex justify-between text-xs text-gray-600">
              <span>
                Repaid{" "}
                <span className="font-semibold tabular-nums text-gray-900">
                  {formatNaira(summary.totalPaidBack)}
                </span>
              </span>
              <span>
                Left{" "}
                <span className="font-semibold tabular-nums text-gray-900">
                  {formatNaira(summary.outstanding)}
                </span>
              </span>
            </div>
            <div
              className="mt-1.5 h-2 overflow-hidden rounded-full bg-gray-100"
              role="progressbar"
              aria-valuenow={paidPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Loan repaid"
            >
              <div
                className="h-full rounded-full bg-brand-purple"
                style={{ width: `${paidPct}%` }}
              />
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onRepay}
          className="inline-flex h-12 items-center justify-center rounded-full bg-brand-purple px-8 font-semibold text-white hover:bg-brand-purple/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
        >
          Repay now
        </button>
      </div>

      <AutoDebitRow summary={summary} onChanged={load} />
    </section>
  );
}

function AutoDebitRow({
  summary,
  onChanged,
}: {
  summary: RepaymentSummary;
  onChanged: () => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const card = summary.card;

  const toggle = async () => {
    setBusy(true);
    setError("");
    const res = await lendingStore.setAutoDebit(!summary.autoDebit);
    if (!res.ok) setError(res.message);
    await onChanged();
    setBusy(false);
  };

  const remove = async () => {
    if (!card) return;
    setBusy(true);
    setError("");
    const res = await lendingStore.removeCard(card.id);
    if (!res.ok) setError(res.message);
    await onChanged();
    setBusy(false);
  };

  return (
    <div className="border-t border-gray-100 bg-gray-50/70 px-5 py-4 sm:px-6">
      <div className="flex items-center justify-between gap-4">
        <div className="min-w-0 flex-1 text-sm">
          <p id="autodebit-label" className="font-semibold text-gray-900">
            Automatic repayments
          </p>
          <p className="text-gray-600">
            {card ? (
              <>
                {cardBrand(card.brand)} •••• {card.last4}
                {card.expMonth &&
                  card.expYear &&
                  ` · expires ${card.expMonth}/${card.expYear.slice(-2)}`}{" "}
                ·{" "}
                <button
                  type="button"
                  onClick={remove}
                  disabled={busy}
                  className="font-medium text-brand-purple underline-offset-2 hover:underline"
                >
                  Remove card
                </button>
              </>
            ) : (
              "Pay once with a card and we can charge it on each due date."
            )}
          </p>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={summary.autoDebit}
          aria-labelledby="autodebit-label"
          onClick={toggle}
          disabled={busy || (!card && !summary.autoDebit)}
          title={!card ? "Pay once with a card to turn this on" : undefined}
          className={`relative h-7 w-12 shrink-0 rounded-full transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple disabled:cursor-not-allowed disabled:opacity-50 ${
            summary.autoDebit ? "bg-brand-purple" : "bg-gray-300"
          }`}
        >
          <span
            className={`absolute left-0 top-1 h-5 w-5 rounded-full bg-white shadow transition-transform ${summary.autoDebit ? "translate-x-6" : "translate-x-1"}`}
            aria-hidden="true"
          />
        </button>
      </div>
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}
