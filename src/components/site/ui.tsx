import type { ReactNode } from "react";
import { Link } from "react-router-dom";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>{children}</div>;
}

type Variant = "primary" | "secondary" | "light" | "ghost-light" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-purple text-white hover:bg-brand-purple-dark shadow-[0_8px_24px_-8px_rgb(96_47_204/0.6)]",
  secondary:
    "bg-white text-brand-ink ring-1 ring-brand-line hover:ring-brand-purple hover:text-brand-purple",
  light: "bg-white text-brand-purple hover:bg-brand-purple-tint",
  "ghost-light": "text-white ring-1 ring-white/40 hover:bg-white/10",
  ghost: "text-brand-purple hover:bg-brand-purple-tint",
};

export function ButtonLink({
  to,
  children,
  variant = "primary",
  className = "",
  arrow = false,
}: {
  to: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
}) {
  const external = /^(https?:|mailto:|tel:)/.test(to);
  const cls = `group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 text-[15px] font-semibold transition-[background-color,color,box-shadow,transform] duration-300 active:scale-[0.98] ${variants[variant]} ${className}`;
  const inner = (
    <>
      {children}
      {arrow && (
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )}
    </>
  );
  return external ? (
    <a href={to} className={cls}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  );
}

export function TextLink({ to, children, className = "" }: { to: string; children: ReactNode; className?: string }) {
  return (
    <Link
      to={to}
      className={`group inline-flex min-h-11 items-center gap-1.5 font-semibold text-brand-purple underline-offset-4 hover:underline ${className}`}
    >
      {children}
      <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
}

/** Section heading: the heading carries the weight; an optional intro sits beside or below it. */
export function SectionHeading({
  title,
  intro,
  align = "split",
  tone = "light",
  id,
}: {
  title: ReactNode;
  intro?: ReactNode;
  align?: "split" | "center" | "start";
  tone?: "light" | "dark";
  id?: string;
}) {
  const titleCls = `font-display text-[2rem] leading-[1.1] font-bold sm:text-[2.5rem] lg:text-[3rem] ${tone === "dark" ? "text-white" : "text-brand-ink"}`;
  const introCls = `text-base leading-relaxed sm:text-lg ${tone === "dark" ? "text-white/75" : "text-brand-body"}`;
  if (align === "split") {
    return (
      <div className="grid gap-6 md:grid-cols-[1.3fr_1fr] md:items-end md:gap-16">
        <h2 id={id} className={titleCls} data-reveal="">
          {title}
        </h2>
        {intro && (
          <p className={`${introCls} max-w-md md:justify-self-end`} data-reveal="" style={{ ["--reveal-delay" as string]: "120ms" }}>
            {intro}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <h2 id={id} className={titleCls} data-reveal="">
        {title}
      </h2>
      {intro && (
        <p className={`${introCls} mt-5 ${align === "center" ? "mx-auto max-w-2xl" : "max-w-2xl"}`} data-reveal="" style={{ ["--reveal-delay" as string]: "120ms" }}>
          {intro}
        </p>
      )}
    </div>
  );
}

export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="none">
      <circle cx="10" cy="10" r="10" fill="currentColor" opacity="0.14" />
      <path d="m6 10.5 2.5 2.5L14 7.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
