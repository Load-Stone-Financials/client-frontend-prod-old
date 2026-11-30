import { useEffect, useMemo, useState } from "react";
import { observer } from "mobx-react-lite";
import { useNavigate, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/modal/Modal";
import RequestLoan from "@/components/ui/modal/loan/RequestLoan";
import StatCard from "../StatCard";
import LoanTable from "./LoanTable";
import OnboardingBanner from "../onboarding/OnboardingBanner";
import { lendingStore } from "@/mobx_stores/RootStore";
import { formatCurrency } from "@/lib/utils";
import { FormAlert } from "../onboarding/fields";
import RepaymentPanel from "./repayment/RepaymentPanel";
import RepayLoan from "./repayment/RepayLoan";
import { REPAYING_STATUSES } from "@/types/lending";

function LoanMainComponent() {
  const navigate = useNavigate();
  const [params, setParams] = useSearchParams();
  const { loans, loansLoading, loansError, onboarding, openLoan } = lendingStore;
  const [requestOpen, setRequestOpen] = useState(false);
  const [gateOpen, setGateOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [repayId, setRepayId] = useState<string | null>(null);
  // Bumped when the repay dialog closes so the next-payment card reloads.
  const [panelVersion, setPanelVersion] = useState(0);
  const repaying = loans.find((l) => REPAYING_STATUSES.includes(l.status));

  useEffect(() => {
    lendingStore.fetchLoans();
    lendingStore.fetchOnboarding();
  }, []);

  const stats = useMemo(() => {
    const active = loans.filter((l) => ["disbursed", "overdue", "unpaid", "defaulted"].includes(l.status));
    const review = loans.filter((l) => ["new", "pending_disburse"].includes(l.status));
    const repaid = loans.filter((l) => ["paid", "closed"].includes(l.status));
    return {
      outstanding: active.reduce((s, l) => s + Math.max(0, (l.totalRepayment ?? l.amount) - (l.totalPaidBack ?? 0)), 0),
      review: review.reduce((s, l) => s + l.amount, 0),
      // Everything paid back, including installments on the loan still running.
      repaid:
        repaid.reduce((s, l) => s + (l.totalPaidBack || l.totalRepayment || l.amount), 0) +
        active.reduce((s, l) => s + (l.totalPaidBack ?? 0), 0),
    };
  }, [loans]);

  const requestLoan = () => {
    if (!lendingStore.onboardingComplete) return setGateOpen(true);
    setSubmitted(false);
    setRequestOpen(true);
  };

  // Deep link from onboarding: /dashboard/loans?request=1
  useEffect(() => {
    if (params.get("request") === "1" && onboarding) {
      setParams({}, { replace: true });
      if (!openLoan) requestLoan();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params, onboarding, openLoan]);

  return (
    <div className="bg-white shadow-2xl">
      <motion.div initial={{ x: 20 }} transition={{ duration: 0.1 }} animate={{ x: 0 }}>
        <div className="flex items-center justify-between px-4 py-4 sm:px-6">
          <h1 className="min-w-20 text-sm font-bold text-brand-purple sm:min-w-28 sm:text-base">Loans</h1>
          <Button
            content="Request a loan"
            classes="primary-btn btn-sm sm:btn-md text-xs sm:text-sm"
            onClick={requestLoan}
            disabled={Boolean(openLoan)}
            title={openLoan ? "You can request a new loan once your current one is repaid" : undefined}
          />
        </div>

        <div className="px-4 sm:px-6">
          <OnboardingBanner />
          {openLoan && (
            <p className="mb-2 text-start text-sm text-gray-600">
              You have a loan in progress. You can request another once it is repaid.
            </p>
          )}
          {submitted && (
            <div className="mb-2">
              <FormAlert tone="success">Request received. We'll review it and email you, usually within one business day.</FormAlert>
            </div>
          )}
        </div>

        {repaying && (
          <div className="px-4 pt-2 sm:px-6">
            <RepaymentPanel key={`${repaying.id}-${panelVersion}`} loan={repaying} onRepay={() => setRepayId(repaying.id)} />
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 px-4 py-4 sm:gap-6 sm:px-6 md:grid-cols-3">
          <StatCard title="Outstanding" value={formatCurrency(stats.outstanding)} titleSize="lg" variant="one" />
          <StatCard title="Under review" value={formatCurrency(stats.review)} titleSize="lg" variant="two" />
          <StatCard title="Repaid" value={formatCurrency(stats.repaid)} titleSize="lg" variant="three" />
        </div>

        <div className="px-4 sm:px-6">
          <label htmlFor="loan-search" className="sr-only">
            Search loans
          </label>
          <input
            id="loan-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by purpose, amount or status"
            className="h-11 w-full rounded-md border border-gray-200 bg-white px-3 text-sm text-gray-900 focus:border-brand-purple focus:outline-none"
          />
        </div>

        <LoanTable
          loans={loans}
          loading={loansLoading}
          error={loansError}
          search={search}
          canRequest={!openLoan}
          onRequest={requestLoan}
          onRetry={lendingStore.fetchLoans}
          onRepay={(loan) => setRepayId(loan.id)}
        />

        <Modal
          isOpen={Boolean(repayId)}
          onClose={() => {
            setRepayId(null);
            setPanelVersion((v) => v + 1);
          }}
          title=""
          ariaLabel="Make a repayment"
          maxWidth="lg"
          useBackgroundImage={false}
        >
          {repayId && <RepayLoan key={repayId} loanId={repayId} />}
        </Modal>

        <Modal isOpen={requestOpen} onClose={() => setRequestOpen(false)} title="" ariaLabel="Request a loan" maxWidth="lg" useBackgroundImage={false}>
          <RequestLoan
            onClose={() => setRequestOpen(false)}
            onSubmitted={() => {
              setRequestOpen(false);
              setSubmitted(true);
            }}
          />
        </Modal>

        <Modal isOpen={gateOpen} onClose={() => setGateOpen(false)} title="" ariaLabel="Complete your profile" maxWidth="md" useBackgroundImage={false}>
          <div className="space-y-4 text-start">
            <h2 className="text-xl font-bold text-gray-900">Complete your profile first</h2>
            <p className="text-sm text-gray-600">Before you can request a loan we need a few details:</p>
            <ul className="space-y-2">
              {onboarding?.steps.map((s) => (
                <li key={s.key} className="flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className={s.completed ? "text-green-600" : "text-gray-400"}>
                    {s.completed ? "✓" : "○"}
                  </span>
                  <span className={s.completed ? "text-gray-500 line-through" : "text-gray-900"}>{s.title}</span>
                  <span className="sr-only">{s.completed ? "(done)" : "(to do)"}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-end gap-3">
              <Button content="Not now" classes="secondary-btn btn-md" onClick={() => setGateOpen(false)} />
              <Button content="Continue" classes="primary-btn btn-md" onClick={() => navigate("/dashboard/onboarding")} />
            </div>
          </div>
        </Modal>
      </motion.div>
    </div>
  );
}

const LoanMain = observer(LoanMainComponent);
export default LoanMain;
