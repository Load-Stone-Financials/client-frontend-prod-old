import { useEffect } from "react";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";
import { lendingStore } from "@/mobx_stores/RootStore";

/** Nudge shown on the dashboard until the borrower has finished onboarding. */
function OnboardingBannerComponent() {
  const { onboarding } = lendingStore;

  useEffect(() => {
    if (!lendingStore.onboarding) lendingStore.fetchOnboarding();
  }, []);

  if (!onboarding || onboarding.completed) return null;
  const done = onboarding.steps.filter((s) => s.completed).length;
  const next = onboarding.steps.find((s) => !s.completed);

  return (
    <div className="mb-4 flex flex-col gap-3 rounded-lg border border-brand-purple/20 bg-brand-purple-tint p-4 text-start sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="font-semibold text-brand-purple">
          Complete your profile to request a loan ({done}/{onboarding.steps.length})
        </p>
        {next && <p className="text-sm text-gray-700">Next: {next.title}</p>}
      </div>
      <Link to="/dashboard/onboarding" className="primary-btn btn-md inline-flex items-center justify-center whitespace-nowrap">
        Continue
      </Link>
    </div>
  );
}

const OnboardingBanner = observer(OnboardingBannerComponent);
export default OnboardingBanner;
