import type { ReactNode } from "react";
import { Check, Container } from "./ui";

/** Alternating image and copy block used for products and pillars. */
export default function FeatureSplit({
  id,
  title,
  body,
  points = [],
  action,
  media,
  reverse = false,
  tone = "white",
}: {
  id?: string;
  title: ReactNode;
  body: ReactNode;
  points?: string[];
  action?: ReactNode;
  media: { src: string; alt: string };
  reverse?: boolean;
  tone?: "white" | "surface";
}) {
  return (
    <section id={id} className={`${tone === "surface" ? "bg-brand-surface" : "bg-white"} py-20 sm:py-28`} aria-labelledby={id ? `${id}-title` : undefined}>
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div className={reverse ? "lg:order-2" : ""} data-reveal="">
          <div className="relative">
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              decoding="async"
              className="aspect-[5/4] w-full rounded-[2rem] bg-brand-surface object-cover"
            />
            <span
              className={`absolute -bottom-4 ${reverse ? "-left-4" : "-right-4"} -z-10 h-2/3 w-2/3 rounded-[2rem] bg-brand-yellow/70`}
              aria-hidden="true"
            />
          </div>
        </div>
        <div className={reverse ? "lg:order-1" : ""}>
          <h2 id={id ? `${id}-title` : undefined} className="font-display text-[2rem] font-bold leading-[1.1] text-brand-ink sm:text-[2.5rem]" data-reveal="">
            {title}
          </h2>
          <div className="mt-5 max-w-xl text-lg leading-relaxed text-brand-body" data-reveal="" style={{ ["--reveal-delay" as string]: "80ms" }}>
            {body}
          </div>
          {points.length > 0 && (
            <ul className="mt-7 space-y-3">
              {points.map((p, i) => (
                <li key={p} className="flex items-start gap-3 text-brand-ink" data-reveal="" style={{ ["--reveal-delay" as string]: `${140 + i * 70}ms` }}>
                  <Check className="mt-0.5 h-5 w-5 shrink-0 text-brand-purple" />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          )}
          {action && (
            <div className="mt-9" data-reveal="" style={{ ["--reveal-delay" as string]: "260ms" }}>
              {action}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
