import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Modal from "@/components/ui/modal/Modal";
import { lendingStore } from "@/mobx_stores/RootStore";
import type { ConsentStatus } from "@/types/lending";
import { FormAlert } from "@/components/dashboard/onboarding/fields";

/**
 * Blocks the dashboard until the borrower has accepted the current Terms and
 * Privacy Policy: on first use if sign-up didn't record it, and again whenever
 * either document's version changes.
 */
export default function ConsentGate() {
  const [status, setStatus] = useState<ConsentStatus | null>(null);
  const [checked, setChecked] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let stale = false;
    // Users who haven't finished sign-up get a 403 here; nothing to show then.
    lendingStore.consentStatus().then((res) => {
      if (!stale && res.ok) setStatus(res.data);
    });
    return () => {
      stale = true;
    };
  }, []);

  if (!status?.required) return null;
  const updated = Boolean(status.accepted.terms || status.accepted.privacy);

  const accept = async () => {
    if (!checked) return setError("Tick the box to accept and continue");
    setBusy(true);
    setError("");
    const res = await lendingStore.recordConsent(status.current);
    setBusy(false);
    if (!res.ok) return setError(res.message);
    setStatus(res.data);
  };

  return (
    <Modal isOpen onClose={() => undefined} dismissible={false} title="" ariaLabel="Accept our Terms and Privacy Policy" maxWidth="md" useBackgroundImage={false}>
      <div className="space-y-4 text-start">
        <h2 className="text-xl font-bold text-gray-900">{updated ? "We've updated our terms" : "Before you continue"}</h2>
        <p className="text-sm text-gray-600">
          {updated
            ? "Please review the latest version of our Terms and Conditions and Privacy Policy to keep using Loadstone."
            : "Please review and accept our Terms and Conditions and Privacy Policy to use Loadstone."}
        </p>
        <ul className="space-y-1 text-sm">
          <li>
            <Link to="/T&C" target="_blank" rel="noopener" className="font-medium text-brand-purple underline">
              Terms and Conditions
            </Link>
          </li>
          <li>
            <Link to="/privacy-policy" target="_blank" rel="noopener" className="font-medium text-brand-purple underline">
              Privacy Policy
            </Link>
          </li>
        </ul>
        <label className="flex items-start gap-3 text-sm text-gray-800">
          <input
            type="checkbox"
            checked={checked}
            onChange={(e) => {
              setChecked(e.target.checked);
              setError("");
            }}
            className="mt-0.5 h-4 w-4 shrink-0 accent-brand-purple"
          />
          <span>I have read and accept the Terms and Conditions and the Privacy Policy.</span>
        </label>
        {error && <FormAlert>{error}</FormAlert>}
        <button
          type="button"
          onClick={accept}
          disabled={busy}
          className="inline-flex h-12 w-full items-center justify-center rounded-full bg-brand-purple font-semibold text-white hover:bg-brand-purple/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple disabled:opacity-60"
        >
          {busy ? "Saving…" : "Accept and continue"}
        </button>
      </div>
    </Modal>
  );
}
