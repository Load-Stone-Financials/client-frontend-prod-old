import { useState } from "react";
import ProfileSection from "./ProfileSection";
import SecuritySection from "./SecuritySection";
import CloseAccountSection from "./CloseAccountSection";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "security", label: "Password" },
  { id: "close", label: "Close account" },
] as const;
type TabId = (typeof TABS)[number]["id"];

export default function SettingMain() {
  const [active, setActive] = useState<TabId>("profile");

  return (
    <div className="bg-white text-start shadow-2xl">
      <title>Settings - Loadstone Financial</title>
      <div className="border-b border-gray-100 px-4 pt-5 sm:px-6">
        <h1 className="text-lg font-bold text-brand-purple sm:text-xl">Settings</h1>
        <div role="tablist" aria-label="Settings" className="mt-4 flex gap-1 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              id={`settings-tab-${t.id}`}
              type="button"
              role="tab"
              aria-selected={active === t.id}
              aria-controls={`settings-panel-${t.id}`}
              onClick={() => setActive(t.id)}
              className={`whitespace-nowrap border-b-2 px-4 py-3 text-sm font-semibold transition-colors ${
                active === t.id ? "border-brand-purple text-brand-purple" : "border-transparent text-gray-600 hover:text-gray-900"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>
      <div id={`settings-panel-${active}`} role="tabpanel" aria-labelledby={`settings-tab-${active}`} className="p-4 sm:p-6">
        {active === "profile" && <ProfileSection />}
        {active === "security" && <SecuritySection />}
        {active === "close" && <CloseAccountSection />}
      </div>
    </div>
  );
}
