import LandingLayout from "../../components/_shared/LandingLayout";
import BaseDirectories from "@/baseDir/baseDirectories";
import { SIGNUP_LINK } from "@/types/onboarding";
import PageHero from "@/components/site/PageHero";
import FeatureSplit from "@/components/site/FeatureSplit";
import CtaBand from "@/components/site/CtaBand";
import { ButtonLink, Container, SectionHeading } from "@/components/site/ui";

const img = (p: string) => `${BaseDirectories.IMAGES_DIR}/landing/${p}`;

const habits = [
  {
    title: "Pay yourself first",
    body: "Move a slice of every good day’s takings into savings before it gets spent on something else.",
  },
  {
    title: "Save for the season",
    body: "Festive rushes and back-to-school weeks need stock up front. Build the pot months before.",
  },
  {
    title: "Spread your risk",
    body: "Put money across different opportunities so one slow month doesn’t undo your progress.",
  },
];

export default function SavingsInvestment() {
  return (
    <LandingLayout>
      <title>Savings & investment · Loadstone</title>
      <meta name="description" content="Flexible savings plans for your business goals, and investment plans from ₦5,000 that help fund real trade." />

      <PageHero
        title={
          <>
            Let today’s profit fund <span className="text-brand-purple">tomorrow’s growth</span>.
          </>
        }
        intro="Save toward your business goals with flexible plans, or invest from ₦5,000 and earn returns while helping other businesses get the capital they need."
        actions={
          <>
            <ButtonLink to={SIGNUP_LINK} arrow>
              Start saving
            </ButtonLink>
            <ButtonLink to="#invest" variant="secondary">
              See investment plans
            </ButtonLink>
          </>
        }
        media={{ src: img("savings/main.webp"), alt: "Stacks of gold coins growing in height" }}
      />

      <FeatureSplit
        id="savings"
        title="Savings that work as hard as you do."
        body={
          <p>
            Set money aside on purpose, for stock, for expansion or for a rainy day.
            Our savings plans come with competitive interest and the flexibility to
            add or withdraw when your business needs it.
          </p>
        }
        points={["Flexible saving and withdrawal", "Competitive interest on your balance", "Save with ARM, and lend with Loadstone"]}
        action={
          <ButtonLink to={SIGNUP_LINK} arrow>
            Open a savings plan
          </ButtonLink>
        }
        media={{ src: img("savings/img2.webp"), alt: "Hand holding a jar of coins labelled savings" }}
      />

      <section className="bg-brand-surface py-24 sm:py-28" aria-labelledby="habits-title">
        <Container>
          <SectionHeading
            id="habits-title"
            title={
              <>
                Small habits, <span className="marker">stronger business</span>.
              </>
            }
            intro="Saving strategically builds the foundation your business needs to grow, invest and last."
          />
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {habits.map((h, i) => (
              <li key={h.title} className="rounded-[1.75rem] bg-white p-7 ring-1 ring-brand-line/70" data-reveal="" style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
                <span className="block h-1.5 w-12 rounded-full bg-brand-orange" aria-hidden="true" />
                <h3 className="mt-6 font-display text-xl font-bold text-brand-ink">{h.title}</h3>
                <p className="mt-2 leading-relaxed text-brand-body">{h.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FeatureSplit
        id="invest"
        reverse
        title="Invest in the supply chain behind Nigeria’s shelves."
        body={
          <>
            <p>
              Lend with Loadstone and your money helps retailers and distributors get
              the capital they need to grow, while you earn attractive returns.
              Plans start from ₦5,000.
            </p>
            <p className="mt-4 text-sm">Investing involves risk. Read each plan’s terms before you commit.</p>
          </>
        }
        points={["Start from ₦5,000, depending on the plan", "Diversify across opportunities to spread risk", "Returns come from financing real trade"]}
        action={
          <ButtonLink to={SIGNUP_LINK} arrow>
            Start investing
          </ButtonLink>
        }
        media={{ src: img("savings/Img3.webp"), alt: "Rising stacks of coins with an upward red arrow" }}
      />

      <CtaBand
        title="Put your money to work for the trade."
        body="Open your account to save, invest, or both, and watch the numbers move in the right direction."
        primary={{ label: "Get started", to: SIGNUP_LINK }}
      />
    </LandingLayout>
  );
}
