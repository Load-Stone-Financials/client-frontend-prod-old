import { useState } from "react";
import Button from "@/components/ui/Button";
import { lendingStore } from "@/mobx_stores/RootStore";
import type { BusinessDetailsForm } from "@/types/lending";
import { businessDurationOptions, businessTypeOptions, industryOptions, nigerianStates } from "@/data/lending";
import { FormAlert, SelectField, TextField } from "./fields";
import { formatAmountInput } from "@/lib/format";

const empty: BusinessDetailsForm = {
  businessName: "",
  businessType: "",
  industry: "",
  businessAddress: "",
  state: "Oyo",
  city: "",
  monthlySales: "",
  monthlyExpenses: "",
  businessDuration: "",
  registered: false,
  rcNum: "",
};

type Errors = Partial<Record<keyof BusinessDetailsForm, string>>;

function validate(f: BusinessDetailsForm): Errors {
  const e: Errors = {};
  if (!f.businessName.trim()) e.businessName = "Enter your business name";
  if (!f.businessType) e.businessType = "Choose how the business is registered";
  if (!f.industry) e.industry = "Choose what the business does";
  if (f.businessAddress.trim().length < 5) e.businessAddress = "Enter the full business address";
  if (!f.state) e.state = "Choose a state";
  if (!f.city.trim()) e.city = "Enter the city or town";
  if (!Number(f.monthlySales.replace(/\D/g, ""))) e.monthlySales = "Enter your average monthly sales";
  if (!f.businessDuration) e.businessDuration = "Choose how long you have been in business";
  return e;
}

export default function BusinessStep({ onDone }: { onDone: () => void }) {
  const [form, setForm] = useState<BusinessDetailsForm>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);

  const set = <K extends keyof BusinessDetailsForm>(key: K, value: BusinessDetailsForm[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const submit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) {
      // Move focus to the first problem so keyboard and screen-reader users land on it.
      requestAnimationFrame(() => (ev.target as HTMLFormElement).querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
      return;
    }
    setSaving(true);
    setServerError("");
    const res = await lendingStore.saveBusiness(form);
    setSaving(false);
    if (!res.ok) return setServerError(res.message);
    onDone();
  };

  return (
    <form onSubmit={submit} noValidate className="space-y-5">
      <div className="text-start">
        <h3 className="text-xl font-bold text-gray-900">Tell us about your business</h3>
        <p className="mt-1 text-sm text-gray-600">We use this to size your loan. It takes about two minutes.</p>
      </div>
      {serverError && <FormAlert>{serverError}</FormAlert>}
      <TextField label="Business name" required value={form.businessName} onChange={(v) => set("businessName", v)} error={errors.businessName} autoComplete="organization" />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField label="Business type" required value={form.businessType} onChange={(v) => set("businessType", v)} options={businessTypeOptions} error={errors.businessType} />
        <SelectField label="Industry" required value={form.industry} onChange={(v) => set("industry", v)} options={industryOptions} error={errors.industry} />
      </div>
      <TextField label="Business address" required value={form.businessAddress} onChange={(v) => set("businessAddress", v)} error={errors.businessAddress} autoComplete="street-address" placeholder="Shop number, street, area" />
      <div className="grid gap-5 sm:grid-cols-2">
        <SelectField label="State" required value={form.state} onChange={(v) => set("state", v)} options={nigerianStates.map((s) => ({ value: s, label: s }))} error={errors.state} />
        <TextField label="City / town" required value={form.city} onChange={(v) => set("city", v)} error={errors.city} autoComplete="address-level2" />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <TextField label="Average monthly sales" required prefix="₦" inputMode="numeric" value={form.monthlySales} onChange={(v) => set("monthlySales", formatAmountInput(v))} error={errors.monthlySales} hint="Roughly how much comes in each month" />
        <TextField label="Average monthly expenses" prefix="₦" inputMode="numeric" value={form.monthlyExpenses} onChange={(v) => set("monthlyExpenses", formatAmountInput(v))} hint="Optional" />
      </div>
      <SelectField label="How long have you been in business?" required value={form.businessDuration} onChange={(v) => set("businessDuration", v)} options={businessDurationOptions} error={errors.businessDuration} />
      <div className="text-start">
        <label className="flex items-center gap-3 text-sm text-gray-700">
          <input type="checkbox" className="size-4 accent-brand-purple" checked={form.registered} onChange={(e) => set("registered", e.target.checked)} />
          My business is registered with CAC
        </label>
      </div>
      {form.registered && (
        <TextField label="CAC registration number" value={form.rcNum} onChange={(v) => set("rcNum", v.toUpperCase())} placeholder="RC123456 or BN1234567" maxLength={20} />
      )}
      <div className="flex justify-end pt-2">
        <Button type="submit" content={saving ? "Saving…" : "Save and continue"} classes="primary-btn btn-md" disabled={saving} loading={saving} />
      </div>
    </form>
  );
}
