import { useState, type FormEvent } from "react";
import LandingLayout from "../_shared/LandingLayout";
import BaseDirectories from "../../baseDir/baseDirectories";
import FAQ from "./FAQ";
import { Container } from "../site/ui";

const EMAIL = "info@loadstonefinancials.com";

const topics = ["Loans", "Savings & investment", "Insurance", "My account", "Something else"];

export default function ContactUs() {
  const [topic, setTopic] = useState(topics[0]);

  // No contact API exists yet, so the form opens the visitor's email app with
  // everything filled in, addressed to the support inbox.
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `${topic}: message from ${name}`;
    const body = `${message}\n\n— ${name}\n${email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const field =
    "mt-2 w-full rounded-2xl border border-brand-line bg-white px-4 py-3 text-brand-ink placeholder:text-brand-body transition-colors focus:border-brand-purple focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-purple/30";

  return (
    <LandingLayout>
      <title>Contact us · Loadstone</title>
      <meta name="description" content="Questions about loans, savings, investments or insurance? Talk to the Loadstone team, available 24/7." />

      <section className="relative isolate overflow-hidden bg-brand-surface pt-32 pb-24 sm:pt-40">
        <div className="dot-grid absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_at_20%_20%,black,transparent_70%)]" aria-hidden="true" />
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <h1 className="font-display text-[2.5rem] font-bold leading-[1.05] tracking-[-0.03em] text-brand-ink sm:text-[3.25rem] lg:text-[3.75rem]" data-reveal="">
              Talk to a person, <span className="text-brand-purple">any time</span>.
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-brand-body" data-reveal="">
              Questions about loans, savings, investments or insurance? Our support
              team is available 24/7 and happy to help.
            </p>

            <div className="mt-10 overflow-hidden rounded-[2rem] bg-brand-night text-white" data-reveal="">
              <img
                src={`${BaseDirectories.CONTACT_US_DIR}/businesswoman.webp`}
                alt="Smiling woman on a phone call"
                className="h-56 w-full object-cover object-top"
              />
              <div className="p-7">
                <p className="text-sm text-white/60">Email us</p>
                <a href={`mailto:${EMAIL}`} className="mt-1 inline-block break-all font-display text-xl font-bold underline-offset-4 hover:underline">
                  {EMAIL}
                </a>
                <p className="mt-5 text-sm text-white/60">Visit us</p>
                <address className="mt-1 not-italic leading-relaxed text-white/85">
                  Temidayo, Ajadi Power Line, Ologun Eru Rd., Ibadan, Ido, Oyo State
                </address>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-white p-6 shadow-[0_40px_80px_-40px_rgb(23_11_54/0.35)] ring-1 ring-brand-line/70 sm:p-10" data-reveal="">
            <h2 className="font-display text-2xl font-bold text-brand-ink">Send us a message</h2>
            <p className="mt-2 text-brand-body">We’ll reply to the email address you give us.</p>

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              <fieldset>
                <legend className="text-sm font-semibold text-brand-ink">What’s it about?</legend>
                <div className="mt-3 flex flex-wrap gap-2">
                  {topics.map((t) => (
                    <label
                      key={t}
                      className={`inline-flex min-h-10 cursor-pointer items-center rounded-full px-4 text-sm font-medium ring-1 transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-brand-purple ${
                        topic === t ? "bg-brand-purple text-white ring-brand-purple" : "bg-white text-brand-ink ring-brand-line hover:ring-brand-purple"
                      }`}
                    >
                      <input type="radio" name="topic" value={t} checked={topic === t} onChange={() => setTopic(t)} className="sr-only" />
                      {t}
                    </label>
                  ))}
                </div>
              </fieldset>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="text-sm font-semibold text-brand-ink">
                    Full name <span aria-hidden="true" className="text-brand-orange">*</span>
                  </label>
                  <input id="contact-name" name="name" autoComplete="name" required className={field} />
                </div>
                <div>
                  <label htmlFor="contact-email" className="text-sm font-semibold text-brand-ink">
                    Email address <span aria-hidden="true" className="text-brand-orange">*</span>
                  </label>
                  <input id="contact-email" name="email" type="email" autoComplete="email" required className={field} />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="text-sm font-semibold text-brand-ink">
                  Message <span aria-hidden="true" className="text-brand-orange">*</span>
                </label>
                <textarea id="contact-message" name="message" required rows={6} className={`${field} resize-y`} placeholder="Tell us a little about your business and your question." />
              </div>

              <button
                type="submit"
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-purple px-6 font-semibold text-white transition-colors hover:bg-brand-purple-dark sm:w-auto"
              >
                Send message
                <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <p className="text-sm text-brand-body">This opens your email app with your message ready to send.</p>
            </form>
          </div>
        </Container>
      </section>

      <FAQ />
    </LandingLayout>
  );
}
