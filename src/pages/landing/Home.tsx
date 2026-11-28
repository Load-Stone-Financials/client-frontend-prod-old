import LandingLayout from "../../components/_shared/LandingLayout";
import FAQ from "../../components/landingSections/FAQ";
import Hero from "../../components/site/home/Hero";
import TrustStrip from "../../components/site/home/TrustStrip";
import DayInTheTrade from "../../components/site/home/DayInTheTrade";
import ProductBento from "../../components/site/home/ProductBento";
import WhoWeFund from "../../components/site/home/WhoWeFund";
import HowItWorks from "../../components/site/home/HowItWorks";
import CtaBand from "../../components/site/CtaBand";

export default function Home() {
  return (
    <LandingLayout>
      <title>Loadstone · Collateral-free financing for Nigeria’s FMCG trade</title>
      <meta
        name="description"
        content="Working capital, LPO financing and invoice discounting for retailers and distributors. Up to ₦10M, no collateral, funds in about six hours."
      />
      <Hero />
      <TrustStrip />
      <DayInTheTrade />
      <ProductBento />
      <WhoWeFund />
      <HowItWorks />
      <FAQ />
      <CtaBand
        title={
          <>
            Your next restock is one application away.
          </>
        }
        body="Open your account, complete your business profile and apply from your phone. No collateral, no branch visit."
      />
    </LandingLayout>
  );
}
