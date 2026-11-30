import { useState } from "react";
import { EmailAuthProvider, reauthenticateWithCredential, sendPasswordResetEmail, updatePassword } from "firebase/auth";
import { auth } from "@/firebase/Firebase";
import BaseDirectories from "@/baseDir/baseDirectories";
import { PasswordInput } from "@/components/auth/AuthFields";
import { PASSWORD_RULES, errorCode, firebaseMessage } from "@/lib/authFlow";
import { FormAlert } from "../onboarding/fields";

type Errors = Partial<Record<"current" | "next" | "confirm", string>>;

/** Change password with Firebase: confirm the current one, then set the new one. */
export default function SecuritySection() {
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState("");
  const [done, setDone] = useState("");
  const [saving, setSaving] = useState(false);
  const [resetSent, setResetSent] = useState(false);
  const email = auth.currentUser?.email ?? "";

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found: Errors = {};
    if (!current) found.current = "Enter your current password.";
    if (!PASSWORD_RULES.every((r) => r.test(next))) found.next = "Your new password needs at least 8 characters, including a letter and a number.";
    else if (next === current) found.next = "Choose a password you haven't used here before.";
    if (confirm !== next) found.confirm = "The passwords don't match.";
    setErrors(found);
    setFormError("");
    setDone("");
    if (Object.keys(found).length) return;

    const user = auth.currentUser;
    if (!user || !email) {
      setFormError("Your session has ended. Sign in again to change your password.");
      return;
    }
    setSaving(true);
    try {
      await reauthenticateWithCredential(user, EmailAuthProvider.credential(email, current));
      await updatePassword(user, next);
      setCurrent("");
      setNext("");
      setConfirm("");
      setDone("Password changed. Use your new password next time you sign in.");
    } catch (err) {
      const code = errorCode(err);
      if (code === "auth/wrong-password" || code === "auth/invalid-credential" || code === "auth/invalid-login-credentials") {
        setErrors({ current: "That isn't your current password." });
      } else {
        setFormError(firebaseMessage(code, "We couldn't change your password. Please try again."));
      }
    } finally {
      setSaving(false);
    }
  };

  const sendReset = async () => {
    if (!email) return;
    try {
      await sendPasswordResetEmail(auth, email, { url: `${BaseDirectories.BASE_URL || window.location.origin}/login` });
    } finally {
      // Same message either way, so this can't be used to probe accounts.
      setResetSent(true);
    }
  };

  return (
    <form onSubmit={submit} noValidate className="max-w-md space-y-5">
      <div>
        <h2 className="text-base font-bold text-gray-900">Change your password</h2>
        <p className="mt-1 text-sm text-gray-600">You'll stay signed in on this device.</p>
      </div>
      {formError && <FormAlert>{formError}</FormAlert>}
      {done && <FormAlert tone="success">{done}</FormAlert>}
      <PasswordInput
        label="Current password"
        value={current}
        onChange={(v) => {
          setCurrent(v);
          setErrors((x) => ({ ...x, current: "" }));
        }}
        error={errors.current}
        labelAction={
          <button type="button" onClick={sendReset} className="text-sm font-semibold text-brand-purple hover:underline">
            Forgot it?
          </button>
        }
      />
      {resetSent && <FormAlert tone="info">We've sent a reset link to {email}.</FormAlert>}
      <PasswordInput
        label="New password"
        autoComplete="new-password"
        value={next}
        onChange={(v) => {
          setNext(v);
          setErrors((x) => ({ ...x, next: "" }));
        }}
        error={errors.next}
        showRules
      />
      <PasswordInput
        label="Confirm new password"
        autoComplete="new-password"
        value={confirm}
        onChange={(v) => {
          setConfirm(v);
          setErrors((x) => ({ ...x, confirm: "" }));
        }}
        error={errors.confirm}
      />
      <button type="submit" disabled={saving} className="btn primary-btn btn-md disabled:opacity-60">
        {saving ? "Changing password…" : "Change password"}
      </button>
    </form>
  );
}
