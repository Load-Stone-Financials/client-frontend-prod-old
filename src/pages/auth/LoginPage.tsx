import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/firebase/Firebase";
import AuthLayout from "@/components/auth/AuthLayout";
import { AuthAlert, AuthInput, PasswordInput, SubmitButton } from "@/components/auth/AuthFields";
import { firebaseMessage, nextRouteFor, waitForAuth, errorCode } from "@/lib/authFlow";
import { apiErrorMessage } from "@/lib/api";

export default function LoginPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const [email, setEmail] = useState(params.get("email") ?? "");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  // Already signed in (e.g. came back to /login): send them on.
  useEffect(() => {
    let cancelled = false;
    waitForAuth().then(async (user) => {
      if (!user || cancelled) return;
      try {
        const next = await nextRouteFor(user);
        if (!cancelled) navigate(next, { replace: true });
      } catch {
        /* stay on the login page */
      }
    });
    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) found.email = "Enter the email you signed up with.";
    if (!password) found.password = "Enter your password.";
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return;

    setLoading(true);
    try {
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      const next = await nextRouteFor(cred.user);
      // Back to where they were when the session ended (dashboard pages only).
      const back = params.get("next");
      navigate(next === "/dashboard" && back?.startsWith("/dashboard/") ? back : next, { replace: true });
    } catch (err) {
      setFormError(errorCode(err) ? firebaseMessage(errorCode(err)) : apiErrorMessage(err));
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Welcome back"
      subtitle="Log in to manage your loans and repayments."
      footer={
        <>
          New to Loadstone?{" "}
          <Link to="/signup" className="font-semibold text-brand-purple hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <title>Log in - Loadstone Financial</title>
      {params.get("reset") === "1" && <AuthAlert tone="success">Password updated. Log in with your new password.</AuthAlert>}
      {params.get("session") === "expired" && !formError && <AuthAlert tone="info">Your session ended. Please log in again.</AuthAlert>}
      {formError && <AuthAlert>{formError}</AuthAlert>}
      <form onSubmit={submit} noValidate className="space-y-5">
        <AuthInput
          label="Email address"
          type="email"
          inputMode="email"
          autoComplete="email"
          value={email}
          onChange={(v) => {
            setEmail(v);
            setErrors((x) => ({ ...x, email: undefined }));
          }}
          error={errors.email}
          placeholder="you@business.com"
          autoFocus
        />
        <PasswordInput
          label="Password"
          value={password}
          onChange={(v) => {
            setPassword(v);
            setErrors((x) => ({ ...x, password: undefined }));
          }}
          error={errors.password}
          labelAction={
            <Link to={`/forgot-password${email ? `?email=${encodeURIComponent(email)}` : ""}`} className="text-sm font-semibold text-brand-purple hover:underline">
              Forgot password?
            </Link>
          }
        />
        <SubmitButton loading={loading}>{loading ? "Logging in…" : "Log in"}</SubmitButton>
      </form>
    </AuthLayout>
  );
}
