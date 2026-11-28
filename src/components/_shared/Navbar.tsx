import { Link, NavLink, useLocation, useSearchParams } from "react-router-dom";
import { lazy, Suspense, useEffect, useId, useRef, useState } from "react";
import BaseDirectories from "../../baseDir/baseDirectories";
import Modal from "../ui/modal/Modal";
import { SIGNUP_FLOW, type SignupStep } from "@/types/onboarding";

// Auth flows (and the Firebase pieces they need) load only when opened.
const Login = lazy(() => import("../../pages/auth/Login"));
const Signup = lazy(() => import("../../pages/auth/Signup"));

const ONBOARDING_STEP_PARAM = "step";

type MenuItem = { label: string; to: string; description: string; icon: keyof typeof icons };
type Menu = { label: string; items: MenuItem[] } | { label: string; to: string };

const icons = {
  restock: "M4 7h16M4 7l1.5 11h13L20 7M4 7l2-3h12l2 3M9 11v3m6-3v3",
  order: "M7 3h7l4 4v14H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm7 0v4h4M9 12h6M9 16h4",
  invoice: "M6 3h12v18l-3-2-3 2-3-2-3 2V3Zm3 6h6m-6 4h6",
  savings: "M12 3v3m0 12v3M5 12H3m18 0h-2M7 7l-1.5-1.5M17 7l1.5-1.5M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8Z",
  about: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 9a7 7 0 0 1 14 0",
  news: "M4 5h13v14H6a2 2 0 0 1-2-2V5Zm13 4h3v8a2 2 0 0 1-2 2M8 9h5m-5 4h5",
  contact: "M4 6h16v12H4zM4 7l8 6 8-6",
  faq: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2.5-11.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14m0 3h.01",
};

const menus: Menu[] = [
  {
    label: "Products",
    items: [
      { label: "Working capital", to: "/finance#working-capital", description: "Restock before the shelves run dry.", icon: "restock" },
      { label: "LPO financing", to: "/finance#lpo", description: "Fund the purchase order, deliver in full.", icon: "order" },
      { label: "Invoice discounting", to: "/finance#invoice", description: "Cash today for invoices due later.", icon: "invoice" },
      { label: "Savings & investment", to: "/Saving-Investment", description: "Save with flexibility, invest from ₦5,000.", icon: "savings" },
    ],
  },
  { label: "Business", to: "/business" },
  {
    label: "Company",
    items: [
      { label: "About us", to: "/about-us", description: "Who we are and why we fund the trade.", icon: "about" },
      { label: "News", to: "/blog", description: "Updates and stories from the market.", icon: "news" },
    ],
  },
  {
    label: "Support",
    items: [
      { label: "Contact us", to: "/contact-us", description: "Talk to a person, any time.", icon: "contact" },
      { label: "FAQ", to: "/faq", description: "Quick answers about loans and savings.", icon: "faq" },
    ],
  },
];

