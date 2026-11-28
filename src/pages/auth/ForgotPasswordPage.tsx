import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/firebase/Firebase";
import BaseDirectories from "@/baseDir/baseDirectories";
import AuthLayout from "@/components/auth/AuthLayout";
import { AuthAlert, AuthInput, SubmitButton } from "@/components/auth/AuthFields";
import { firebaseMessage, errorCode } from "@/lib/authFlow";

export default function ForgotPasswordPage() {
  const [params] = useSearchParams();
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError("Enter a valid email address.");
    setError("");
    setLoading(true);
    try {
      await sendPasswordResetEmail(auth, email.trim(), {
        url: `${BaseDirectories.BASE_URL || window.location.origin}/login?reset=1&email=${encodeURIComponent(email.trim())}`,
      });
      setSent(true);
    } catch (err) {
      // Don't reveal whether an account exists for this email.
      if (errorCode(err) === "auth/user-not-found") setSent(true);
      else setError(firebaseMessage(errorCode(err)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title={sent ? "Check your email" : "Reset your password"}
      subtitle={
        sent
          ? <>If an account exists for <b className="text-brand-ink">{email.trim()}</b>, we've sent a link to reset your password. It can take a minute to arrive.</>
          : "Enter the email you signed up with and we'll send you a reset link."
      }
      footer={
        <Link to="/login" className="font-semibold text-brand-purple hover:underline">
          Back to log in
        </Link>
      }
    >
      <title>Reset password - Loadstone Financial</title>
      {sent ? (
        <AuthAlert tone="info">
          Didn't get it? Check your spam folder, or{" "}
          <button type="button" className="font-semibold text-brand-purple underline" onClick={() => setSent(false)}>
            try again
          </button>
          .
        </AuthAlert>
      ) : (
        <form onSubmit={submit} noValidate className="space-y-5">
          {error && <AuthAlert>{error}</AuthAlert>}
          <AuthInput label="Email address" type="email" inputMode="email" autoComplete="email" value={email} onChange={setEmail} placeholder="you@business.com" autoFocus />
          <SubmitButton loading={loading}>{loading ? "Sending…" : "Send reset link"}</SubmitButton>
        </form>
      )}
    </AuthLayout>
  );
}
