import { SIGNUP_LINK } from "@/types/onboarding";
import { ButtonLink, Container, SectionHeading } from "../ui";
import Aurora from "../Aurora";

const steps = [
  {
    title: "Create your account",
    body: "Start with your email and phone number, then verify them. Everything happens on your phone.",
    visual: (
      <div className="space-y-2">
        <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-[12.5px] ring-1 ring-brand-line">
          <span className="text-brand-body">bisi.stores@gmail.com</span>
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
        </div>
        <div className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-[12.5px] ring-1 ring-brand-line">
          <span className="text-brand-body tabular-nums">+234 803 000 0000</span>
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
        </div>
        <div className="rounded-xl bg-brand-purple py-2.5 text-center text-[12.5px] font-semibold text-white">Verified</div>
      </div>
    ),
  },
  {
    title: "Complete your business profile",
    body: "Tell us about your business and upload the documents we need to verify it. No long forms.",
    visual: (
      <div className="space-y-2">
        {["Business details", "ID verification", "Business documents"].map((d, i) => (
          <div key={d} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[12.5px] ring-1 ring-brand-line">
            <span className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${i < 2 ? "bg-emerald-500 text-white" : "bg-brand-purple-tint text-brand-purple"}`}>
              {i < 2 ? (
                <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2"><path d="m2.5 6.5 2 2 5-5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              ) : (
                "3"
              )}
            </span>
            <span className="text-brand-ink">{d}</span>
            {i === 2 && <span className="ml-auto text-[11px] font-semibold text-brand-purple">Uploading…</span>}
          </div>
        ))}
      </div>
    ),
  },
  {
    title: "Apply and get funded",
    body: "Choose working capital, LPO or invoice financing and the amount you need. No collateral; funds can land in about six hours.",
    visual: (
      <div className="rounded-2xl bg-brand-purple p-4 text-white">
        <p className="text-[11px] text-white/70">Funds sent</p>
        <p className="font-display text-2xl font-bold tabular-nums">₦1,500,000</p>
        <div className="mt-3 grid grid-cols-2 gap-2 text-[11px]">
          <span className="rounded-lg bg-white/10 px-2 py-1.5">Working capital</span>
          <span className="rounded-lg bg-white/10 px-2 py-1.5">No collateral</span>
        </div>
      </div>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative isolate overflow-hidden bg-white py-24 sm:py-32" aria-labelledby="how-title">
      <Aurora />
      <Container>
        <SectionHeading
          id="how-title"
          title={
            <>
              From sign-up to <span className="marker">funded</span> in three steps.
            </>
          }
          intro="No branch visits, no collateral and no paperwork marathon. Just your phone and your business details."
        />
        <ol className="relative mt-16 grid gap-6 lg:grid-cols-3">
          <span className="absolute left-0 right-0 top-[1.4rem] hidden h-px bg-brand-line lg:block" aria-hidden="true" />
          {steps.map((s, i) => (
            <li key={s.title} className="relative" data-reveal="" style={{ ["--reveal-delay" as string]: `${i * 120}ms` }}>
              <span className="relative z-10 inline-flex h-11 w-11 items-center justify-center rounded-full bg-brand-purple font-display text-base font-bold text-white ring-8 ring-white/70">
                {i + 1}
              </span>
              <div className="glass mt-6 rounded-[1.75rem] p-6">
                <div aria-hidden="true">{s.visual}</div>
                <h3 className="mt-6 font-display text-xl font-bold text-brand-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-brand-body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-12 flex flex-wrap items-center gap-4" data-reveal="">
          <ButtonLink to={SIGNUP_LINK} arrow>
            Start step one
          </ButtonLink>
          <p className="text-sm text-brand-body">Loans start from ₦50,000.</p>
        </div>
      </Container>
    </section>
  );
}
