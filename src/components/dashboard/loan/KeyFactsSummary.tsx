import { formatDate, formatNaira } from "@/lib/format";
import type { KeyFacts } from "@/types/lending";

const naira = (n: number) => formatNaira(Math.round(n * 100) / 100);

/**
 * The loan's key facts: everything it costs, shown before the borrower
 * accepts (and later, on the loan, as what they accepted).
 */
export default function KeyFactsSummary({ facts, heading = "Key facts" }: { facts: KeyFacts; heading?: string }) {
  const { installments } = facts;
  const repaymentLabel =
    installments.count > 1
      ? `${installments.count} repayments of ${naira(installments.amount)}, every ${installments.everyDays} days`
      : `One repayment of ${naira(installments.amount)} after ${installments.everyDays} days`;

  return (
    <section aria-labelledby="key-facts-heading" className="rounded-xl border border-gray-200 bg-white text-start">
      <div className="flex items-baseline justify-between gap-3 border-b border-gray-100 px-4 py-3">
        <h3 id="key-facts-heading" className="font-semibold text-gray-900">
          {heading}
        </h3>
        <span className="text-xs text-gray-500">{facts.lender}</span>
      </div>

      <dl className="divide-y divide-gray-100 text-sm">
        <Row label="Amount paid to you" value={naira(facts.amountPaidToYou)} hint="Nothing is deducted upfront" />
        <Row
          label="Interest"
          value={`${facts.monthlyInterestRate}% a month`}
          hint={`${facts.totalInterestRate}% for ${facts.loanTenor.toLowerCase()}`}
        />
        <Row label="Fees" value={facts.totalFees > 0 ? naira(facts.totalFees) : "None"} />
        <Row label="Total cost of the loan" value={naira(facts.costOfCredit)} hint="Interest plus fees" />
        <Row label="Total to repay" value={naira(facts.totalRepayment)} strong />
        <Row label="Repayments" value={repaymentLabel} />
        <Row label="Late repayment" value={`${facts.latePenalty.percent}% one-time charge`} hint={facts.latePenalty.description} />
        <Row label="Paying early" value="Allowed, no fee" hint={facts.earlyRepayment} />
      </dl>

      <details className="group border-t border-gray-100 px-4 py-3 text-sm">
        <summary className="cursor-pointer font-medium text-brand-purple marker:content-none">
          <span className="group-open:hidden">Show repayment schedule</span>
          <span className="hidden group-open:inline">Hide repayment schedule</span>
        </summary>
        <ol className="mt-2 space-y-1">
          {installments.schedule.map((i) => (
            <li key={i.number} className="flex justify-between gap-3 text-gray-700">
              <span>
                Repayment {i.number} · around {formatDate(i.estimatedDueDate)}
              </span>
              <span className="tabular-nums text-gray-900">{naira(i.amount)}</span>
            </li>
          ))}
        </ol>
        <p className="mt-2 text-xs text-gray-500">Due dates count from the day the money reaches your account.</p>
      </details>
    </section>
  );
}

function Row({ label, value, hint, strong }: { label: string; value: string; hint?: string; strong?: boolean }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-0.5 px-4 py-2.5">
      <dt className="text-gray-600">{label}</dt>
      <dd className={`text-end tabular-nums ${strong ? "font-bold text-gray-900" : "text-gray-900"}`}>{value}</dd>
      {hint && <dd className="col-span-2 text-xs text-gray-500">{hint}</dd>}
    </div>
  );
}
