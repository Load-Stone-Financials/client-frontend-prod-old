import { useEffect, useState } from "react";
import { lendingStore } from "@/mobx_stores/RootStore";
import { formatNaira } from "@/lib/format";
import type { VirtualAccount } from "@/types/lending";
import { FormAlert } from "@/components/dashboard/onboarding/fields";
import { CopyButton, PrimaryAction } from "./shared";

/**
 * The borrower's dedicated Paystack account. Any transfer into it is applied
 * to their loan automatically, so they can pay from any banking app.
 */
export default function TransferAccount({
  initial,
  amount,
}: {
  initial: VirtualAccount;
  amount: number;
}) {
  const [account, setAccount] = useState<VirtualAccount>(initial);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // While Paystack is creating the account, check back every few seconds.
  useEffect(() => {
    if (account.status !== "pending") return;
    let stopped = false;
    const timer = setInterval(async () => {
      const res = await lendingStore.virtualAccount();
      if (!stopped && res.ok && res.data.status !== "pending")
        setAccount(res.data);
    }, 5000);
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [account.status]);

  const request = async () => {
    setBusy(true);
    setError("");
    const res = await lendingStore.requestVirtualAccount();
    setBusy(false);
    if (res.ok) setAccount(res.data);
    else setError(res.message);
  };

  if (account.status === "active" && account.accountNumber) {
    return (
      <div className="space-y-4">
        <p className="text-sm text-gray-700">
          Send{" "}
          <strong className="tabular-nums text-gray-900">
            {formatNaira(amount)}
          </strong>{" "}
          from any bank app to:
        </p>
        <dl className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white">
          <Row label="Bank" value={account.bankName ?? "—"} />
          <Row
            label="Account number"
            value={
              <span className="font-mono text-lg font-semibold tracking-wider">
                {account.accountNumber}
              </span>
            }
            action={
              <CopyButton text={account.accountNumber} label="account number" />
            }
          />
          <Row label="Account name" value={account.accountName ?? "—"} />
        </dl>
        <ul className="space-y-1.5 text-sm text-gray-600">
          <li>This account is yours. Keep it for every repayment.</li>
          <li>
            Transfers usually reflect on your loan within a few minutes, and we
            email a receipt.
          </li>
          <li>
            Send any amount. It goes to your oldest unpaid installment first.
          </li>
        </ul>
      </div>
    );
  }

  if (account.status === "pending") {
    return (
      <div
        className="flex items-start gap-3 rounded-xl border border-gray-200 bg-white p-4"
        role="status"
      >
        <span
          className="mt-0.5 h-5 w-5 shrink-0 animate-spin rounded-full border-2 border-brand-purple/30 border-t-brand-purple"
          aria-hidden="true"
        />
        <div className="text-sm">
          <p className="font-semibold text-gray-900">
            Setting up your repayment account
          </p>
          <p className="mt-0.5 text-gray-600">
            This usually takes under a minute. You can keep this window open or
            come back later.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {account.status === "failed" && (
        <FormAlert>
          We couldn't create your repayment account
          {account.error ? `: ${account.error}` : "."} Check that the name on
          your BVN matches your profile, then try again.
        </FormAlert>
      )}
      {error && <FormAlert>{error}</FormAlert>}
      <p className="text-sm text-gray-600">
        Get a bank account number in your name that pays straight into your
        loan. You only need to set it up once.
      </p>
      <PrimaryAction onClick={request} busy={busy}>
        {account.status === "failed" ? "Try again" : "Get my repayment account"}
      </PrimaryAction>
    </div>
  );
}

function Row({
  label,
  value,
  action,
}: {
  label: string;
  value: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-3 px-4 py-3">
      <div className="min-w-0">
        <dt className="text-xs font-medium text-gray-500">{label}</dt>
        <dd className="mt-0.5 truncate text-gray-900">{value}</dd>
      </div>
      {action}
    </div>
  );
}
