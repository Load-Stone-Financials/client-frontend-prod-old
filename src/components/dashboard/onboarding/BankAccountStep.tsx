import { useEffect, useState } from "react";
import { observer } from "mobx-react-lite";
import Button from "@/components/ui/Button";
import { lendingStore } from "@/mobx_stores/RootStore";
import type { ResolvedAccount } from "@/types/lending";
import { FormAlert, SelectField, TextField } from "./fields";
import { onlyDigits } from "@/lib/format";

function BankAccountStepComponent({ onDone }: { onDone: () => void }) {
  const { banks, account } = lendingStore;
  const [bankCode, setBankCode] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [lookup, setLookup] = useState<{ key: string; account: ResolvedAccount | null; error: string }>({ key: "", account: null, error: "" });
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState("");
  const [bankError, setBankError] = useState("");
  const [editing, setEditing] = useState(false);

  // Each bank + 10-digit number is looked up once; anything shown belongs to
  // the current inputs only.
  const lookupKey = bankCode && accountNumber.length === 10 ? `${bankCode}:${accountNumber}` : "";
  const current = lookup.key === lookupKey && lookupKey ? lookup : null;
  const resolved = current?.account ?? null;
  const resolving = Boolean(lookupKey) && !current;
  const error = saveError || current?.error || "";

  useEffect(() => {
    lendingStore.fetchBanks().then((r) => !r.ok && setBankError(r.message));
    lendingStore.fetchAccount();
  }, []);

  // Look the account up as soon as we have a bank and 10 digits.
  useEffect(() => {
    if (!lookupKey) return;
    let stale = false;
    const [code, number] = lookupKey.split(":");
    lendingStore.resolveAccount(code, number).then((res) => {
      if (stale) return;
      setLookup(res.ok ? { key: lookupKey, account: res.data, error: "" } : { key: lookupKey, account: null, error: res.message });
    });
    return () => {
      stale = true;
    };
  }, [lookupKey]);

  const save = async () => {
    if (!resolved) return;
    setSaving(true);
    setSaveError("");
    const res = await lendingStore.saveAccount(bankCode, accountNumber);
    setSaving(false);
    if (!res.ok) return setSaveError(res.message);
    setEditing(false);
    onDone();
  };

  if (account && !editing) {
    return (
      <div className="space-y-5 text-start">
        <div>
          <h3 className="text-xl font-bold text-gray-900">Your payout account</h3>
          <p className="mt-1 text-sm text-gray-600">Approved loans are paid straight into this account.</p>
        </div>
        <div className="rounded-lg border border-gray-200 bg-white p-4">
          <p className="text-sm text-gray-500">{account.bankName}</p>
          <p className="text-lg font-bold tracking-wide text-gray-900">{account.accountNumber}</p>
          <p className="text-sm font-medium text-gray-700">{account.accountName}</p>
          {account.nameMatch === "business" && (
            <p className="mt-2 text-xs text-gray-500">Business account — our team confirms it before your first payout.</p>
          )}
        </div>
        <div className="flex flex-wrap justify-between gap-3">
          <Button content="Use a different account" classes="secondary-btn btn-md" onClick={() => setEditing(true)} />
          <Button content="Continue" classes="primary-btn btn-md" onClick={onDone} />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 text-start">
      <div>
        <h3 className="text-xl font-bold text-gray-900">Where should we send your loan?</h3>
        <p className="mt-1 text-sm text-gray-600">
          Add a bank account in your own name (as on your BVN) or in your registered business name.
        </p>
      </div>
      {bankError && <FormAlert>{bankError}</FormAlert>}
      <SelectField
        label="Bank"
        required
        value={bankCode}
        onChange={(v) => {
          setBankCode(v);
          setSaveError("");
        }}
        options={banks.map((b) => ({ value: b.code, label: b.name }))}
        placeholder={banks.length ? "Choose your bank" : "Loading banks…"}
        disabled={!banks.length}
      />
      <TextField
        label="Account number"
        required
        inputMode="numeric"
        maxLength={10}
        value={accountNumber}
        onChange={(v) => {
          setAccountNumber(onlyDigits(v, 10));
          setSaveError("");
        }}
        hint="10-digit NUBAN"
        autoComplete="off"
      />
      <div aria-live="polite" className="min-h-6">
        {resolving && <p className="text-sm text-gray-500">Checking account…</p>}
        {resolved && (
          <div className={`rounded-lg border p-4 ${saveError ? "border-gray-200 bg-gray-50" : "border-green-200 bg-green-50"}`}>
            <p className={`text-xs uppercase tracking-wide ${saveError ? "text-gray-600" : "text-green-700"}`}>Account name</p>
            <p className="text-lg font-bold text-gray-900">{resolved.accountName}</p>
            <p className="text-sm text-gray-600">{resolved.bankName}</p>
          </div>
        )}
        {error && <FormAlert>{error}</FormAlert>}
      </div>
      <div className="flex flex-wrap justify-between gap-3">
        {account ? <Button content="Cancel" classes="secondary-btn btn-md" onClick={() => setEditing(false)} /> : <span />}
        <Button
          content={saving ? "Verifying…" : "This is my account"}
          classes="primary-btn btn-md"
          onClick={save}
          disabled={!resolved || saving || Boolean(saveError)}
          loading={saving}
        />
      </div>
    </div>
  );
}

const BankAccountStep = observer(BankAccountStepComponent);
export default BankAccountStep;
