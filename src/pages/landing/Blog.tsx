import LandingLayout from "../../components/_shared/LandingLayout";
import BlogPage from "../../data/BlogPage";
import CtaBand from "@/components/site/CtaBand";
import { Container } from "@/components/site/ui";
import Aurora from "@/components/site/Aurora";

export default function Blog() {
  return (
    <LandingLayout>
      <title>News · Loadstone</title>
      <meta name="description" content="News, updates and insights from Loadstone." />
      <section className="relative isolate overflow-hidden bg-brand-surface pt-32 pb-16 sm:pt-40">
        <Aurora />
        <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_70%)]" aria-hidden="true" />
        <Container>
          <h1 className="font-display text-[2.5rem] font-bold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-[3.25rem] lg:text-[3.75rem]" data-reveal="">
            News and <span className="text-brand-purple">insights</span>.
          </h1>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-brand-body" data-reveal="">
            Market updates and stories for people who buy, sell and grow.
          </p>
        </Container>
      </section>
      <section className="bg-brand-surface pb-24">
        <Container>
          <BlogPage />
        </Container>
      </section>
      <CtaBand title="Fund your next move." body="Collateral-free financing for restocks, purchase orders and invoices." />
    </LandingLayout>
  );
}
