import { useId, useState } from "react";
import { SIGNUP_LINK } from "@/types/onboarding";
import { ButtonLink, Container } from "./ui";
import { formatNaira } from "@/lib/format";
import Aurora from "./Aurora";

const types = [
  { id: "working-capital", label: "Working capital", use: "restock and cover day-to-day costs" },
  { id: "lpo", label: "LPO financing", use: "fund a purchase order and deliver in full" },
  { id: "invoice", label: "Invoice discounting", use: "get cash now for an invoice due later" },
] as const;

const MIN = 50_000;
const MAX = 10_000_000;

/**
 * Lets a visitor shape a request before signing up. Rates are set after
 * review, so it summarises the request rather than inventing a repayment.
 */
export default function FundingEstimator({ id = "estimate" }: { id?: string }) {
  const [type, setType] = useState<(typeof types)[number]["id"]>("working-capital");
  const [amount, setAmount] = useState(1_000_000);
  const [months, setMonths] = useState(3);
  const amountId = useId();
  const monthsId = useId();
  const active = types.find((t) => t.id === type)!;
  const fill = ((amount - MIN) / (MAX - MIN)) * 100;
  const monthFill = ((months - 1) / 5) * 100;

  return (
    <section id={id} className="relative isolate overflow-hidden bg-brand-night py-24 text-white sm:py-32" aria-labelledby={`${id}-title`}>
      <Aurora tone="dark" />
      <Container className="grid items-center gap-14 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 id={`${id}-title`} className="font-display text-[2rem] font-bold leading-[1.1] sm:text-[2.5rem] lg:text-[3rem]" data-reveal="">
            Shape your request <span className="marker marker-on-dark">before</span> you apply.
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70" data-reveal="">
            Pick the kind of funding, the amount and how long you need it, then
            create your account to apply.
          </p>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-white/65">
            Rates depend on your business and are set after a quick review, so we
            don’t show a repayment figure here.
          </p>
        </div>

        <div className="glass-strong rounded-[2rem] p-6 text-brand-ink sm:p-8" data-reveal="">
          <fieldset>
            <legend className="text-sm font-semibold text-brand-body">What do you need?</legend>
            <div className="mt-3 grid gap-2 sm:grid-cols-3">
              {types.map((t) => (
                <label
                  key={t.id}
                  className={`flex min-h-12 cursor-pointer items-center justify-center rounded-2xl px-3 text-center text-sm font-semibold ring-1 transition-all has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-purple ${
                    type === t.id ? "bg-brand-purple text-white ring-brand-purple" : "bg-white/80 text-brand-ink ring-brand-line hover:ring-brand-purple"
                  }`}
                >
                  <input type="radio" name={`${id}-type`} value={t.id} checked={type === t.id} onChange={() => setType(t.id)} className="sr-only" />
                  {t.label}
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-7">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={amountId} className="text-sm font-semibold text-brand-body">
                Amount
              </label>
              <output htmlFor={amountId} className="font-display text-2xl font-bold tabular-nums">
                {formatNaira(amount)}
              </output>
            </div>
            <input
              id={amountId}
              type="range"
              min={MIN}
              max={MAX}
              step={50_000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              aria-valuetext={formatNaira(amount)}
              className="range-brand mt-4 w-full"
              style={{ ["--fill" as string]: `${fill}%` }}
            />
            <div className="mt-1.5 flex justify-between text-xs text-brand-body tabular-nums" aria-hidden="true">
              <span>₦50,000</span>
              <span>₦10,000,000</span>
            </div>
          </div>

          <div className="mt-7">
            <div className="flex items-baseline justify-between gap-4">
              <label htmlFor={monthsId} className="text-sm font-semibold text-brand-body">
                Duration
              </label>
              <output htmlFor={monthsId} className="font-display text-2xl font-bold tabular-nums">
                {months} {months === 1 ? "month" : "months"}
              </output>
            </div>
            <input
              id={monthsId}
              type="range"
              min={1}
              max={6}
              step={1}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              aria-valuetext={`${months} ${months === 1 ? "month" : "months"}`}
              className="range-brand mt-4 w-full"
              style={{ ["--fill" as string]: `${monthFill}%` }}
            />
            <div className="mt-1.5 flex justify-between text-xs text-brand-body" aria-hidden="true">
              <span>1 month</span>
              <span>6 months</span>
            </div>
          </div>

          <div className="mt-8 border-t border-brand-line pt-6" aria-live="polite">
            <p className="text-sm text-brand-body">Your request</p>
            <p className="mt-1 text-lg font-semibold leading-snug">
              <span className="tabular-nums">{formatNaira(amount)}</span> of {active.label.toLowerCase()} for{" "}
              {months} {months === 1 ? "month" : "months"}, to {active.use}.
            </p>
            <p className="mt-2 text-sm text-brand-body">No collateral. Funds can land in about six hours once approved.</p>
          </div>

          <ButtonLink to={SIGNUP_LINK} className="mt-6 w-full" arrow>
            Continue to apply
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
