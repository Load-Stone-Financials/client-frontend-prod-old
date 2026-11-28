import { useEffect, useRef, useState, type ReactNode } from "react";
import PhoneFrame from "../PhoneFrame";
import { Container, TextLink } from "../ui";

type Moment = {
  time: string;
  title: string;
  body: string;
  link: { label: string; to: string };
  screen: ReactNode;
};

function Row({ label, value, tone = "ink" }: { label: string; value: string; tone?: "ink" | "green" | "red" }) {
  const color = tone === "green" ? "text-emerald-700" : tone === "red" ? "text-brand-orange" : "text-brand-ink";
  return (
    <div className="flex items-center justify-between rounded-xl bg-brand-surface px-3 py-2.5 text-[12.5px]">
      <span className="text-brand-body">{label}</span>
      <span className={`font-semibold tabular-nums ${color}`}>{value}</span>
    </div>
  );
}

function Screen({ title, status, children }: { title: string; status: string; children: ReactNode }) {
  return (
    <div className="px-5 pb-7 pt-3 text-start">
      <p className="text-xs font-medium text-brand-body">{title}</p>
      <p className="mt-0.5 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
        {status}
      </p>
      <div className="mt-4 space-y-2">{children}</div>
    </div>
  );
}

const moments: Moment[] = [
  {
    time: "7:30 am",
    title: "The shelves thin out before the weekend rush.",
    body: "Noodles, milk and detergent are nearly gone and the distributor’s van comes at noon. Bisi requests a restock loan from her phone. No collateral, no queue at a banking hall.",
    link: { label: "How working capital works", to: "/finance#working-capital" },
    screen: (
      <Screen title="Working capital" status="Approved">
        <p className="font-display text-3xl font-bold text-brand-ink tabular-nums">₦750,000</p>
        <Row label="Purpose" value="Weekend restock" />
        <Row label="Requested" value="7:34 am" />
        <Row label="Funds received" value="1:10 pm" tone="green" />
        <div className="pt-2">
          <p className="text-[11px] font-medium text-brand-body">Shelf stock</p>
          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-brand-surface">
            <div className="h-full w-[92%] rounded-full bg-brand-purple" />
          </div>
        </div>
      </Screen>
    ),
  },
  {
    time: "11:00 am",
    title: "A school canteen sends a purchase order for 120 cartons.",
    body: "It’s the biggest order she has seen, and too big for today’s takings. With LPO financing, Loadstone pays her distributor against the order so she can deliver every carton.",
    link: { label: "How LPO financing works", to: "/finance#lpo" },
    screen: (
      <Screen title="LPO #0248" status="Funded">
        <Row label="Buyer" value="School canteen" />
        <Row label="Order" value="120 cartons" />
        <Row label="Paid to distributor" value="₦2,400,000" tone="green" />
        <ol className="mt-3 grid grid-cols-3 gap-1 text-center text-[11.5px] font-semibold">
          <li className="rounded-lg bg-brand-purple px-1 py-2 text-white">Order in</li>
          <li className="rounded-lg bg-brand-purple px-1 py-2 text-white">Funded</li>
          <li className="rounded-lg bg-brand-purple-tint px-1 py-2 text-brand-purple">Delivered</li>
        </ol>
      </Screen>
    ),
  },
  {
    time: "3:00 pm",
    title: "Delivered. Now the 30-day wait begins.",
    body: "The canteen pays on 30-day terms. Invoice discounting releases cash against that invoice today, so Bisi can restock again instead of waiting a month.",
    link: { label: "How invoice discounting works", to: "/finance#invoice" },
    screen: (
      <Screen title="Invoice INV-1093" status="Paid early">
        <div className="relative rounded-xl border border-dashed border-brand-line p-3">
          <p className="text-[11px] text-brand-body">Due in 30 days</p>
          <p className="font-display text-2xl font-bold text-brand-ink tabular-nums">₦2,880,000</p>
          <span className="absolute right-3 top-3 rotate-[-8deg] rounded-md border-2 border-brand-purple px-2 py-0.5 text-[11px] font-black tracking-wide text-brand-purple">
            PAID EARLY
          </span>
        </div>
        <Row label="Cash released today" value="Received" tone="green" />
        <Row label="Customer pays" value="In 30 days" />
      </Screen>
    ),
  },
  {
    time: "8:00 pm",
    title: "Shutters down. The profit goes to work.",
    body: "What’s left of the day’s takings goes into a Loadstone savings plan. It stays flexible, ready for the next big order.",
    link: { label: "Explore savings and investment", to: "/Saving-Investment" },
    screen: (
      <Screen title="Savings plan" status="Growing">
        <p className="font-display text-3xl font-bold text-brand-ink tabular-nums">₦418,500</p>
        <div className="flex h-24 items-end gap-1.5 pt-2" aria-hidden="true">
          {[28, 36, 34, 48, 55, 61, 74, 86].map((h, i) => (
            <span key={i} className="flex-1 rounded-t-md bg-brand-purple" style={{ height: `${h}%`, opacity: 0.35 + i * 0.08 }} />
          ))}
        </div>
        <Row label="Withdrawals" value="Flexible" />
      </Screen>
    ),
  },
];

