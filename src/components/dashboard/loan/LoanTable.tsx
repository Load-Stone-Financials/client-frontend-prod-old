import { Tab, Tabs } from "@mui/material";
import { useMemo, useState } from "react";
import Skeleton from "react-loading-skeleton";
import EmptyState from "../EmptyState";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/modal/Modal";
import LoanDetailsModal from "@/components/ui/modal/loan/LoanDetailsModal";
import { DataTable } from "../table/DataTable";
import { loanColumns } from "@/features/loanColumns";
import type { LoanSummary } from "@/types/lending";
import { FormAlert } from "../onboarding/fields";

const TABS = [
  { label: "All", match: () => true },
  { label: "In progress", match: (l: LoanSummary) => ["new", "pending_disburse", "disbursed", "overdue", "unpaid", "defaulted"].includes(l.status) },
  { label: "Repaid", match: (l: LoanSummary) => ["paid", "closed"].includes(l.status) },
  { label: "Declined", match: (l: LoanSummary) => l.status === "rejected" },
];

type Props = {
  loans: LoanSummary[];
  loading: boolean;
  error: string;
  search: string;
  canRequest: boolean;
  onRequest: () => void;
  onRetry: () => void;
  onRepay: (loan: LoanSummary) => void;
};

export default function LoanTable({ loans, loading, error, search, canRequest, onRequest, onRetry, onRepay }: Props) {
  const [activeTab, setActiveTab] = useState(0);
  const [selected, setSelected] = useState<LoanSummary | null>(null);

  const rows = useMemo(() => {
    const q = search.trim().toLowerCase();
    return loans
      .filter(TABS[activeTab].match)
      .filter((l) => !q || [l.reason, l.loanType, l.loanTenor, String(l.amount), l.status].some((v) => v?.toLowerCase().includes(q)));
  }, [loans, activeTab, search]);

  return (
    <div className="px-4 sm:px-6">
      <div className="overflow-x-auto border-b border-gray-200">
        <Tabs
          value={activeTab}
          onChange={(_e, v) => setActiveTab(v)}
          variant="scrollable"
          scrollButtons="auto"
          aria-label="Filter loans"
          TabIndicatorProps={{ style: { backgroundColor: "#000000" } }}
          sx={{
            "& .MuiTab-root": {
              color: "#6B7280 !important",
              textTransform: "none",
              fontWeight: 700,
              minWidth: { xs: "80px", sm: "120px" },
              fontSize: { xs: "0.875rem", sm: "1rem" },
            },
            "& .Mui-selected": { color: "#000000 !important" },
            "& .MuiTabs-flexContainer": { borderBottom: "1px solid #E5E7EB" },
          }}
        >
          {TABS.map((t) => (
            <Tab key={t.label} label={t.label} />
          ))}
        </Tabs>
      </div>

      <div className="p-2 sm:p-4">
        {loading && !loans.length ? (
          <div aria-busy="true">
            <Skeleton height={44} count={4} className="mb-2" />
          </div>
        ) : error && !loans.length ? (
          <div className="space-y-3">
            <FormAlert>{error}</FormAlert>
            <Button content="Try again" classes="secondary-btn btn-md" onClick={onRetry} />
          </div>
        ) : rows.length ? (
          <DataTable data={rows} columns={loanColumns(setSelected)} pageSize={10} />
        ) : (
          <EmptyState
            title={loans.length ? "Nothing here" : "No loans yet"}
            message={
              loans.length
                ? search
                  ? "No loans match your search."
                  : "You don't have any loans in this group."
                : "When you request a loan it will show up here, with every step until it's repaid."
            }
            actionButton={canRequest ? <Button content="Request a loan" classes="primary-btn btn-md" onClick={onRequest} /> : undefined}
          />
        )}
      </div>

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title=""
        ariaLabel="Loan details"
        maxWidth="xl"
        useBackgroundImage={false}
        className="bg-brand-surface"
      >
        <LoanDetailsModal
          key={selected?.id ?? "none"}
          loan={selected}
          onRepay={(loan) => {
            setSelected(null);
            onRepay(loan);
          }}
        />
      </Modal>
    </div>
  );
}
