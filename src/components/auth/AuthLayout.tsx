import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import BaseDirectories from "@/baseDir/baseDirectories";

const POINTS = [
  { title: "Funds in 24 hours", body: "Approved loans land in your own bank account." },
  { title: "No collateral", body: "Built for retailers, distributors and growing businesses." },
  { title: "Repay your way", body: "Card, bank transfer or automatic monthly debit." },
];

function Mark({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img src={`${BaseDirectories.LOGOS_DIR}/${light ? "mark-light.png" : "mark.png"}`} alt="" className="h-9 w-auto" width={19} height={36} />
      <span className={`font-display text-xl font-bold tracking-tight ${light ? "text-white" : "text-brand-ink"}`}>Loadstone</span>
    </span>
  );
}

/**
 * Split-screen frame for login and sign-up: the form (and the page's h1)
 * on the left, a brand panel on the right from the lg breakpoint. On phones
 * only the form shows.
 */
export default function AuthLayout({
  title,
  subtitle,
  children,
  footer,
  aside,
  step,
}: {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  /** Optional replacement for the default brand panel copy. */
  aside?: { heading: string; body: string };
  /** e.g. { current: 2, total: 4, label: "Verify your phone" } */
  step?: { current: number; total: number; label: string };
}) {
  return (
    <div className="flex min-h-dvh bg-white text-left">
      <div className="flex w-full flex-col lg:w-[52%] xl:w-1/2">
        <header className="flex items-center justify-between px-6 py-5 sm:px-10">
          <Link to="/" aria-label="Loadstone home" className="rounded-md">
            <Mark />
          </Link>
          <Link to="/" className="text-sm font-medium text-brand-body hover:text-brand-purple">
            Back to site
          </Link>
        </header>

        <main className="flex flex-1 items-start justify-center px-6 pb-12 pt-4 sm:px-10 sm:pt-10 lg:items-center lg:pt-0">
          <div className="w-full max-w-[26rem]">
            {step && (
              <div className="mb-6">
                <p className="text-sm font-semibold text-brand-purple">
                  Step {step.current} of {step.total}
                  <span className="text-brand-body"> · {step.label}</span>
                </p>
                <div
                  className="mt-2 flex gap-1.5"
                  role="progressbar"
                  aria-label="Sign-up progress"
                  aria-valuemin={1}
                  aria-valuemax={step.total}
                  aria-valuenow={step.current}
                >
                  {Array.from({ length: step.total }, (_, i) => (
                    <span key={i} className={`h-1.5 flex-1 rounded-full ${i < step.current ? "bg-brand-purple" : "bg-brand-line"}`} />
                  ))}
                </div>
              </div>
            )}
            <h1 className="font-display text-[1.75rem] font-bold leading-tight tracking-tight text-brand-ink">{title}</h1>
            {subtitle && <p className="mt-2 text-[15px] leading-relaxed text-brand-body">{subtitle}</p>}
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-8 text-center text-sm text-brand-body">{footer}</div>}
          </div>
        </main>

        <footer className="px-6 pb-6 text-center text-xs text-brand-body sm:px-10 lg:text-start">
          © {new Date().getFullYear()} Loadstone Financials ·{" "}
          <Link to="/privacy-policy" className="hover:text-brand-purple">Privacy</Link> ·{" "}
          <Link to="/T&C" className="hover:text-brand-purple">Terms</Link>
        </footer>
      </div>

      <aside
        aria-hidden="true"
        className="relative hidden flex-1 overflow-hidden bg-brand-night text-white lg:flex lg:flex-col lg:justify-between"
      >
        <div className="pointer-events-none absolute inset-0">
          <span className="absolute -left-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-brand-purple opacity-60 blur-3xl" />
          <span className="absolute -bottom-32 right-[-6rem] h-[26rem] w-[26rem] rounded-full bg-brand-orange opacity-35 blur-3xl" />
          <span className="absolute bottom-1/3 left-1/3 h-[18rem] w-[18rem] rounded-full bg-brand-yellow opacity-25 blur-3xl" />
        </div>
        <div className="relative px-12 pt-12 xl:px-16">
          <Mark light />
        </div>
        <div className="relative px-12 pb-14 xl:px-16">
          <p className="max-w-md font-display text-4xl font-bold leading-[1.1] tracking-tight xl:text-5xl">
            {aside?.heading ?? "Working capital for the businesses that keep Nigeria stocked."}
          </p>
          <p className="mt-5 max-w-md text-lg text-white/75">
            {aside?.body ?? "Apply in minutes, get a decision fast, and receive funds straight into your bank account."}
          </p>
          <ul className="mt-10 grid max-w-lg gap-3">
            {POINTS.map((p) => (
              <li key={p.title} className="glass-dark flex items-start gap-4 rounded-2xl px-5 py-4">
                <span className="mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-night">
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="m5 10 3.5 3.5L15 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <span className="block font-semibold">{p.title}</span>
                  <span className="block text-sm text-white/70">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  );
}
