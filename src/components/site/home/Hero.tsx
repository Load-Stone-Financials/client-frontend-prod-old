import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { SIGNUP_LINK } from "@/types/onboarding";
import PhoneFrame from "../PhoneFrame";
import { CountUp, RotatingWords } from "../motion";
import { ButtonLink, Container } from "../ui";
import { formatNaira } from "@/lib/format";

const products = [
  { id: "restock", label: "Restock", hint: "Working capital for stock you sell fast." },
  { id: "lpo", label: "Purchase order", hint: "We fund the LPO so you can deliver in full." },
  { id: "invoice", label: "Invoice", hint: "Cash now for an invoice due later." },
] as const;

const MIN = 50_000;
const MAX = 10_000_000;
const STEP = 50_000;

function LoanRequest() {
  const [product, setProduct] = useState<(typeof products)[number]["id"]>("restock");
  const [amount, setAmount] = useState(2_500_000);
  const sliderId = useId();
  const fill = ((amount - MIN) / (MAX - MIN)) * 100;
  const active = products.find((p) => p.id === product)!;

  return (
    <div className="px-5 pb-6 pt-3 text-start">
      <p className="text-xs font-medium text-brand-body">Good morning, Bisi</p>
      <p className="font-display text-lg font-bold text-brand-ink">Request funding</p>

      <div role="radiogroup" aria-label="What do you need funding for?" className="mt-4 grid grid-cols-3 gap-1 rounded-2xl bg-brand-surface p-1">
        {products.map((p) => (
          <button
            key={p.id}
            type="button"
            role="radio"
            aria-checked={product === p.id}
            onClick={() => setProduct(p.id)}
            className={`min-h-10 rounded-xl px-1 text-[12px] font-semibold leading-tight transition-all duration-300 ${
              product === p.id ? "bg-white text-brand-purple shadow-sm" : "text-brand-body hover:text-brand-ink"
            }`}
          >
            {p.label}
          </button>
        ))}
      </div>
      <p className="mt-2 min-h-8 text-[12px] leading-snug text-brand-body" aria-live="polite">
        {active.hint}
      </p>

      <label htmlFor={sliderId} className="mt-3 block text-[12px] font-medium text-brand-body">
        How much do you need?
      </label>
      <p className="font-display text-[2rem] font-bold leading-tight tracking-tight text-brand-ink tabular-nums">
        {formatNaira(amount)}
      </p>
      <input
        id={sliderId}
        type="range"
        min={MIN}
        max={MAX}
        step={STEP}
        value={amount}
        onChange={(e) => setAmount(Number(e.target.value))}
        aria-valuetext={formatNaira(amount)}
        className="range-brand mt-3 w-full"
        style={{ ["--fill" as string]: `${fill}%` }}
      />
      <div className="mt-1.5 flex justify-between text-[11px] text-brand-body tabular-nums" aria-hidden="true">
        <span>₦50k</span>
        <span>₦10M</span>
      </div>

      <ul className="mt-4 grid grid-cols-2 gap-2 text-[11.5px] font-medium text-brand-ink">
        <li className="rounded-xl bg-brand-surface px-3 py-2">No collateral</li>
        <li className="rounded-xl bg-brand-surface px-3 py-2">Funds in ~6 hours</li>
      </ul>

      <Link
        to={SIGNUP_LINK}
        className="mt-4 flex min-h-12 items-center justify-center rounded-2xl bg-brand-purple text-[15px] font-semibold text-white transition-colors hover:bg-brand-purple-dark"
      >
        Request <span className="ml-1 tabular-nums">{formatNaira(amount)}</span>
      </Link>
      <p className="mt-2 text-center text-[12px] text-brand-body">
        Indicative. Your offer follows a quick review.
      </p>
    </div>
  );
}

