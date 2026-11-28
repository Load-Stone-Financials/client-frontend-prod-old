import LandingLayout from "../../components/_shared/LandingLayout";
import BaseDirectories from "../../baseDir/baseDirectories";
import { SIGNUP_LINK } from "@/types/onboarding";
import PageHero from "@/components/site/PageHero";
import ChainDiagram from "@/components/site/ChainDiagram";
import CtaBand from "@/components/site/CtaBand";
import { ButtonLink, Container, SectionHeading } from "@/components/site/ui";

const values = [
  { name: "Professionalism", line: "We listen closely and treat your business with the care it deserves." },
  { name: "Innovation", line: "We keep looking for better ways to work, so financing feels simpler every time." },
  { name: "Service", line: "We go beyond the ask to meet what your business actually needs." },
  { name: "Excellence", line: "We set ambitious goals and care deeply about people, process and product." },
  { name: "Speed", line: "In trade, time is money. We move quickly so you can too." },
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
      {/* Nigeria, roughly where the market dots cluster */}
      <span className="map-ping absolute left-[33%] top-[41%] h-3.5 w-3.5 rounded-full bg-brand-orange" aria-hidden="true" />
      <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 backdrop-blur">
        <p className="text-sm font-semibold text-brand-ink">Built in Nigeria, for emerging markets</p>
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
        intro="Loadstone is a financial services company for micro, small and informal retailers. We give them access to business financing and connect them to trusted distributors and manufacturers."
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

      <section className="bg-brand-surface py-24 sm:py-32" aria-labelledby="eco-title">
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

      <section className="bg-white py-24 sm:py-32" aria-label="Mission and vision">
        <Container className="grid gap-5 lg:grid-cols-2">
          <article className="relative overflow-hidden rounded-[2rem] bg-brand-purple p-8 text-white sm:p-12" data-reveal="">
            <h2 className="font-display text-sm font-semibold text-white/85">Our mission</h2>
            <p className="mt-4 font-display text-[1.75rem] font-bold leading-snug sm:text-[2.1rem]">
              Help SMEs across emerging markets get the financing they need to grow.
            </p>
            <p className="mt-5 max-w-lg leading-relaxed text-white/80">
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

      <section className="bg-brand-surface py-24 sm:py-32" aria-labelledby="values-title">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="values-title" className="font-display text-[2rem] font-bold leading-[1.1] text-brand-ink sm:text-[2.5rem] lg:text-[3rem]" data-reveal="">
              What we <span className="marker">stand for</span>.
            </h2>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-brand-body" data-reveal="">
              Five values that decide how we treat every customer, every application
              and every naira.
            </p>
          </div>
          <ul className="divide-y divide-brand-line border-y border-brand-line">
            {values.map((v, i) => (
              <li key={v.name} className="grid gap-2 py-7 sm:grid-cols-[14rem_1fr] sm:gap-8" data-reveal="" style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
                <h3 className="font-display text-2xl font-bold text-brand-purple">{v.name}</h3>
                <p className="text-lg leading-relaxed text-brand-body">{v.line}</p>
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
