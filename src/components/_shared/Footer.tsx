import { Link } from "react-router-dom";
import { Container } from "../site/ui";
import { Logo } from "./Navbar";
import Aurora from "../site/Aurora";

const columns = [
  {
    title: "Products",
    links: [
      { label: "Working capital", to: "/finance#working-capital" },
      { label: "LPO financing", to: "/finance#lpo" },
      { label: "Invoice discounting", to: "/finance#invoice" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", to: "/about-us" },
      { label: "For businesses", to: "/business" },
      { label: "News", to: "/blog" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Contact us", to: "/contact-us" },
      { label: "FAQ", to: "/faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms and conditions", to: "/T&C" },
      { label: "Privacy policy", to: "/privacy-policy" },
      { label: "Cookie policy", to: "/cookie-policy" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative isolate overflow-hidden bg-brand-night text-white">
      <Aurora tone="dark" className="opacity-40" />
      <Container className="pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div className="max-w-sm">
            <Link to="/" aria-label="Loadstone home" className="inline-block">
              <Logo tone="light" />
            </Link>
            <p className="mt-5 leading-relaxed text-white/70">
              Supply-chain finance for Nigeria’s FMCG trade. We fund the stock,
              the orders and the invoices that keep shelves full.
            </p>
            <address className="mt-8 space-y-3 not-italic text-sm text-white/70">
              <p>Temidayo, Ajadi Power Line, Ologun Eru Rd., Ibadan, Ido, Oyo State</p>
              <p>
                <a href="mailto:info@loadstonefinancials.com" className="font-medium text-white underline-offset-4 hover:underline">
                  info@loadstonefinancials.com
                </a>
              </p>
            </address>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-display text-sm font-semibold text-brand-yellow">{col.title}</h2>
                <ul className="mt-4 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="inline-flex min-h-10 items-center text-[15px] text-white/75 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div aria-hidden="true" className="pointer-events-none mt-16 select-none" data-reveal="">
          <svg viewBox="0 0 1000 190" className="block w-full" role="presentation">
            <text
              x="0"
              y="160"
              textLength="1000"
              lengthAdjust="spacingAndGlyphs"
              className="wordmark-svg font-display"
              fontSize="200"
              fontWeight="900"
            >
              Loadstone
            </text>
          </svg>
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Loadstone Financials. All rights reserved.</p>
          <p className="max-w-md">
            Personal data is kept confidential and protected in line with the
            Nigeria Data Protection Regulation (NDPR).
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="glass-dark inline-flex min-h-10 items-center gap-2 self-start rounded-full px-4 text-white transition-colors hover:bg-white/15 sm:self-auto"
          >
            Back to top
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 16V4m-5 5 5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </Container>
    </footer>
  );
}
