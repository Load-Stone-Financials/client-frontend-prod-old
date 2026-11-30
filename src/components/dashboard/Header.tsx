import BaseDirectories from "@/baseDir/baseDirectories";
import { mdiAccount, mdiCog, mdiLogout, mdiMenuDown } from "@mdi/js";
import Icon from "@mdi/react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth, onAuthStateChangedListener } from "@/firebase/Firebase";
import { signOutUser } from "@/lib/signOut";

// Names from the BVN record often arrive in capitals ("ADA OBI").
const titleCase = (s: string) => s.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase());

function useDisplayName() {
  const [name, setName] = useState(auth.currentUser?.displayName ?? "");
  useEffect(() => onAuthStateChangedListener((u) => setName(u?.displayName ?? "")), []);
  return titleCase(name.trim());
}

export default function Header({
  isOpen,
  onClick,
}: {
  isOpen: boolean;
  onClick: () => void;
}) {
  const name = useDisplayName();
  const firstName = name.split(" ")[0];
  return (
    <header className="sticky top-0 z-50 h-16 sm:h-20 lg:h-24 flex justify-between items-center px-4 sm:px-6 lg:px-10 py-4">
      {/* Mobile hamburger */}
      <div className="flex lg:hidden w-full items-center justify-between gap-4">{" "}
        {" "}
        <button
          onClick={onClick}
          className="lg:hidden relative w-6 h-6"
          aria-label="Toggle sidebar"
          aria-expanded={isOpen}
        >
          <span
            className={`absolute h-0.5 w-6 bg-gray-700 transition ${
              isOpen ? "rotate-45 top-3" : "top-1"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-gray-700 transition ${
              isOpen ? "opacity-0" : "top-3"
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-gray-700 transition ${
              isOpen ? "-rotate-45 top-3" : "top-5"
            }`}
          />
        </button>
        <div className="">
          {" "}
          <img loading="lazy" decoding="async"
            src={`${BaseDirectories.LOGOS_DIR}/brand.png`}
            alt="Loadstone logo"
            className="h-8"
          />
        </div>
      </div>

      {/* Desktop header */}
      <div className="hidden lg:flex justify-between items-center w-full font-semibold">
        <div className="text-left">
          <h2 className="text-xl font-extrabold! -mb-2">{firstName ? `Welcome, ${firstName}!` : "Welcome back!"}</h2>
          <p className="">let’s boost your business today</p>
        </div>
        <AccountMenu name={name} />
      </div>
    </header>
  );
}

/** Name in the header; opens Settings and Sign out. */
function AccountMenu({ name }: { name: string }) {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const email = auth.currentUser?.email ?? "";

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const signOut = async () => {
    setSigningOut(true);
    await signOutUser().catch(() => undefined);
    navigate("/login", { replace: true });
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 hover:bg-white/70"
      >
        <Icon path={mdiAccount} size={1} className="rounded-full bg-yellow-300 p-1" />
        <span>{name || "My account"}</span>
        <Icon path={mdiMenuDown} size={1} className={open ? "rotate-180 transition-transform" : "transition-transform"} />
      </button>
      {open && (
        <div role="menu" className="absolute right-0 z-50 mt-2 w-60 overflow-hidden rounded-xl border border-gray-100 bg-white text-start shadow-xl">
          {email && <p className="truncate border-b border-gray-100 px-4 py-3 text-xs font-medium text-gray-500">{email}</p>}
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              navigate("/dashboard/settings");
            }}
            className="flex w-full items-center gap-2 px-4 py-3 text-sm font-semibold text-gray-800 hover:bg-gray-50"
          >
            <Icon path={mdiCog} size={0.75} /> Settings
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={signOut}
            disabled={signingOut}
            className="flex w-full items-center gap-2 px-4 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-60"
          >
            <Icon path={mdiLogout} size={0.75} /> {signingOut ? "Signing out…" : "Sign out"}
          </button>
        </div>
      )}
    </div>
  );
}