export default function DayInTheTrade() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="relative bg-brand-night py-24 text-white sm:py-32" aria-labelledby="day-title">
      <Container>
        <div className="max-w-3xl">
          <h2 id="day-title" className="font-display text-[2rem] font-bold leading-[1.1] sm:text-[2.5rem] lg:text-[3rem]" data-reveal="">
            One busy day, and <span className="marker marker-on-dark">every naira</span> keeps moving.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/70" data-reveal="">
            Follow Bisi, who runs a provision store in Bodija Market, Ibadan, from
            opening time to closing time.
          </p>
          <p className="mt-2 text-sm text-white/65">Illustrative story. Names and amounts are examples.</p>
        </div>

        <div className="mt-16 grid gap-16 lg:grid-cols-[1fr_380px] lg:gap-24">
          <ol className="relative space-y-6 lg:space-y-[20vh] lg:py-[8vh]">
            <span className="absolute left-[7px] top-2 bottom-2 w-px bg-white/15" aria-hidden="true" />
            <span
              className="absolute left-[7px] top-2 w-px bg-brand-orange transition-[height] duration-700"
              style={{ height: `${(active / (moments.length - 1)) * 100}%` }}
              aria-hidden="true"
            />
            {moments.map((m, i) => (
              <li
                key={m.time}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                data-index={i}
                className={`relative pl-10 transition-opacity duration-500 ${active === i ? "opacity-100" : "lg:opacity-70"}`}
              >
                <span
                  className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 transition-colors duration-500 ${
                    active >= i ? "border-brand-orange bg-brand-orange" : "border-white/30 bg-brand-night"
                  }`}
                  aria-hidden="true"
                />
                <p className="text-sm font-semibold tabular-nums text-brand-yellow">{m.time}</p>
                <h3 className="mt-2 font-display text-2xl font-bold leading-snug sm:text-[1.75rem]">{m.title}</h3>
                <p className="mt-3 max-w-xl leading-relaxed text-white/70">{m.body}</p>
                <div className="mt-2 [&_a]:text-white">
                  <TextLink to={m.link.to}>{m.link.label}</TextLink>
                </div>
                <div className="mt-8 lg:hidden">
                  <PhoneFrame className="scale-[0.92]">{m.screen}</PhoneFrame>
                </div>
              </li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-28">
              <PhoneFrame label={`${moments[active].time}: ${moments[active].title}`}>
                <div className="relative min-h-[420px]">
                  {moments.map((m, i) => (
                    <div
                      key={m.time}
                      aria-hidden={active !== i}
                      className={`absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        active === i ? "translate-y-0 opacity-100" : active > i ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"
                      }`}
                    >
                      {m.screen}
                    </div>
                  ))}
                </div>
              </PhoneFrame>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
