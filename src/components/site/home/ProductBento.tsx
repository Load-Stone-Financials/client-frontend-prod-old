import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Container, SectionHeading } from "../ui";

function Card({
  title,
  body,
  to,
  linkLabel,
  children,
  className = "",
  delay = 0,
}: {
  title: string;
  body: string;
  to: string;
  linkLabel: string;
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[1.75rem] bg-white p-6 ring-1 ring-brand-line/70 transition-shadow duration-500 hover:shadow-[0_30px_60px_-30px_rgb(23_11_54/0.35)] sm:p-7 ${className}`}
      data-reveal=""
      style={{ ["--reveal-delay" as string]: `${delay}ms` }}
    >
      <div className="relative mb-6 min-h-[150px] flex-1 rounded-2xl bg-brand-surface p-4" aria-hidden="true">
        {children}
      </div>
      <h3 className="font-display text-xl font-bold text-brand-ink">{title}</h3>
      <p className="mt-2 leading-relaxed text-brand-body">{body}</p>
      <Link
        to={to}
        className="mt-4 inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-brand-purple after:absolute after:inset-0 after:rounded-[1.75rem] after:content-['']"
      >
        {linkLabel}
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </Link>
    </article>
  );
}

function ShelfVisual() {
  const rows = [
    ["#602fcc", "#f1582e", "#eaa942", "#9668ff", "#602fcc", "#eaa942"],
    ["#eaa942", "#602fcc", "#9668ff", "#f1582e", "#602fcc", "#9668ff"],
  ];
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-center justify-between text-[12px] font-semibold text-brand-ink">
        <span>Shelf stock</span>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-emerald-700">Restocked</span>
      </div>
      {rows.map((row, r) => (
        <div key={r} className="flex items-end gap-1.5 border-b-4 border-brand-line pb-1">
          {row.map((c, i) => (
            <span
              key={i}
              className="h-9 flex-1 rounded-md transition-transform duration-500 group-hover:-translate-y-1"
              style={{ background: c, transitionDelay: `${(r * 6 + i) * 40}ms`, opacity: 0.85 }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

function LpoVisual() {
  return (
    <div className="flex h-full flex-col justify-center gap-3">
      {[
        { k: "Purchase order received", v: "120 cartons" },
        { k: "Distributor paid", v: "₦2.4M" },
        { k: "Delivered in full", v: "Today" },
      ].map((s, i) => (
        <div key={s.k} className="flex items-center gap-3">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-purple text-[11px] font-bold text-white">
            {i + 1}
          </span>
          <span className="flex-1 text-[13px] font-medium text-brand-ink">{s.k}</span>
          <span className="text-[12px] font-semibold text-brand-body tabular-nums">{s.v}</span>
        </div>
      ))}
    </div>
  );
}

function InvoiceVisual() {
  return (
    <div className="relative mx-auto flex h-full max-w-[240px] flex-col justify-center rounded-xl bg-white p-4 shadow-sm">
      <p className="text-[11px] text-brand-body">Invoice · due in 30 days</p>
      <p className="font-display text-2xl font-bold text-brand-ink tabular-nums">₦2,880,000</p>
      <div className="mt-3 space-y-1.5">
        <span className="block h-1.5 w-full rounded bg-brand-line" />
        <span className="block h-1.5 w-3/4 rounded bg-brand-line" />
      </div>
      <span className="absolute -right-2 top-3 rotate-[-10deg] rounded-md border-2 border-brand-purple bg-white px-2 py-0.5 text-[11px] font-black tracking-wide text-brand-purple transition-transform duration-500 group-hover:rotate-[-4deg] group-hover:scale-110">
        PAID EARLY
      </span>
    </div>
  );
}

function SavingsVisual() {
  return (
    <div className="flex h-full items-end gap-1.5">
      {[30, 38, 35, 50, 58, 66, 80, 92].map((h, i) => (
        <span
          key={i}
          className="flex-1 origin-bottom rounded-t-md bg-brand-purple transition-transform duration-700 group-hover:scale-y-110"
          style={{ height: `${h}%`, opacity: 0.3 + i * 0.09, transitionDelay: `${i * 40}ms` }}
        />
      ))}
    </div>
  );
}

function InvestVisual() {
  return (
    <div className="flex h-full flex-col justify-center">
      <p className="text-[12px] text-brand-body">Start from</p>
      <p className="font-display text-4xl font-bold text-brand-ink tabular-nums">₦5,000</p>
      <p className="mt-2 text-[12px] font-medium text-brand-purple">Your money funds real trade</p>
    </div>
  );
}

export default function ProductBento() {
  return (
    <section className="bg-brand-surface py-24 sm:py-32" aria-labelledby="products-title">
      <Container>
        <SectionHeading
          id="products-title"
          title={
            <>
              Everything the trade runs on, in <span className="marker">one account</span>.
            </>
          }
          intro="Three ways to fund the stock you buy and sell, and a place for your profit to keep working."
        />
        <div className="mt-14 grid gap-5 md:grid-cols-6">
          <Card
            className="md:col-span-3 lg:col-span-2"
            title="Working capital"
            body="Restock before the shelves run dry. Funding for the goods your customers buy every day."
            to="/finance#working-capital"
            linkLabel="Fund a restock"
          >
            <ShelfVisual />
          </Card>
          <Card
            className="md:col-span-3 lg:col-span-2"
            delay={80}
            title="LPO financing"
            body="Say yes to the big order. We pay your distributor against the purchase order so you deliver in full."
            to="/finance#lpo"
            linkLabel="Fund an order"
          >
            <LpoVisual />
          </Card>
          <Card
            className="md:col-span-6 lg:col-span-2"
            delay={160}
            title="Invoice discounting"
            body="Delivered but waiting to be paid? Turn the invoice into cash today and keep trading."
            to="/finance#invoice"
            linkLabel="Get paid sooner"
          >
            <InvoiceVisual />
          </Card>
          <Card
            className="md:col-span-3"
            delay={80}
            title="Savings plans"
            body="Set money aside for the next season, with flexible saving and withdrawal when opportunity knocks."
            to="/Saving-Investment"
            linkLabel="Start saving"
          >
            <SavingsVisual />
          </Card>
          <Card
            className="md:col-span-3"
            delay={160}
            title="Investment"
            body="Lend with Loadstone and help fund the supply chain. Plans start from ₦5,000."
            to="/Saving-Investment#invest"
            linkLabel="See investment plans"
          >
            <InvestVisual />
          </Card>
        </div>
      </Container>
    </section>
  );
}
