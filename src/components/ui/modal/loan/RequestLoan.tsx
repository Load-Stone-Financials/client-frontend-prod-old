import { useEffect, useMemo, useState } from "react";
import { observer } from "mobx-react-lite";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import { lendingStore } from "@/mobx_stores/RootStore";
import { formatCurrency } from "@/lib/utils";
import { loanReasonOptions } from "@/data/lending";
import type { LoanApplicationForm, LoanQuote } from "@/types/lending";
import { FormAlert, SelectField, TextField } from "@/components/dashboard/onboarding/fields";
import { formatAmountInput } from "@/lib/format";

type Errors = Partial<Record<keyof LoanApplicationForm, string>>;

function RequestLoanComponent({ onClose, onSubmitted }: { onClose: () => void; onSubmitted: () => void }) {
  const { config, account } = lendingStore;
  const [form, setForm] = useState<LoanApplicationForm>({ amount: "", loanType: "", loanTenor: "", reason: "", note: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [quoteState, setQuoteState] = useState<{ key: string; quote: LoanQuote | null }>({ key: "", quote: null });

  useEffect(() => {
    lendingStore.fetchConfig();
    lendingStore.fetchAccount();
  }, []);

  // With a single product there is nothing to choose.
  const loanType = form.loanType || (config?.loanTypes.length === 1 ? config.loanTypes[0] : "");

  const amount = Number(form.amount.replace(/\D/g, ""));
  const amountError = useMemo(() => {
    if (!config || !amount) return "";
    if (amount < config.minAmount) return `The minimum is ${formatCurrency(config.minAmount)}`;
    if (amount > config.maxAmount) return `The maximum is ${formatCurrency(config.maxAmount)}`;
    return "";
  }, [amount, config]);

  // Live repayment preview, debounced while typing. Only a quote for the
  // current inputs is ever shown.
  const quoteKey = amount && !amountError && form.loanTenor ? `${amount}|${form.loanTenor}|${loanType}` : "";
  const quote = quoteKey && quoteState.key === quoteKey ? quoteState.quote : null;
  const quoting = Boolean(quoteKey) && quoteState.key !== quoteKey;
  useEffect(() => {
    if (!quoteKey) return;
    let stale = false;
    const [a, tenor, type] = quoteKey.split("|");
    const t = setTimeout(async () => {
      const res = await lendingStore.quote(Number(a), tenor, type || undefined);
      if (!stale) setQuoteState({ key: quoteKey, quote: res.ok ? res.data : null });
    }, 400);
    return () => {
      stale = true;
      clearTimeout(t);
    };
  }, [quoteKey]);

  const set = <K extends keyof LoanApplicationForm>(key: K, value: string) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const e: Errors = {};
    if (!amount) e.amount = "Enter how much you need";
    else if (amountError) e.amount = amountError;
    if (!loanType) e.loanType = "Choose a loan type";
    if (!form.loanTenor) e.loanTenor = "Choose how long you need it for";
    if (!form.reason) e.reason = "Tell us what the loan is for";
    setErrors(e);
    if (Object.keys(e).length) {
      // Move focus to the first problem so keyboard and screen-reader users land on it.
      requestAnimationFrame(() => (ev.target as HTMLFormElement).querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSubmitting(true);
    setServerError("");
    const res = await lendingStore.applyForLoan({ ...form, loanType });
    setSubmitting(false);
    if (!res.ok) return setServerError(res.message);
    onSubmitted();
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5 text-start">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Request a loan</h2>
        <p className="mt-1 text-sm text-gray-600">
          We review requests within one business day. Approved loans are paid straight into your bank account.
        </p>
      </div>
      {serverError && <FormAlert>{serverError}</FormAlert>}

      <TextField
        label="How much do you need?"
        required
        prefix="₦"
        inputMode="numeric"
        value={form.amount}
        onChange={(v) => set("amount", formatAmountInput(v))}
        error={errors.amount || amountError}
        hint={config ? `Between ${formatCurrency(config.minAmount)} and ${formatCurrency(config.maxAmount)}` : undefined}
      />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField
          label="Loan type"
          required
          value={loanType}
          onChange={(v) => set("loanType", v)}
          options={(config?.loanTypes ?? []).map((t) => ({ value: t, label: t }))}
          placeholder={config ? "Choose a type" : "Loading…"}
          error={errors.loanType}
        />
        <SelectField
          label="Duration"
          required
          value={form.loanTenor}
          onChange={(v) => set("loanTenor", v)}
          options={(config?.tenors ?? []).map((t) => ({ value: t, label: t }))}
          placeholder={config ? "Choose a duration" : "Loading…"}
          error={errors.loanTenor}
        />
      </div>
      <SelectField label="What is it for?" required value={form.reason} onChange={(v) => set("reason", v)} options={loanReasonOptions} error={errors.reason} />
      <TextField label="Anything else we should know?" value={form.note} onChange={(v) => set("note", v)} hint="Optional" maxLength={500} />

      <div aria-live="polite" className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        {quote ? (
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <dt className="text-gray-600">Total to repay</dt>
            <dd className="text-end font-bold text-gray-900">{formatCurrency(quote.totalRepayment)}</dd>
            <dt className="text-gray-600">Interest</dt>
            <dd className="text-end text-gray-900">
              {formatCurrency(quote.totalInterest)}
              {quote.monthlyInterestRate && <span className="text-gray-500"> ({quote.monthlyInterestRate} monthly)</span>}
            </dd>
            <dt className="text-gray-600">{quote.schedule.length > 1 ? `${quote.schedule.length} repayments of` : "One repayment of"}</dt>
            <dd className="text-end text-gray-900">{formatCurrency(quote.installmentAmount)}</dd>
          </dl>
        ) : (
          <p className="text-sm text-gray-500">{quoting ? "Working out your repayments…" : "Enter an amount and duration to see your repayments."}</p>
        )}
      </div>

      {account && (
        <p className="text-sm text-gray-600">
          Paid to <span className="font-semibold text-gray-900">{account.bankName} {account.accountNumber}</span> ({account.accountName}).{" "}
          <Link to="/dashboard/onboarding" className="text-brand-purple underline" onClick={onClose}>
            Change
          </Link>
        </p>
      )}

      <div className="flex justify-end gap-3 pt-1">
        <Button content="Cancel" classes="secondary-btn btn-md" onClick={onClose} type="button" />
        <Button content={submitting ? "Submitting…" : "Submit request"} classes="primary-btn btn-md" type="submit" disabled={submitting} loading={submitting} />
      </div>
    </form>
  );
}

const RequestLoan = observer(RequestLoanComponent);
export default RequestLoan;
