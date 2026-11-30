import { useEffect, useRef, useState } from "react";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { lendingStore } from "@/mobx_stores/RootStore";
import {
  dueLabel,
  formatAmountInput,
  formatNaira,
  onlyDigits,
} from "@/lib/format";
import type { RepaymentOption, RepaymentSummary } from "@/types/lending";
import { FormAlert, TextField } from "@/components/dashboard/onboarding/fields";
import { ChoiceCard, PrimaryAction } from "./shared";
import TransferAccount from "./TransferAccount";

const MIN_PAYMENT = 100;
type Method = "checkout" | "transfer";

/**
 * Repay flow: pick how much (amount due, the full balance, or any amount) and
 * how (Paystack checkout for card/bank/USSD, or a transfer to the borrower's
 * dedicated account). Mounted with key={loanId} so state starts fresh.
 */
export default function RepayLoan({ loanId }: { loanId: string }) {
  const [summary, setSummary] = useState<RepaymentSummary | null>(null);
  const [loadError, setLoadError] = useState("");
  const [option, setOption] = useState<RepaymentOption>("due");
  const [custom, setCustom] = useState("");
  const [method, setMethod] = useState<Method>("checkout");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const actionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let stale = false;
    lendingStore.repaymentSummary(loanId).then((res) => {
      if (stale) return;
      if (res.ok) setSummary(res.data);
      else setLoadError(res.message);
    });
    return () => {
      stale = true;
    };
  }, [loanId]);

  if (loadError) return <FormAlert>{loadError}</FormAlert>;
  if (!summary) return <Skeleton count={4} height={56} className="mb-2" />;
  if (!summary.repayable) {
    return (
      <FormAlert tone="success">
        This loan is fully repaid. Thank you.
      </FormAlert>
    );
  }

  const outstanding = summary.outstanding;
  const showPayoff = outstanding > summary.due.amount;
  const customValue = Number(onlyDigits(custom)) || 0;
  const minimum = Math.min(MIN_PAYMENT, outstanding);
  const customError =
    option === "custom" && custom
      ? customValue > outstanding
        ? `The most you owe is ${formatNaira(outstanding)}`
        : customValue < minimum
          ? `The minimum payment is ${formatNaira(minimum)}`
          : ""
      : "";
  const amount =
    option === "due"
      ? summary.due.amount
      : option === "payoff"
        ? outstanding
        : customValue;
  const canPay =
    amount > 0 &&
    !customError &&
    (option !== "custom" || customValue >= minimum);

  const pay = async () => {
    setBusy(true);
    setError("");
    const res = await lendingStore.startCheckout(
      loanId,
      option,
      option === "custom" ? customValue : undefined
    );
    if (res.ok && res.data.authorizationUrl) {
      window.location.assign(res.data.authorizationUrl);
      return; // keep the spinner while the browser leaves
    }
    setBusy(false);
    setError(
      res.ok
        ? "Could not open the payment page. Please try again."
        : res.message
    );
  };

  return (
    <div className="space-y-6 text-start">
      <div className="pr-10">
        <h2 className="text-xl font-bold text-gray-900">Make a repayment</h2>
        <p className="mt-1 text-sm text-gray-600">
          Outstanding balance{" "}
          <span className="font-semibold tabular-nums text-gray-900">
            {formatNaira(outstanding)}
          </span>
        </p>
      </div>

      <fieldset className="space-y-2.5">
        <legend className="mb-2 text-sm font-semibold text-gray-700">
          How much?
        </legend>
        <ChoiceCard
          name="amount"
          value="due"
          checked={option === "due"}
          onChange={() => setOption("due")}
          title={summary.due.overdue ? "Amount overdue" : "Next installment"}
          detail={
            <span
              className={
                summary.due.overdue ? "font-medium text-red-700" : undefined
              }
            >
              {dueLabel(summary.due.dueDate, summary.due.overdue)}
            </span>
          }
          aside={formatNaira(summary.due.amount)}
        />
        {showPayoff && (
          <ChoiceCard
            name="amount"
            value="payoff"
            checked={option === "payoff"}
            onChange={() => setOption("payoff")}
            title="Pay off the loan"
            detail="Clear everything you owe today"
            aside={formatNaira(outstanding)}
          />
        )}
        <ChoiceCard
          name="amount"
          value="custom"
          checked={option === "custom"}
          onChange={() => setOption("custom")}
          title="Another amount"
          detail="Pay what works for you. It goes to your oldest installment first."
        >
          <TextField
            label="Amount"
            prefix="₦"
            inputMode="numeric"
            value={formatAmountInput(custom)}
            onChange={(v) => setCustom(onlyDigits(v, 12))}
            error={customError}
            hint={`Between ${formatNaira(minimum)} and ${formatNaira(outstanding)}`}
          />
        </ChoiceCard>
      </fieldset>

      <fieldset className="space-y-2.5">
        <legend className="mb-2 text-sm font-semibold text-gray-700">
          How do you want to pay?
        </legend>
        <ChoiceCard
          name="method"
          value="checkout"
          checked={method === "checkout"}
          onChange={() => setMethod("checkout")}
          title="Card, bank or USSD"
          detail="Pay securely on Paystack. Your card is saved so you can turn on automatic repayments."
        />
        <ChoiceCard
          name="method"
          value="transfer"
          checked={method === "transfer"}
          onChange={() => {
            setMethod("transfer");
            // The account details render below the fold in the dialog.
            requestAnimationFrame(() =>
              actionRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "nearest",
              })
            );
          }}
          title="Bank transfer"
          detail="Transfer from any bank app to your own Loadstone repayment account."
        />
      </fieldset>

      {error && <FormAlert>{error}</FormAlert>}

      <div ref={actionRef} className="scroll-mb-6">
        {method === "checkout" ? (
          <div className="space-y-2">
            <PrimaryAction onClick={pay} busy={busy} disabled={!canPay}>
              {canPay ? `Pay ${formatNaira(amount)}` : "Enter an amount"}
            </PrimaryAction>
            <p className="text-center text-xs text-gray-500">
              You'll be taken to Paystack and brought back here when you're
              done.
            </p>
          </div>
        ) : (
          <TransferAccount
            initial={summary.virtualAccount}
            amount={canPay ? amount : summary.due.amount}
          />
        )}
      </div>
    </div>
  );
}
