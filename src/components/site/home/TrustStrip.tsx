const items = [
  { title: "Licensed provider", detail: "A licensed financial services company, not a bank" },
  { title: "No collateral", detail: "We look at your business, not your property" },
  { title: "Fully digital", detail: "Apply from your phone, no branch visits" },
  { title: "Support, 24/7", detail: "A real person whenever you need one" },
  { title: "Data protected", detail: "Handled in line with the NDPR" },
];

function Icon({ i }: { i: number }) {
  const paths = [
    "M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4",
    "M5 12h14M12 5v14",
    "M8 3h8a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Zm3 15h2",
    "M4 13a8 8 0 0 1 16 0v4a2 2 0 0 1-2 2h-1v-6h3M4 13v4a2 2 0 0 0 2 2h1v-6H4",
    "M7 11V8a5 5 0 0 1 10 0v3M6 11h12v9H6z",
  ];
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[i]} />
    </svg>
  );
}

export default function TrustStrip() {
  return (
    <section aria-label="Why businesses trust Loadstone" className="relative isolate bg-brand-surface px-5 pb-16 sm:px-8">
      <ul className="relative mx-auto grid max-w-[1200px] grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {items.map((item, i) => (
          <li key={item.title} className="glass flex gap-3 rounded-2xl px-5 py-5" data-reveal="" style={{ ["--reveal-delay" as string]: `${i * 70}ms` }}>
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-purple-tint text-brand-purple">
              <Icon i={i} />
            </span>
            <span>
              <span className="block font-semibold text-brand-ink">{item.title}</span>
              <span className="mt-0.5 block text-sm leading-snug text-brand-body">{item.detail}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
