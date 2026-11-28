import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import LandingLayout from "./LandingLayout";
import Aurora from "../site/Aurora";

interface TocEntry {
  id: string;
  label: string;
}

interface LegalPageLayoutProps {
  icon: LucideIcon;
  title: string;
  lastUpdated?: string;
  intro?: string;
  toc: TocEntry[];
  children: ReactNode;
}

export default function LegalPageLayout({
  icon: Icon,
  title,
  lastUpdated,
  intro,
  toc,
  children,
}: LegalPageLayoutProps) {
  return (
    <LandingLayout>
      <section className="relative isolate overflow-hidden bg-brand-surface pt-32 pb-16 sm:pt-40">
        <Aurora />
        <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_20%,black,transparent_70%)]" aria-hidden="true" />
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className="flex items-center gap-4">
            <span className="glass inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-brand-purple">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            {lastUpdated && (
              <span className="glass rounded-full px-4 py-1.5 text-sm font-medium text-brand-body">
                Last updated {lastUpdated}
              </span>
            )}
          </div>
          <h1 className="mt-6 font-display text-[2.5rem] font-bold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-[3.25rem]">{title}</h1>
          {intro && <p className="mt-5 max-w-3xl text-lg leading-relaxed text-brand-body">{intro}</p>}
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 pb-24 sm:px-8">
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[240px_1fr]">
          <nav className="hidden lg:block">
            <div className="sticky top-28 rounded-2xl bg-brand-surface p-5">
              <p className="mb-3 text-sm font-semibold text-brand-ink">On this page</p>
              <ul className="space-y-1">
                {toc.map((entry) => (
                  <li key={entry.id}>
                    <a
                      href={`#${entry.id}`}
                      className="block rounded-lg px-3 py-1.5 text-sm text-brand-body transition hover:bg-white hover:text-brand-purple"
                    >
                      {entry.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>

          <details className="rounded-2xl bg-brand-surface p-5 lg:hidden">
            <summary className="cursor-pointer text-sm font-semibold text-brand-purple">
              On this page
            </summary>
            <ul className="mt-3 space-y-1">
              {toc.map((entry) => (
                <li key={entry.id}>
                  <a href={`#${entry.id}`} className="block rounded-lg px-3 py-1.5 text-sm text-gray-600 hover:bg-brand-surface hover:text-brand-purple">
                    {entry.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>

          <article className="min-w-0 max-w-[62ch] [&_h2]:scroll-mt-28 [&_h3]:scroll-mt-28">
            {children}
          </article>
        </div>
      </div>
    </LandingLayout>
  );
}
