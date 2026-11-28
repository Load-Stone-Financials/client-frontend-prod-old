import type { ReactNode } from "react";
import { SIGNUP_LINK } from "@/types/onboarding";
import { ButtonLink, Container } from "./ui";

/** Closing call to action: the brand purple owns the whole band. */
export default function CtaBand({
  title,
  body,
  primary = { label: "Get funded", to: SIGNUP_LINK },
  secondary = { label: "Talk to us", to: "/contact-us" },
}: {
  title: ReactNode;
  body: ReactNode;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}) {
  return (
    <section className="bg-white px-3 py-3 sm:px-5 sm:py-5" aria-label="Get started">
      <div className="relative isolate overflow-hidden rounded-[2.5rem] bg-brand-purple py-20 text-white sm:py-28">
        <span className="absolute -bottom-24 -left-16 -z-10 h-64 w-64 rounded-full bg-brand-orange/90" aria-hidden="true" />
        <span className="absolute -left-4 bottom-36 -z-10 h-20 w-20 rounded-full bg-brand-yellow" aria-hidden="true" />
        <svg className="absolute right-[6%] top-1/2 -z-10 hidden h-[120%] -translate-y-1/2 text-white/10 lg:block" viewBox="0 0 200 400" fill="currentColor" aria-hidden="true">
          <circle cx="60" cy="110" r="52" />
          <circle cx="140" cy="110" r="52" />
          <circle cx="60" cy="200" r="52" />
          <circle cx="140" cy="200" r="52" />
          <circle cx="60" cy="290" r="52" />
          <circle cx="140" cy="290" r="52" />
          <circle cx="100" cy="40" r="16" />
          <circle cx="100" cy="360" r="16" />
        </svg>
        <Container>
          <div className="max-w-2xl">
            <h2 className="font-display text-[2.2rem] font-bold leading-[1.05] sm:text-[3rem] lg:text-[3.5rem]" data-reveal="">
              {title}
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80" data-reveal="">
              {body}
            </p>
            <div className="mt-9 flex flex-wrap gap-3" data-reveal="">
              <ButtonLink to={primary.to} variant="light" arrow>
                {primary.label}
              </ButtonLink>
              <ButtonLink to={secondary.to} variant="ghost-light">
                {secondary.label}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>
    </section>
  );
}
