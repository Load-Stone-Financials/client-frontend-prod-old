import { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import { useNavigate, useSearchParams } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import Button from "@/components/ui/Button";
import { lendingStore } from "@/mobx_stores/RootStore";
import type { OnboardingStepKey } from "@/types/lending";
import BusinessStep from "./BusinessStep";
import BankAccountStep from "./BankAccountStep";
import IdentityStep from "./IdentityStep";
import { FormAlert } from "./fields";

const EDITABLE: OnboardingStepKey[] = ["business", "bankAccount", "identity"];

function OnboardingMainComponent() {
  const navigate = useNavigate();
  const { onboarding, onboardingLoading } = lendingStore;
  // ?step=bankAccount (from "Change" links) opens that step directly.
  const [params] = useSearchParams();
  const requested = params.get("step") as OnboardingStepKey | null;
  // undefined = follow the server's next step; null = nothing open.
  const [chosen, setChosen] = useState<OnboardingStepKey | null | undefined>(
    requested && EDITABLE.includes(requested) ? requested : undefined,
  );
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    lendingStore.fetchOnboarding().then((r) => !r.ok && setLoadError(r.message));
  }, []);

  const autoStep = onboarding?.nextStep && EDITABLE.includes(onboarding.nextStep) ? onboarding.nextStep : null;
  const active = chosen === undefined ? autoStep : chosen;
  const setActive = (key: OnboardingStepKey | null) => setChosen(key);

  const goNext = () => {
    setChosen(undefined);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (loadError && !onboarding) {
    return (
      <div className="bg-white p-6 shadow-2xl">
        <FormAlert>{loadError}</FormAlert>
        <div className="mt-4">
          <Button content="Try again" classes="primary-btn btn-md" onClick={() => { setLoadError(""); lendingStore.fetchOnboarding(); }} />
        </div>
      </div>
    );
  }

  if (!onboarding) {
    return (
      <div className="bg-white p-6 shadow-2xl" aria-busy="true">
        <Skeleton height={28} width="40%" />
        <Skeleton height={16} width="60%" className="mt-2" />
        <Skeleton height={320} className="mt-6" />
      </div>
    );
  }

  const done = onboarding.steps.filter((s) => s.completed).length;
  const pct = Math.round((done / onboarding.steps.length) * 100);

  return (
    <div className="bg-white shadow-2xl">
      <div className="border-b border-gray-100 px-4 py-5 sm:px-6">
        <h2 className="text-start text-lg font-bold text-brand-purple sm:text-xl">Complete your profile</h2>
        <p className="mt-1 text-start text-sm text-gray-600">
          {onboarding.completed
            ? "You're all set. You can request a loan now."
            : "Finish these steps once and you can request a loan any time."}
        </p>
        <div className="mt-4 flex items-center gap-3">
          <div
            className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Profile completion"
          >
            <div className="h-full rounded-full bg-brand-purple transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
          <span className="text-sm font-semibold text-gray-700">
            {done}/{onboarding.steps.length}
          </span>
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-[260px_1fr]">
        <nav aria-label="Profile steps" className="border-b border-gray-100 p-4 md:border-b-0 md:border-r">
          <ol className="space-y-1">
            {onboarding.steps.map((s, i) => {
              const editable = EDITABLE.includes(s.key);
              const isActive = active === s.key;
              return (
                <li key={s.key}>
                  <button
                    type="button"
                    disabled={!editable}
                    onClick={() => editable && setActive(s.key)}
                    aria-current={isActive ? "step" : undefined}
                    className={`flex w-full items-start gap-3 rounded-md px-3 py-3 text-start transition-colors ${
                      isActive ? "bg-brand-purple-tint" : editable ? "hover:bg-gray-50" : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                        s.completed ? "bg-green-600 text-white" : isActive ? "bg-brand-purple text-white" : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {s.completed ? "✓" : i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className={`block text-sm font-semibold ${isActive ? "text-brand-purple" : "text-gray-900"}`}>{s.title}</span>
                      <span className="block truncate text-xs text-gray-500">
                        {s.completed ? s.detail || "Done" : s.detail || "To do"}
                        <span className="sr-only">{s.completed ? " (completed)" : " (not completed)"}</span>
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="p-4 pb-20 sm:p-6 sm:pb-6">
          {onboardingLoading && !active && <p className="text-sm text-gray-500">Updating…</p>}
          {active === "business" && <BusinessStep onDone={goNext} />}
          {active === "bankAccount" && <BankAccountStep onDone={goNext} />}
          {active === "identity" && <IdentityStep onDone={goNext} />}
          {!active && onboarding.completed && (
            <div className="flex flex-col items-start gap-4 text-start">
              <h3 className="text-xl font-bold text-gray-900">Profile complete</h3>
              <p className="text-sm text-gray-600">Your loan will be paid into your verified bank account once it is approved.</p>
              <Button content="Request a loan" classes="primary-btn btn-md" onClick={() => navigate("/dashboard/loans?request=1")} />
            </div>
          )}
          {!active && !onboarding.completed && onboarding.nextStep === "bvn" && (
            <FormAlert tone="info">Verify your BVN first. Sign out (top right) and sign back in to continue from the BVN step.</FormAlert>
          )}
        </div>
      </div>
    </div>
  );
}

const OnboardingMain = observer(OnboardingMainComponent);
export default OnboardingMain;
