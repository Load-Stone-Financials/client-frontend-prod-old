import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { Container, ButtonLink } from "../site/ui";

type QA = { q: string; a: string };
type Group = { title: string; items: QA[] };

const faqGroups: Group[] = [
  {
    title: "Loans",
    items: [
      {
        q: "Which businesses does Loadstone fund?",
        a: "Retailers, distributors and suppliers in the fast-moving consumer goods (FMCG) trade, including micro, small and informal businesses. If you buy and sell stock, we want to hear from you.",
      },
      {
        q: "How much can I borrow?",
        a: "Loans start from ₦50,000 and go up to ₦10M, depending on your business and the type of financing you choose.",
      },
      {
        q: "Do I need collateral?",
        a: "No. Our working capital, LPO and invoice financing are collateral-free. We look at your business, not your property.",
      },
      {
        q: "How quickly can I get the money?",
        a: "Once your profile is verified and your application is approved, funds can land in your account in about six hours.",
      },
      {
        q: "How do I qualify?",
        a: "You’ll need a valid ID, verification of your business and a good record of paying what you owe. Create an account and complete your business profile to get started.",
      },
      {
        q: "I just started my business. Can I still apply?",
        a: "Yes. New businesses may qualify, depending on our eligibility checks and the documents you can provide.",
      },
      {
        q: "What if I can’t repay on time?",
        a: "Late payments may attract penalties, so talk to us early. Our support team can walk you through restructuring options before a missed payment becomes a problem.",
      },
    ],
  },
  {
    title: "Savings & investing",
    items: [
      {
        q: "How do I save with Loadstone?",
        a: "Join one of our savings plans from your account. Plans come with competitive interest and flexible saving and withdrawal.",
      },
      {
        q: "What’s the minimum I can invest?",
        a: "You can start investing from ₦5,000, depending on the plan you choose.",
      },
    ],
  },
  {
    title: "Insurance",
    items: [
      {
        q: "How does insurance work on Loadstone?",
        a: "Insurance protects your business by making sure your loan obligations are covered if something unexpected happens.",
      },
      {
        q: "Which insurance plans are available?",
        a: "We offer several tiers, matched to the size of your business and the type of loan you take.",
      },
    ],
  },
  {
    title: "About Loadstone",
    items: [
      {
        q: "What is Loadstone?",
        a: "Loadstone is a digital financial services company that funds the FMCG supply chain. We give retailers collateral-free financing and connect them to trusted distributors and manufacturers.",
      },
      {
        q: "Is Loadstone a bank?",
        a: "No. Loadstone is a licensed financial services provider that operates fully online.",
      },
    ],
  },
];

function Item({ qa, open, onToggle, level = 3 }: { qa: QA; open: boolean; onToggle: () => void; level?: 2 | 3 }) {
  const id = useId();
  const H = level === 2 ? "h2" : "h3";
  return (
    <li className="border-b border-brand-line">
      <H className="m-0">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          id={`${id}-button`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 py-5 text-start font-display text-[17px] font-semibold text-brand-ink transition-colors hover:text-brand-purple"
        >
          {qa.q}
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              open ? "rotate-45 bg-brand-purple text-white" : "bg-brand-purple-tint text-brand-purple"
            }`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 3v10M3 8h10" strokeLinecap="round" />
            </svg>
          </span>
        </button>
      </H>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="max-w-2xl pb-6 leading-relaxed text-brand-body">{qa.a}</p>
        </div>
      </div>
    </li>
  );
}

/**
 * FAQ section. On the home page it shows the most-asked questions;
 * on the FAQ page (`asPageTitle`) it shows every group with tabs.
 */
export default function FAQSection({ asPageTitle = false }: { asPageTitle?: boolean }) {
  const Heading = asPageTitle ? "h1" : "h2";
  const [group, setGroup] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const items = asPageTitle ? faqGroups[group].items : faqGroups[0].items.slice(0, 5).concat(faqGroups[3].items[1]);

  return (
    <section id="faq" className={`bg-brand-surface ${asPageTitle ? "pt-36 pb-24" : "py-24 sm:py-32"}`} aria-labelledby="faq-title">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
        <div>
          <Heading id="faq-title" className="font-display text-[2rem] font-bold leading-[1.1] text-brand-ink sm:text-[2.5rem] lg:text-[3rem]" data-reveal="">
            {asPageTitle ? "Questions, answered." : (
              <>
                Questions business owners <span className="marker">ask us</span>.
              </>
            )}
          </Heading>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-brand-body" data-reveal="">
            Straight answers about borrowing, saving and how Loadstone works.
          </p>

          {asPageTitle && (
            <div role="tablist" aria-label="Question topics" className="mt-8 flex flex-wrap gap-2">
              {faqGroups.map((g, i) => (
                <button
                  key={g.title}
                  type="button"
                  role="tab"
                  aria-selected={group === i}
                  onClick={() => {
                    setGroup(i);
                    setOpenIndex(0);
                  }}
                  className={`min-h-11 rounded-full px-5 text-sm font-semibold transition-colors ${
                    group === i ? "bg-brand-purple text-white" : "bg-white text-brand-ink ring-1 ring-brand-line hover:ring-brand-purple"
                  }`}
                >
                  {g.title}
                </button>
              ))}
            </div>
          )}

          <div className="mt-10 rounded-[1.75rem] bg-brand-night p-7 text-white" data-reveal="">
            <p className="font-display text-xl font-bold">Still wondering about something?</p>
            <p className="mt-2 text-white/70">Our team is available 24/7 and happy to talk it through.</p>
            <ButtonLink to="/contact-us" variant="light" className="mt-5" arrow>
              Talk to us
            </ButtonLink>
          </div>
        </div>

        <ul className="border-t border-brand-line" role={asPageTitle ? "tabpanel" : undefined} aria-label={asPageTitle ? faqGroups[group].title : undefined}>
          {items.map((qa, i) => (
            <Item key={qa.q} qa={qa} level={asPageTitle ? 2 : 3} open={openIndex === i} onToggle={() => setOpenIndex(openIndex === i ? null : i)} />
          ))}
          {!asPageTitle && (
            <li className="pt-6">
              <Link to="/faq" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-purple underline-offset-4 hover:underline">
                See all questions
              </Link>
            </li>
          )}
        </ul>
      </Container>
    </section>
  );
}
