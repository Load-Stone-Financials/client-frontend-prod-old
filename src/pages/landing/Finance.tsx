import LandingLayout from "../../components/_shared/LandingLayout";
import BaseDirectories from "@/baseDir/baseDirectories";
import { SIGNUP_LINK } from "@/types/onboarding";
import PageHero from "@/components/site/PageHero";
import FeatureSplit from "@/components/site/FeatureSplit";
import HowItWorks from "@/components/site/home/HowItWorks";
import CtaBand from "@/components/site/CtaBand";
import { ButtonLink, Container } from "@/components/site/ui";

const img = (p: string) => `${BaseDirectories.IMAGES_DIR}/site/${p}`;

const jumps = [
  { id: "working-capital", label: "Working capital" },
  { id: "lpo", label: "LPO financing" },
  { id: "invoice", label: "Invoice discounting" },
];

export default function Finance() {
  return (
    <LandingLayout>
      <title>Business loans · Loadstone</title>
      <meta name="description" content="Up to ₦10M in about six hours, with no collateral: working capital, LPO financing and invoice discounting." />

      <PageHero
        title={
          <>
            Three ways to fund the trade. <span className="text-brand-purple">Zero collateral.</span>
          </>
        }
        intro="Skip the delays and the paperwork. Get up to ₦10M, often in about six hours, for a restock, a purchase order or an invoice your customer hasn’t paid yet."
        actions={
          <ButtonLink to={SIGNUP_LINK} arrow>
            Get funded
          </ButtonLink>
        }
        media={{ src: img("finance-hero.webp"), alt: "Hand holding a fan of ₦1,000 notes" }}
      />

      <nav aria-label="Jump to a product" className="sticky top-[5.5rem] z-30 -mt-7 mb-0">
        <Container>
          <ul className="glass-strong mx-auto flex w-fit max-w-full gap-1 overflow-x-auto rounded-full p-1.5">
            {jumps.map((j) => (
              <li key={j.id}>
                <a href={`#${j.id}`} className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full px-4 text-sm font-semibold text-brand-ink transition-colors hover:bg-brand-purple-tint hover:text-brand-purple">
                  {j.label}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </nav>

      <FeatureSplit
        id="working-capital"
        title="Working capital for the day-to-day."
        body={
          <p>
            Stock, rent, transport, salaries: the costs don’t wait for sales to come in.
            Working capital keeps your business running smoothly through the slow days
            and gives you room to grow on the busy ones.
          </p>
        }
        points={["Restock fast-moving goods before you run out", "Cover operating costs between sales", "No collateral and no long forms"]}
        badge="Restock before you run out"
        action={
          <ButtonLink to={SIGNUP_LINK} arrow>
            Apply for working capital
          </ButtonLink>
        }
        media={{ src: img("working-capital.webp"), alt: "Two shoppers browsing well-stocked supermarket shelves" }}
      />

      <FeatureSplit
        id="lpo"
        tone="surface"
        reverse
        title="LPO financing for the order that changes everything."
        body={
          <p>
            A big purchase order is only good news if you can fulfil it. We fund the
            order so your supplier gets paid, you deliver in full, and bigger buyers
            learn they can count on you.
          </p>
        }
        points={["Take on larger contracts with confidence", "Your supplier is paid against the purchase order", "Deliver in full and on time"]}
        badge="Supplier paid against the order"
        action={
          <ButtonLink to={SIGNUP_LINK} arrow>
            Fund a purchase order
          </ButtonLink>
        }
        media={{ src: img("lpo.webp"), alt: "Traders selling tomatoes at Bodija Market, Ibadan" }}
      />

      <FeatureSplit
        id="invoice"
        title="Invoice discounting for when customers pay later."
        body={
          <p>
            You’ve delivered the goods, but your customer pays on credit. Invoice
            discounting turns that invoice into cash now, so you can keep buying and
            selling while you wait. It takes a few clicks to apply.
          </p>
        }
        points={["Cash against invoices you’ve already issued", "Keep stock moving while customers pay on terms", "Apply in a few clicks from your phone"]}
        badge="Cash before the due date"
        action={
          <ButtonLink to={SIGNUP_LINK} arrow>
            Get paid sooner
          </ButtonLink>
        }
        media={{ src: img("invoice.webp"), alt: "Business owner reviewing her accounts on a laptop" }}
      />

      <HowItWorks />
      <CtaBand
        title="Ready when the next order lands."
        body="Set up your account now, so funding is a few taps away the moment you need it."
      />
    </LandingLayout>
  );
}
