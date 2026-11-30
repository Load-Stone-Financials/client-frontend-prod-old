import { mdiBank, mdiContentCopy, mdiWallet } from "@mdi/js";
import { useEffect, useMemo, useState } from "react";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";
import StatCard from "../StatCard";
import RecentTable from "./RecentTable";
import Services from "./Services";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/modal/Modal";
import WalletDetailsModal from "@/components/ui/modal/wallet/WalletDetailsModal";
import OnboardingBanner from "../onboarding/OnboardingBanner";
import { devValue, formatCurrency } from "@/lib/utils";
import { WALLET_ENABLED } from "@/lib/features";
import { lendingStore } from "@/mobx_stores/RootStore";
import { loanStage } from "@/types/lending";

function MainComponent() {
  const [isWalletDetailsModalOpen, setIsWalletDetailsModalOpen] = useState(false);
  const { loans, account, openLoan } = lendingStore;

  useEffect(() => {
    lendingStore.fetchLoans();
    lendingStore.fetchAccount();
  }, []);

  const outstanding = useMemo(
    () =>
      loans
        .filter((l) => ["disbursed", "overdue", "unpaid", "defaulted"].includes(l.status))
        .reduce((s, l) => s + Math.max(0, (l.totalRepayment ?? l.amount) - (l.totalPaidBack ?? 0)), 0),
    [loans],
  );

  return (
    <>
      <OnboardingBanner />
      <div className="grid grid-cols-1 gap-6 py-4 md:grid-cols-3">
        {WALLET_ENABLED ? (
          <StatCard
            title="Wallet Balance"
            icon={mdiWallet}
            value={devValue("₦5,000,000.00", "—")}
            title2={devValue("Loadstone", undefined)}
            value2={devValue("01234567890", undefined)}
            icon2={mdiContentCopy}
            action={<Button content="Fund Wallet" classes="primary-btn btn-md" onClick={() => setIsWalletDetailsModalOpen(true)} />}
            variant="one"
          />
        ) : (
          <StatCard
            title="Payout account"
            icon={mdiBank}
            value={account ? account.accountNumber : "Not added"}
            title2={account?.bankName}
            value2={account?.accountName}
            action={
              <Link to="/dashboard/onboarding?step=bankAccount" className="text-sm underline">
                {account ? "Change" : "Add account"}
              </Link>
            }
            variant="one"
          />
        )}

        <StatCard
          title="Loan outstanding"
          value={formatCurrency(outstanding)}
          title2={openLoan ? "Current loan" : undefined}
          value2={openLoan ? loanStage(openLoan).label : undefined}
          action={<Link to="/dashboard/loans" className="text-sm underline">View loans</Link>}
          variant="two"
        />

        {WALLET_ENABLED ? (
          <StatCard
            title="Investment"
            value="₦0.00"
            action={<Link to="/dashboard/invest" className="text-sm underline">View all</Link>}
            variant="three"
          />
        ) : (
          <StatCard
            title="Need working capital?"
            value={openLoan ? "Loan in progress" : "Apply in minutes"}
            action={
              <Link to="/dashboard/loans?request=1" className="text-sm underline">
                {openLoan ? "Track it" : "Request a loan"}
              </Link>
            }
            variant="three"
          />
        )}
      </div>
      {WALLET_ENABLED && (
        <>
          <div className="my-4 flex flex-col">
            <div className="flex items-center">
              <h4 className="min-w-24 text-xs font-extrabold uppercase text-brand-purple sm:min-w-28 sm:text-sm">our services</h4>
              <div className="ml-2 h-0.5 w-full bg-gray-300 sm:ml-4"></div>
            </div>
            <Services />
          </div>
          <RecentTable />
          <Modal
            isOpen={isWalletDetailsModalOpen}
            onClose={() => setIsWalletDetailsModalOpen(false)}
            title="Wallet Details"
            maxWidth="md"
            useBackgroundImage={false}
          >
            <WalletDetailsModal />
          </Modal>
        </>
      )}
    </>
  );
}

const Main = observer(MainComponent);
export default Main;
