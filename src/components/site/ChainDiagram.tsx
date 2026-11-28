const nodes = [
  { title: "Manufacturers", body: "Make the goods Nigeria buys every day." },
  { title: "Distributors", body: "Move stock from factory to market." },
  { title: "Retailers", body: "Put it on the shelf, close to customers." },
  { title: "Customers", body: "Buy what they need, when they need it." },
];

/**
 * The supply chain Loadstone finances, with money pulses travelling along each link.
 * Pure SVG + CSS; the pulses stop for reduced motion.
 */
export default function ChainDiagram() {
  return (
    <div className="relative">
      <ol className="relative grid gap-4 md:grid-cols-4 md:gap-8">
        {nodes.map((n, i) => (
          <li key={n.title} className="relative rounded-[1.5rem] bg-white p-6 ring-1 ring-brand-line/70" data-reveal="" style={{ ["--reveal-delay" as string]: `${i * 110}ms` }}>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand-purple-tint" aria-hidden="true">
              <span className="h-3 w-3 rounded-full bg-brand-purple" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold text-brand-ink">{n.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-brand-body">{n.body}</p>
            {i < nodes.length - 1 && (
              <span className="chain-link absolute -right-8 top-11 z-10 hidden h-px w-8 bg-brand-purple/40 md:block" aria-hidden="true">
                <span className="chain-pulse" style={{ animationDelay: `${i * 0.6}s` }} />
              </span>
            )}
          </li>
        ))}
      </ol>
      <div className="mt-6 rounded-[1.5rem] bg-brand-purple p-6 text-white md:p-7" data-reveal="">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <p className="font-display text-lg font-bold">Loadstone funds the links between them</p>
          <ul className="flex flex-wrap gap-2 text-sm font-medium">
            <li className="rounded-full bg-white/15 px-3 py-1.5">LPO financing</li>
            <li className="rounded-full bg-white/15 px-3 py-1.5">Invoice discounting</li>
            <li className="rounded-full bg-white/15 px-3 py-1.5">Working capital</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
