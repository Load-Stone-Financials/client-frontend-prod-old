import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { lendingStore } from "@/mobx_stores/RootStore";
import { formatNaira } from "@/lib/format";
import type { LoanPaymentRecord } from "@/types/lending";

type View =
  | { kind: "checking" }
  | { kind: "done"; payment: LoanPaymentRecord }
  | { kind: "pending"; payment: LoanPaymentRecord }
  | { kind: "failed"; message: string };

const MAX_TRIES = 5;

/** Paystack sends the borrower back here (?reference=...) after checkout. */
export default function RepaymentCallback() {
  const [params] = useSearchParams();
  const reference = params.get("reference") || params.get("trxref") || "";
  const [view, setView] = useState<View>(
    reference
      ? { kind: "checking" }
      : { kind: "failed", message: "We couldn't find a payment reference." }
  );

  useEffect(() => {
    if (!reference) return;
    let stopped = false;
    let timer: ReturnType<typeof setTimeout>;
    const check = async (attempt: number) => {
      const res = await lendingStore.verifyPayment(reference);
      if (stopped) return;
      if (!res.ok) return setView({ kind: "failed", message: res.message });
      const p = res.data;
      if (p.status === "success") return setView({ kind: "done", payment: p });
      if (p.status === "failed")
        return setView({
          kind: "failed",
          message:
            p.failureReason ||
            "The payment didn't go through. You weren't charged.",
        });
      if (p.providerStatus === "abandoned") {
        return setView({
          kind: "failed",
          message:
            "You left the payment page before paying, so you haven't been charged.",
        });
      }
      // Still pending (e.g. a bank transfer through checkout): check again shortly.
      if (attempt >= MAX_TRIES) return setView({ kind: "pending", payment: p });
      timer = setTimeout(() => check(attempt + 1), 3000);
    };
    check(1);
    return () => {
      stopped = true;
      clearTimeout(timer);
    };
  }, [reference]);

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-white px-4 py-10 shadow-2xl">
      <div
        className="w-full max-w-md text-center"
        role="status"
        aria-live="polite"
      >
        {view.kind === "checking" && (
          <>
            <span
              className="mx-auto block h-12 w-12 animate-spin rounded-full border-4 border-brand-purple/20 border-t-brand-purple"
              aria-hidden="true"
            />
            <h1 className="mt-6 text-xl font-bold text-gray-900">
              Confirming your payment
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              This takes a few seconds. Please don't close this page.
            </p>
          </>
        )}

        {view.kind === "done" && (
          <>
            <Badge tone="success" />
            <h1 className="mt-6 text-2xl font-bold text-gray-900">
              Payment received
            </h1>
            <p className="mt-2 text-gray-600">
              <span className="font-semibold tabular-nums text-gray-900">
                {formatNaira(view.payment.amount)}
              </span>{" "}
              has been applied to your loan. We've emailed you a receipt.
            </p>
            {view.payment.payerDetail && (
              <p className="mt-1 text-sm text-gray-500">
                Paid with {view.payment.payerDetail}
              </p>
            )}
            {view.payment.unappliedAmount > 0 && (
              <p className="mt-3 rounded-md bg-brand-purple-tint px-4 py-3 text-sm text-brand-purple">
                {formatNaira(view.payment.unappliedAmount)} was more than you
                owed. Our team will refund it.
              </p>
            )}
          </>
        )}

        {view.kind === "pending" && (
          <>
            <Badge tone="pending" />
            <h1 className="mt-6 text-2xl font-bold text-gray-900">
              Payment processing
            </h1>
            <p className="mt-2 text-gray-600">
              Your bank hasn't confirmed the payment yet. It will show on your
              loan as soon as it does, and we'll email you a receipt.
            </p>
          </>
        )}

        {view.kind === "failed" && (
          <>
            <Badge tone="failed" />
            <h1 className="mt-6 text-2xl font-bold text-gray-900">
              Payment not completed
            </h1>
            <p className="mt-2 text-gray-600">{view.message}</p>
          </>
        )}

        {view.kind !== "checking" && (
          <Link
            to="/dashboard/loans"
            className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-brand-purple px-8 font-semibold text-white hover:bg-brand-purple/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-purple"
          >
            {view.kind === "failed" ? "Back to my loan" : "View my loan"}
          </Link>
        )}
        {reference && view.kind !== "checking" && (
          <p className="mt-4 text-xs text-gray-400">Reference {reference}</p>
        )}
      </div>
    </div>
  );
}

function Badge({ tone }: { tone: "success" | "pending" | "failed" }) {
  const styles = {
    success: "bg-green-100 text-green-700",
    pending: "bg-yellow-100 text-yellow-700",
    failed: "bg-red-100 text-red-700",
  }[tone];
  const path = {
    success: "M5 13l4 4L19 7",
    pending: "M12 8v4l2.5 2.5M12 3a9 9 0 100 18 9 9 0 000-18z",
    failed: "M6 6l12 12M18 6L6 18",
  }[tone];
  return (
    <span
      className={`mx-auto flex h-16 w-16 items-center justify-center rounded-full ${styles}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 24 24"
        className="h-8 w-8"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d={path} />
      </svg>
    </span>
  );
}
