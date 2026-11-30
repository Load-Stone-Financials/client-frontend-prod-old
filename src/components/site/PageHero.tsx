import type { ReactNode } from "react";
import { Container } from "./ui";
import Aurora from "./Aurora";

/** Shared hero for inner pages: headline and action on the left, a real image or product visual on the right. */
export default function PageHero({
  title,
  intro,
  actions,
  media,
  aside,
}: {
  title: ReactNode;
  intro: ReactNode;
  actions?: ReactNode;
  media?: { src: string; alt: string };
  aside?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-brand-surface pt-32 pb-20 sm:pt-40 sm:pb-24">
      <Aurora />
      <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_80%_30%,black,transparent_70%)]" aria-hidden="true" />
      <Container className={`grid items-center gap-14 ${media || aside ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div className={media || aside ? "" : "max-w-3xl"}>
          <h1
            className="font-display text-[2.5rem] font-bold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-[3.25rem] lg:text-[3.75rem]"
            data-reveal=""
          >
            {title}
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-body" data-reveal="" style={{ ["--reveal-delay" as string]: "100ms" }}>
            {intro}
          </p>
          {actions && (
            <div className="mt-9 flex flex-wrap gap-3" data-reveal="" style={{ ["--reveal-delay" as string]: "180ms" }}>
              {actions}
            </div>
          )}
        </div>
        {media && (
          <div className="relative" data-reveal="" style={{ ["--reveal-delay" as string]: "160ms" }}>
            <div className="glass absolute -inset-4 -z-10 rotate-[-3deg] rounded-[2.5rem]" aria-hidden="true" />
            <img
              src={media.src}
              alt={media.alt}
              fetchPriority="high"
              className="aspect-[4/3] w-full rounded-[2rem] bg-white object-cover shadow-[0_40px_80px_-30px_rgb(23_11_54/0.45)]"
            />
          </div>
        )}
        {aside && !media && (
          <div data-reveal="" style={{ ["--reveal-delay" as string]: "160ms" }}>
            {aside}
          </div>
        )}
      </Container>
    </section>
  );
}