function Glyph({ d, className = "h-5 w-5" }: { d: string; className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

function ModalFallback() {
  return (
    <div className="flex min-h-48 items-center justify-center" role="status">
      <span className="h-8 w-8 animate-spin rounded-full border-4 border-brand-purple border-t-transparent" aria-hidden="true" />
      <span className="sr-only">Loading</span>
    </div>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src={`${BaseDirectories.LOGOS_DIR}/${tone === "dark" ? "mark.png" : "mark-light.png"}`}
        alt=""
        className="h-9 w-auto"
        width={19}
        height={36}
      />
      <span className={`font-display text-xl font-bold tracking-tight ${tone === "dark" ? "text-brand-ink" : "text-white"}`}>
        Loadstone
      </span>
    </span>
  );
}

function DesktopMenu({ menu, open, onOpen, onClose }: { menu: Extract<Menu, { items: MenuItem[] }>; open: boolean; onOpen: () => void; onClose: () => void }) {
  const panelId = useId();
  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => (open ? onClose() : onOpen())}
        className="inline-flex min-h-11 items-center gap-1 rounded-full px-4 text-[15px] font-medium text-brand-ink transition-colors hover:text-brand-purple"
      >
        {menu.label}
        <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <div
        id={panelId}
        hidden={!open}
        className="absolute left-1/2 top-full w-[380px] -translate-x-1/2 pt-3"
      >
        <ul className="rounded-3xl bg-white p-2 shadow-[0_24px_60px_-20px_rgb(23_11_54/0.35)] ring-1 ring-brand-line/70">
          {menu.items.map((item) => (
            <li key={item.label}>
              <Link
                to={item.to}
                onClick={onClose}
                className="group flex gap-4 rounded-2xl p-3 transition-colors hover:bg-brand-surface"
              >
                <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-purple-tint text-brand-purple transition-colors group-hover:bg-brand-purple group-hover:text-white">
                  <Glyph d={icons[item.icon]} />
                </span>
                <span>
                  <span className="block font-semibold text-brand-ink">{item.label}</span>
                  <span className="block text-sm text-brand-body">{item.description}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isSignupModalOpen, setIsSignupModalOpen] = useState(false);
  const [initialSignupStep, setInitialSignupStep] = useState<SignupStep | undefined>(undefined);
  const navRef = useRef<HTMLElement>(null);

  const openSignup = () => {
    setInitialSignupStep(undefined);
    setIsLoginModalOpen(false);
    setIsSignupModalOpen(true);
    setMobileOpen(false);
  };
  const openLogin = () => {
    setIsSignupModalOpen(false);
    setIsLoginModalOpen(true);
    setMobileOpen(false);
  };
  const handleCloseSignup = () => {
    setIsSignupModalOpen(false);
    setInitialSignupStep(undefined);
  };

  // Any public link with ?step=<signup step> opens the signup flow at that step.
  useEffect(() => {
    const step = searchParams.get(ONBOARDING_STEP_PARAM) as SignupStep | null;
    if (!step || !SIGNUP_FLOW.includes(step)) return;
    const id = window.setTimeout(() => {
      setIsSignupModalOpen(true);
      setInitialSignupStep(step);
      setSearchParams({}, { replace: true });
    }, 0);
    return () => window.clearTimeout(id);
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation and on Escape.
  useEffect(() => {
    const id = window.setTimeout(() => {
      setOpenMenu(null);
      setMobileOpen(false);
    }, 0);
    return () => window.clearTimeout(id);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header ref={navRef} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <a
        href="#main"
        className="sr-only rounded-full bg-brand-purple px-4 py-2 font-semibold text-white focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60]"
      >
        Skip to content
      </a>
      <nav
        aria-label="Main"
        className={`mx-auto flex h-16 max-w-[1200px] items-center justify-between rounded-full pl-5 pr-2.5 transition-[background-color,box-shadow] duration-500 ${
          isScrolled || mobileOpen
            ? "bg-white/95 shadow-[0_12px_40px_-16px_rgb(23_11_54/0.35)] ring-1 ring-brand-line/60 backdrop-blur"
            : "bg-white/80 ring-1 ring-white/60 backdrop-blur"
        }`}
      >
        <Link to="/" aria-label="Loadstone home" className="shrink-0">
          <Logo />
        </Link>

        <div className="hidden items-center lg:flex">
          {menus.map((menu) =>
            "items" in menu ? (
              <DesktopMenu
                key={menu.label}
                menu={menu}
                open={openMenu === menu.label}
                onOpen={() => setOpenMenu(menu.label)}
                onClose={() => setOpenMenu((m) => (m === menu.label ? null : m))}
              />
            ) : (
              <NavLink
                key={menu.label}
                to={menu.to}
                className={({ isActive }) =>
                  `inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-medium transition-colors ${
                    isActive ? "text-brand-purple" : "text-brand-ink hover:text-brand-purple"
                  }`
                }
              >
                {menu.label}
              </NavLink>
            )
          )}
        </div>

        <div className="hidden items-center gap-1 lg:flex">
          <button
            type="button"
            onClick={openLogin}
            className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] font-semibold text-brand-ink transition-colors hover:text-brand-purple"
          >
            Log in
          </button>
          <button
            type="button"
            onClick={openSignup}
            className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-brand-purple px-5 text-[15px] font-semibold text-white transition-colors hover:bg-brand-purple-dark"
          >
            Get started
            <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 10h12m-5-5 5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full text-brand-ink transition-colors hover:bg-brand-surface lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          <span className="relative block h-3.5 w-5" aria-hidden="true">
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${mobileOpen ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-5 rounded bg-current transition-opacity duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-5 rounded bg-current transition-all duration-300 ${mobileOpen ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!mobileOpen}
        className="fixed inset-x-3 bottom-3 top-[5.25rem] overflow-y-auto rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-brand-line/60 lg:hidden"
      >
        <ul className="divide-y divide-brand-line/60">
          {menus.map((menu) =>
            "items" in menu ? (
              <li key={menu.label} className="py-1">
                <button
                  type="button"
                  aria-expanded={mobileSection === menu.label}
                  onClick={() => setMobileSection((s) => (s === menu.label ? null : menu.label))}
                  className="flex min-h-12 w-full items-center justify-between rounded-2xl px-3 text-start text-lg font-semibold text-brand-ink"
                >
                  {menu.label}
                  <svg aria-hidden="true" viewBox="0 0 20 20" className={`h-5 w-5 transition-transform ${mobileSection === menu.label ? "rotate-180" : ""}`} fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m5 8 5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                <ul hidden={mobileSection !== menu.label} className="pb-2">
                  {menu.items.map((item) => (
                    <li key={item.label}>
                      <Link to={item.to} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 hover:bg-brand-surface">
                        <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-brand-purple-tint text-brand-purple">
                          <Glyph d={icons[item.icon]} className="h-[18px] w-[18px]" />
                        </span>
                        <span>
                          <span className="block font-medium text-brand-ink">{item.label}</span>
                          <span className="block text-sm text-brand-body">{item.description}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={menu.label} className="py-1">
                <NavLink to={menu.to} className="flex min-h-12 items-center rounded-2xl px-3 text-lg font-semibold text-brand-ink">
                  {menu.label}
                </NavLink>
              </li>
            )
          )}
        </ul>
        <div className="mt-4 grid gap-2">
          <button type="button" onClick={openSignup} className="min-h-12 rounded-full bg-brand-purple font-semibold text-white">
            Get started
          </button>
          <button type="button" onClick={openLogin} className="min-h-12 rounded-full font-semibold text-brand-ink ring-1 ring-brand-line">
            Log in
          </button>
        </div>
      </div>

      <Modal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} title="" maxWidth="lg" ariaLabel="Log in">
        <Suspense fallback={<ModalFallback />}>
          <Login onSwitchToSignup={openSignup} onClose={() => setIsLoginModalOpen(false)} />
        </Suspense>
      </Modal>

      <Modal isOpen={isSignupModalOpen} onClose={handleCloseSignup} title="" maxWidth="lg" ariaLabel="Create an account">
        <Suspense fallback={<ModalFallback />}>
          <Signup onSwitchToLogin={openLogin} onClose={handleCloseSignup} initialStep={initialSignupStep} />
        </Suspense>
      </Modal>
    </header>
  );
}
