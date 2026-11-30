import BaseDirectories from "@/baseDir/baseDirectories";
import { mdiAccount, mdiBell, mdiMenuDown } from "@mdi/js";
import Icon from "@mdi/react";
import { useEffect, useState } from "react";
import { auth, onAuthStateChangedListener } from "@/firebase/Firebase";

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
        <div className="flex gap-2 justify-end items-center">
          <Icon path={mdiBell} className="" size={.7} />
          <span className=" flex items-center  gap-2">
            <Icon path={mdiAccount} size={1} className="bg-yellow-300 rounded-full p-auto p-1" />
            {name && <h4 className="">{name}</h4>}
          </span>
          <Icon path={mdiMenuDown} size={1} className="" />
        </div>
      </div>
    </header>
  );
}
