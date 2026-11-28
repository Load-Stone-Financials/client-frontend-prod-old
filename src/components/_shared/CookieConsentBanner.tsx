import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cookie } from "lucide-react";
import { Switch } from "../ui/switch";
import Button from "../ui/Button";

const CONSENT_STORAGE_KEY = "cookie-consent";

interface CookiePreferences {
  analytics: boolean;
  marketing: boolean;
}

function loadStoredPreferences(): CookiePreferences | null {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as CookiePreferences;
  } catch {
    return null;
  }
}

export default function CookieConsentBanner() {
  const [visible, setVisible] = useState(false);
  const [showPreferences, setShowPreferences] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    analytics: true,
    marketing: true,
  });

  useEffect(() => {
    if (!loadStoredPreferences()) setVisible(true);
  }, []);

  function persist(prefs: CookiePreferences) {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(prefs));
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <section
      aria-label="Cookie consent"
      className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-8 sm:bottom-6"
    >
      <div className="mx-auto max-h-[70vh] max-w-[1100px] overflow-y-auto rounded-2xl border border-gray-100 bg-white p-4 shadow-[0_8px_40px_rgba(96,47,204,0.18)] sm:p-6">
        <div className="flex items-start gap-3">
          <div className="hidden shrink-0 rounded-full bg-brand-surface p-2.5 sm:flex">
            <Cookie className="h-5 w-5 text-brand-purple" />
          </div>
          <div className="min-w-0 flex-1 text-start">
            {/* Phones get a one-line summary; the full notice is one tap away. */}
            <p className="text-sm text-gray-700 sm:hidden">
              We use cookies and process personal data as described in our{" "}
              <Link to="/privacy-policy" className="font-medium text-brand-purple underline">
                Privacy Policy
              </Link>{" "}
              and{" "}
              <Link to="/cookie-policy" className="font-medium text-brand-purple underline">
                Cookie Policy
              </Link>
              .{" "}
              <button
                type="button"
                className="font-medium text-brand-purple underline underline-offset-2"
                aria-expanded={showDetails}
                aria-controls="cookie-notice-details"
                onClick={() => setShowDetails((v) => !v)}
              >
                {showDetails ? "Hide details" : "Details"}
              </button>
            </p>
            <div
              id="cookie-notice-details"
              className={showDetails ? "mt-2 sm:mt-0" : "hidden sm:block"}
            >
            <p className="text-sm text-gray-700">
              We take your privacy seriously and only process your personal information to make
              your experience better while you use this website. In accordance with NDPR/GDPR, and
              any applicable regulations, continuing to use this platform indicates your consent to
              the processing of your personal data by Loadstone Financials, its subsidiaries and partners as
              detailed in our{" "}
              <Link to="/privacy-policy" className="font-medium text-brand-purple underline hover:text-brand-purple-dark">
                Privacy Policy
              </Link>
            </p>
            <p className="mt-2 text-sm text-gray-700">
              Our site also uses cookies to enhance your experience while you are here. You can
              modify your preference using the option below. For more detailed information about
              the cookies we use, see our{" "}
              <Link to="/cookie-policy" className="font-medium text-brand-purple underline hover:text-brand-purple-dark">
                Cookie Policy
              </Link>
            </p>
            </div>
          </div>
        </div>

        {showPreferences && (
          <div className="mt-4 space-y-3 rounded-xl bg-brand-surface p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">Necessary</p>
                <p className="text-xs text-gray-500">Required for the site to function. Always active.</p>
              </div>
              <Switch checked disabled />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">Analytics</p>
                <p className="text-xs text-gray-500">Helps us understand how visitors use the site.</p>
              </div>
              <Switch
                checked={preferences.analytics}
                onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, analytics: checked }))}
              />
            </div>
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-gray-800">Marketing</p>
                <p className="text-xs text-gray-500">Used to deliver relevant offers and content.</p>
              </div>
              <Switch
                checked={preferences.marketing}
                onCheckedChange={(checked) => setPreferences((prev) => ({ ...prev, marketing: checked }))}
              />
            </div>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap sm:items-center sm:justify-end sm:gap-3">
          <Button
            classes="btn-sm !py-2 !px-3 sm:!px-5 text-gray-600 hover:text-gray-900"
            content="Reject Non-Essential"
            onClick={() => persist({ analytics: false, marketing: false })}
          />
          {showPreferences ? (
            <Button
              classes="btn-sm !py-2 !px-5 rounded-full border border-brand-purple text-brand-purple"
              content="Save Preferences"
              onClick={() => persist(preferences)}
            />
          ) : (
            <Button
              classes="btn-sm !py-2 !px-3 sm:!px-5 rounded-full border border-brand-purple text-brand-purple"
              content="Manage Preferences"
              onClick={() => setShowPreferences(true)}
            />
          )}
          <Button
            classes="primary-btn btn-sm !py-2 !px-6 rounded-full col-span-2 order-first sm:order-none"
            content="Accept All"
            onClick={() => persist({ analytics: true, marketing: true })}
          />
        </div>
      </div>
    </section>
  );
}