function Activity({ title, detail, amount, className = "" }: { title: string; detail: string; amount?: string; className?: string }) {
  return (
    <div className={`flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 text-start shadow-[0_18px_40px_-18px_rgb(23_11_54/0.4)] ring-1 ring-brand-line/60 backdrop-blur ${className}`}>
      <span className="relative inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500 text-emerald-500 live-dot" aria-hidden="true" />
      <span>
        <span className="block text-[13px] font-semibold text-brand-ink">{title}</span>
        <span className="block text-[12px] text-brand-body">{detail}</span>
      </span>
      {amount && <span className="ml-2 whitespace-nowrap text-[13px] font-bold text-emerald-700 tabular-nums">{amount}</span>}
    </div>
  );
}

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-brand-surface pt-32 pb-20 sm:pt-36 lg:pb-36" aria-labelledby="hero-title">
      <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_70%)]" aria-hidden="true" />
      <Container className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1
            id="hero-title"
            className="font-display text-[2.6rem] font-bold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-[3.4rem] lg:text-[4rem]"
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "80ms" }}
          >
            Capital that keeps your{" "}
            <RotatingWords
              className="text-brand-purple"
              words={["shelves full.", "orders moving.", "invoices paid."]}
            />
          </h1>
          <p
            className="mt-6 max-w-xl text-lg leading-relaxed text-brand-body"
            data-reveal=""
            style={{ ["--reveal-delay" as string]: "160ms" }}
          >
            Loadstone funds the stock, the purchase orders and the unpaid invoices
            behind your business. Up to ₦10M with no collateral, often in about six
            hours, for retailers and distributors across Nigeria.
          </p>
          <div className="mt-9 flex flex-wrap gap-3" data-reveal="" style={{ ["--reveal-delay" as string]: "240ms" }}>
            <ButtonLink to={SIGNUP_LINK} arrow>
              Get funded
            </ButtonLink>
            <ButtonLink to="#how-it-works" variant="secondary">
              See how it works
            </ButtonLink>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-brand-line pt-6" data-reveal="" style={{ ["--reveal-delay" as string]: "320ms" }}>
            <div>
              <dt className="text-[13px] text-brand-body">Funding up to</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-brand-ink sm:text-3xl">
                ₦<CountUp value={10} />M
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-brand-body">Time to funds</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-brand-ink sm:text-3xl">
                ~<CountUp value={6} /> hrs
              </dd>
            </div>
            <div>
              <dt className="text-[13px] text-brand-body">Collateral</dt>
              <dd className="mt-1 font-display text-2xl font-bold text-brand-ink sm:text-3xl">₦0</dd>
            </div>
          </dl>
        </div>

        <div className="relative" data-reveal="" style={{ ["--reveal-delay" as string]: "200ms" }}>
          <div className="absolute inset-x-6 top-10 bottom-0 -z-10 rounded-[3rem] bg-brand-purple" aria-hidden="true" />
          <div className="absolute inset-x-6 top-10 bottom-0 -z-10 overflow-hidden rounded-[3rem]" aria-hidden="true">
            <span className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-orange" />
            <span className="absolute -bottom-12 -right-8 h-48 w-48 rounded-full bg-brand-yellow" />
            <span className="absolute bottom-24 left-6 h-16 w-16 rounded-full bg-brand-purple-light" />
          </div>
          <PhoneFrame label="Try a funding request">
            <LoanRequest />
          </PhoneFrame>

          <div className="pointer-events-none hidden lg:block" aria-hidden="true">
            <Activity className="float-slow absolute -right-8 top-6 xl:-right-16" title="Restock approved" detail="Working capital" amount="+₦750,000" />
            <Activity className="float-slower absolute -right-12 top-[21rem] xl:-right-24" title="LPO #0248 funded" detail="Paid to distributor" />
            <Activity className="float-slow absolute -bottom-16 left-1/2 -translate-x-1/2" title="Invoice paid early" detail="INV-1093 · due in 30 days" amount="+₦1.2M" />
            <p className="absolute -bottom-24 left-0 right-0 text-center text-[12px] font-medium text-brand-body">Sample activity for illustration</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
