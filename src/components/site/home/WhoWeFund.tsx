import BaseDirectories from "@/baseDir/baseDirectories";
import { Container, SectionHeading } from "../ui";

const people = [
  {
    title: "Retailers",
    who: "Provision stores, mini-marts and market stalls",
    body: "Keep fast-selling goods on the shelf and never turn a customer away because you ran out.",
    img: `${BaseDirectories.IMAGES_DIR}/site/retailer.webp`,
    alt: "Shopkeeper in a blue kaftan inside his provision store, shelves packed with goods behind him",
  },
  {
    title: "Distributors",
    who: "Businesses that move stock from makers to shops",
    body: "Take on bigger orders and longer payment terms without starving the rest of your business of cash.",
    img: `${BaseDirectories.IMAGES_DIR}/site/distributor.webp`,
    alt: "Trader wheeling a barrow of watermelons through Bodija Market, Ibadan",
  },
  {
    title: "Suppliers & wholesalers",
    who: "The bulk buyers behind every busy market",
    body: "Turn invoices into working cash and keep goods flowing to the retailers who depend on you.",
    img: `${BaseDirectories.IMAGES_DIR}/site/wholesale.webp`,
    alt: "Wholesale market hall stacked with baskets of fresh tomatoes",
  },
];

export default function WhoWeFund() {
  return (
    <section className="bg-white py-24 sm:py-32" aria-labelledby="who-title">
      <Container>
        <SectionHeading
          id="who-title"
          title={
            <>
              Built for the people who keep <span className="marker">Nigeria stocked</span>.
            </>
          }
          intro="We finance the whole chain, from the stall at the market gate to the warehouse that supplies it."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {people.map((p, i) => (
            <figure
              key={p.title}
              className="group relative isolate flex min-h-[460px] flex-col justify-end overflow-hidden rounded-[1.75rem] p-6 text-white"
              data-reveal=""
              style={{ ["--reveal-delay" as string]: `${i * 100}ms` }}
            >
              <img
                src={p.img}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-brand-night/60 via-transparent to-transparent" aria-hidden="true" />
              <figcaption className="glass-ink rounded-2xl p-5">
                <p className="text-sm font-medium text-brand-yellow">{p.who}</p>
                <h3 className="mt-1 font-display text-2xl font-bold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-white/80">{p.body}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
