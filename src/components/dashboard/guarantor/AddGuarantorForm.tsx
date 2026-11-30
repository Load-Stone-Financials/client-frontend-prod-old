import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "@mdi/react";
import { mdiArrowLeft } from "@mdi/js";
import SuccessModal from "./SuccessModal";
import { FormAlert, SelectField, TextField } from "../onboarding/fields";
import { toE164Nigeria } from "@/lib/authFlow";
import { addGuarantor } from "@/lib/guarantors";
import type { NewGuarantor } from "@/types/guarantor";

const TITLES = ["Mr", "Mrs", "Ms", "Miss", "Dr", "Prof", "Chief", "Alhaji", "Alhaja"];
const RELATIONSHIPS = ["Business partner", "Supplier", "Customer", "Family member", "Friend", "Colleague", "Other"];

type Errors = Partial<Record<keyof NewGuarantor, string>>;

export default function AddGuarantorForm() {
  const navigate = useNavigate();
  const [form, setForm] = useState<NewGuarantor>({ title: "", firstName: "", lastName: "", email: "", phoneNumber: "", relationship: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [serverError, setServerError] = useState("");
  const [saving, setSaving] = useState(false);
  const [added, setAdded] = useState("");

  const set = (k: keyof NewGuarantor, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
    setErrors((e) => ({ ...e, [k]: "" }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found: Errors = {};
    if (!form.title) found.title = "Choose a title";
    if (!form.firstName.trim()) found.firstName = "Enter their first name";
    if (!form.lastName.trim()) found.lastName = "Enter their last name";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = "Enter a valid email address";
    const phone = toE164Nigeria(form.phoneNumber);
    if (!phone) found.phoneNumber = "Enter a Nigerian mobile number, e.g. 0803 123 4567";
    if (!form.relationship) found.relationship = "Choose how they know you";
    setErrors(found);
    setServerError("");
    if (Object.values(found).some(Boolean)) return;

    setSaving(true);
    const res = await addGuarantor({
      title: form.title,
      firstName: form.firstName.trim(),
      lastName: form.lastName.trim(),
      email: form.email.trim().toLowerCase(),
      phoneNumber: phone!,
      relationship: form.relationship,
    });
    setSaving(false);
    if (!res.ok) {
      setServerError(res.message);
      return;
    }
    setAdded(form.firstName.trim());
  };

  return (
    <>
      <div className="bg-white text-start shadow-2xl">
        <title>Add a guarantor - Loadstone Financial</title>
        <div className="flex items-center gap-3 border-b border-gray-200 px-4 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate("/dashboard/guarantors")}
            className="rounded-full p-2 transition hover:bg-gray-100"
            aria-label="Back to guarantors"
          >
            <Icon path={mdiArrowLeft} size={1} className="text-gray-700" />
          </button>
          <h1 className="text-lg font-bold text-brand-purple">Add a guarantor</h1>
        </div>

        <form onSubmit={submit} noValidate className="max-w-2xl space-y-5 p-4 sm:p-6">
          <p className="text-sm text-gray-600">
            We'll email them a link to confirm they agree to guarantee your loans and to add their own details. They count once they accept.
          </p>
          {serverError && <FormAlert>{serverError}</FormAlert>}
          <div className="grid gap-4 sm:grid-cols-[140px_1fr_1fr]">
            <SelectField
              label="Title"
              value={form.title}
              onChange={(v) => set("title", v)}
              options={TITLES.map((t) => ({ value: t, label: t }))}
              error={errors.title}
              required
            />
            <TextField label="First name" value={form.firstName} onChange={(v) => set("firstName", v)} error={errors.firstName} required autoComplete="off" />
            <TextField label="Last name" value={form.lastName} onChange={(v) => set("lastName", v)} error={errors.lastName} required autoComplete="off" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Email address" value={form.email} onChange={(v) => set("email", v)} error={errors.email} required autoComplete="off" placeholder="name@example.com" />
            <TextField
              label="Mobile number"
              value={form.phoneNumber}
              onChange={(v) => set("phoneNumber", v)}
              error={errors.phoneNumber}
              required
              inputMode="numeric"
              autoComplete="off"
              placeholder="0803 123 4567"
            />
          </div>
          <SelectField
            label="How do they know you?"
            value={form.relationship ?? ""}
            onChange={(v) => set("relationship", v)}
            options={RELATIONSHIPS.map((r) => ({ value: r, label: r }))}
            error={errors.relationship}
            required
          />
          <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row">
            <button type="button" onClick={() => navigate("/dashboard/guarantors")} className="btn secondary-btn btn-md">
              Cancel
            </button>
            <button type="submit" disabled={saving} className="btn primary-btn btn-md disabled:opacity-60">
              {saving ? "Sending invitation…" : "Send invitation"}
            </button>
          </div>
        </form>
      </div>

      <SuccessModal
        isOpen={Boolean(added)}
        onClose={() => navigate("/dashboard/guarantors")}
        title="Invitation sent"
        message={`We've emailed ${added} a link to confirm. You'll see their status change here once they respond.`}
        buttonText="Back to guarantors"
      />
    </>
  );
}
