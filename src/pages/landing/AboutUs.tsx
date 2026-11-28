import LandingLayout from "../../components/_shared/LandingLayout";
import BaseDirectories from "../../baseDir/baseDirectories";
import { SIGNUP_LINK } from "@/types/onboarding";
import PageHero from "@/components/site/PageHero";
import ChainDiagram from "@/components/site/ChainDiagram";
import CtaBand from "@/components/site/CtaBand";
import { ButtonLink, Container, SectionHeading } from "@/components/site/ui";
import Aurora from "@/components/site/Aurora";

const promises = [
  {
    title: "We judge your trade, not your property.",
    body: "There’s no collateral on working capital, LPO or invoice financing. How your business buys and sells does the talking.",
    proof: "₦0 collateral",
  },
  {
    title: "An answer while the order is still open.",
    body: "Once you’re approved, funds can land in about six hours, so a good deal doesn’t expire while you wait.",
    proof: "Funds in ~6 hours",
  },
  {
    title: "Funding that grows as you do.",
    body: "Start small with a quick restock and come back for more as your orders get bigger.",
    proof: "₦50,000 to ₦10M",
  },
  {
    title: "A real person, whenever you need one.",
    body: "Our support team is on hand around the clock to answer questions in plain language, not jargon.",
    proof: "Support 24/7",
  },
];

function AfricaMap() {
  return (
    <div className="relative mx-auto aspect-[992/910] w-full max-w-[520px] overflow-hidden rounded-[2.5rem] bg-brand-night">
      <img
        src={`${BaseDirectories.ABOUT_US_DIR}/africa-big.webp`}
        alt="Map of Africa drawn in dots"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-contain p-8 opacity-90"
      />
      {/* Ibadan, south-west Nigeria */}
      <span className="map-ping absolute left-[33%] top-[41%] h-3.5 w-3.5 rounded-full bg-brand-orange" aria-hidden="true" />
      <div className="glass absolute bottom-5 left-5 right-5 rounded-2xl p-4">
        <p className="text-sm font-semibold text-brand-ink">Based in Ibadan, built for emerging markets</p>
        <p className="text-[13px] text-brand-body">Funding micro, small and informal retailers.</p>
      </div>
    </div>
  );
}

export default function AboutUs() {
  return (
    <LandingLayout>
      <title>About us · Loadstone</title>
      <meta name="description" content="Loadstone is a supply-chain finance company giving retailers collateral-free financing and connecting them to trusted distributors and manufacturers." />

      <PageHero
        title={
          <>
            We fund the shops that keep Africa’s <span className="text-brand-purple">shelves full</span>.
          </>
        }
        intro="Loadstone is an Ibadan-based financial services company for micro, small and informal retailers. We give them access to business financing and connect them to trusted distributors and manufacturers."
        actions={
          <>
            <ButtonLink to={SIGNUP_LINK} arrow>
              Get funded
            </ButtonLink>
            <ButtonLink to="/contact-us" variant="secondary">
              Talk to us
            </ButtonLink>
          </>
        }
        aside={<AfricaMap />}
      />

      <section className="relative isolate overflow-hidden bg-brand-surface py-24 sm:py-32" aria-labelledby="eco-title">
        <Aurora />
        <Container>
          <SectionHeading
            id="eco-title"
            title={
              <>
                A supply-chain finance <span className="marker">ecosystem</span>.
              </>
            }
            intro="Goods only reach customers when every link in the chain has the cash to move. We make sure the links hold."
          />
          <div className="mt-14">
            <ChainDiagram />
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-white py-24 sm:py-32" aria-label="Mission and vision">
        <Aurora />
        <Container className="grid gap-5 lg:grid-cols-2">
          <article className="glass-purple relative overflow-hidden rounded-[2rem] p-8 text-white sm:p-12" data-reveal="">
            <h2 className="font-display text-sm font-semibold text-white/85">Our mission</h2>
            <p className="mt-4 font-display text-[1.75rem] font-bold leading-snug sm:text-[2.1rem]">
              Help SMEs across emerging markets get the financing they need to grow.
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-white/90">
              We believe every business can grow bigger with the right financial
              support behind it. That belief shapes every product we build.
            </p>
          </article>
          <article className="relative overflow-hidden rounded-[2rem] bg-brand-night p-8 text-white sm:p-12" data-reveal="" style={{ ["--reveal-delay" as string]: "120ms" }}>
            <h2 className="font-display text-sm font-semibold text-brand-yellow">Our vision</h2>
            <p className="mt-4 font-display text-[1.75rem] font-bold leading-snug sm:text-[2.1rem]">
              An inclusive ecosystem where every retailer can grow sustainably.
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-white/80">
              Fuelling retail growth by giving every micro and informal retailer access
              to the capital and supply networks they need.
            </p>
          </article>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-brand-night py-24 text-white sm:py-32" aria-labelledby="promises-title">
        <Aurora tone="dark" />
        <svg className="pointer-events-none absolute -right-24 top-10 hidden h-[34rem] text-white/[0.04] lg:block" viewBox="0 0 200 400" fill="currentColor" aria-hidden="true">
          <circle cx="60" cy="110" r="52" />
          <circle cx="140" cy="110" r="52" />
          <circle cx="60" cy="200" r="52" />
          <circle cx="140" cy="200" r="52" />
          <circle cx="60" cy="290" r="52" />
          <circle cx="140" cy="290" r="52" />
        </svg>
        <Container>
          <div className="max-w-3xl">
            <h2 id="promises-title" className="font-display text-[2rem] font-bold leading-[1.1] sm:text-[2.5rem] lg:text-[3rem]" data-reveal="">
              Promises you can <span className="marker marker-on-dark">hold us to</span>.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70" data-reveal="">
              Values are easy to print on a wall. These are the commitments that show
              up in every application we handle.
            </p>
          </div>
          <ul className="mt-14 grid gap-5 md:grid-cols-2">
            {promises.map((p, i) => (
              <li
                key={p.title}
                className="glass-dark group relative flex flex-col justify-between overflow-hidden rounded-[1.75rem] p-7 transition-colors duration-500 hover:bg-white/[0.11] sm:p-9"
                data-reveal=""
                style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}
              >
                <div>
                  <h3 className="font-display text-2xl font-bold leading-snug sm:text-[1.75rem]">{p.title}</h3>
                  <p className="mt-3 max-w-md leading-relaxed text-white/70">{p.body}</p>
                </div>
                <p className="mt-8 inline-flex items-center gap-2 self-start rounded-full bg-brand-yellow px-4 py-2 text-sm font-bold text-brand-night">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-night" aria-hidden="true" />
                  {p.proof}
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand
        title="Grow with a partner that understands trade."
        body="Whether you sell from a stall or supply a whole market, we’d like to fund your next step."
      />
    </LandingLayout>
  );
}
