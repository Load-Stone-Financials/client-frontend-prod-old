import LandingLayout from "../../components/_shared/LandingLayout";
import BaseDirectories from "@/baseDir/baseDirectories";
import { SIGNUP_LINK } from "@/types/onboarding";
import PageHero from "@/components/site/PageHero";
import FundingEstimator from "@/components/site/FundingEstimator";
import HowItWorks from "@/components/site/home/HowItWorks";
import CtaBand from "@/components/site/CtaBand";
import { ButtonLink, Container, SectionHeading, TextLink } from "@/components/site/ui";
import Aurora from "@/components/site/Aurora";

const reasons = [
  {
    title: "Judged on your trade, not your property",
    body: "There’s no collateral to pledge. We look at how your business buys and sells, and fund it on that basis.",
  },
  {
    title: "Money while the opportunity is still hot",
    body: "Once you’re approved, funds can land in about six hours, so a big order or a supplier discount doesn’t slip away.",
  },
  {
    title: "Sized for real businesses",
    body: "Borrow from ₦50,000 for a quick restock up to ₦10M for a contract that moves your business up a level.",
  },
  {
    title: "Connected to the whole chain",
    body: "Beyond funding, we connect retailers to trusted distributors and manufacturers, so the goods keep coming.",
  },
];

const options = [
  {
    id: "working-capital",
    name: "Working capital",
    bestFor: "Retailers who need to restock or cover day-to-day costs between sales.",
    how: "Request the amount you need; once approved, funds go straight to your account.",
  },
  {
    id: "lpo",
    name: "LPO financing",
    bestFor: "Businesses holding a purchase order that’s bigger than their cash on hand.",
    how: "Share the purchase order; we fund it so your supplier is paid and you deliver in full.",
  },
  {
    id: "invoice",
    name: "Invoice discounting",
    bestFor: "Suppliers and distributors waiting on customers who pay on credit.",
    how: "Submit the invoice you’ve issued and receive cash against it now.",
  },
];

export default function Business() {
  return (
    <LandingLayout>
      <title>For businesses · Loadstone</title>
      <meta name="description" content="Collateral-free working capital, LPO financing and invoice discounting for retailers, distributors and suppliers." />

      <PageHero
        title={
          <>
            Finance that grows with <span className="text-brand-purple">every order</span> you take.
          </>
        }
        intro="Whether you run a corner shop or a distribution business, Loadstone gives you collateral-free funding built around how stock is bought and sold."
        actions={
          <>
            <ButtonLink to={SIGNUP_LINK} arrow>
              Get funded
            </ButtonLink>
            <ButtonLink to="#estimate" variant="secondary">
              Shape your request
            </ButtonLink>
          </>
        }
        media={{ src: `${BaseDirectories.IMAGES_DIR}/site/business-hero.webp`, alt: "Two colleagues smiling at a laptop as they review an application" }}
      />

      <section className="bg-white py-24 sm:py-32" aria-labelledby="why-title">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="why-title" className="font-display text-[2rem] font-bold leading-[1.1] text-brand-ink sm:text-[2.5rem] lg:text-[3rem]" data-reveal="">
              Why owners choose <span className="marker">Loadstone</span>.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-brand-body" data-reveal="">
              Business finance is usually slow, paper-heavy and asks for property
              you may not have. We built it the other way round.
            </p>
          </div>
          <ul className="divide-y divide-brand-line border-y border-brand-line">
            {reasons.map((r, i) => (
              <li key={r.title} className="flex gap-5 py-8" data-reveal="" style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}>
                <span className="mt-2 inline-block h-3 w-3 shrink-0 rounded-full bg-brand-orange ring-4 ring-brand-orange/15" aria-hidden="true" />
                <div>
                  <h3 className="font-display text-xl font-bold text-brand-ink sm:text-2xl">{r.title}</h3>
                  <p className="mt-2 max-w-xl leading-relaxed text-brand-body">{r.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-surface py-24 sm:py-32" aria-labelledby="options-title">
        <Aurora />
        <Container>
          <SectionHeading
            id="options-title"
            title={
              <>
                Pick the funding that fits <span className="marker">the moment</span>.
              </>
            }
            intro="Three products, one account. Use whichever matches what’s happening in your business right now."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3">
            {options.map((o, i) => (
              <article key={o.id} className="glass flex flex-col rounded-[1.75rem] p-7" data-reveal="" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <h3 className="font-display text-2xl font-bold text-brand-ink">{o.name}</h3>
                <dl className="mt-6 flex-1 space-y-5">
                  <div>
                    <dt className="text-sm font-semibold text-brand-purple">Best for</dt>
                    <dd className="mt-1 leading-relaxed text-brand-body">{o.bestFor}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-brand-purple">How it works</dt>
                    <dd className="mt-1 leading-relaxed text-brand-body">{o.how}</dd>
                  </div>
                </dl>
                <div className="mt-6 border-t border-brand-line pt-4">
                  <TextLink to={`/finance#${o.id}`}>Learn more</TextLink>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FundingEstimator />
      <HowItWorks />
      <CtaBand
        title="Bring us your next big order."
        body="Create your account today and have your business profile ready for the moment opportunity shows up."
      />
    </LandingLayout>
  );
}
