import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  sendEmailVerification,
  signOut,
  updateProfile,
  type User,
} from "firebase/auth";
import { auth } from "@/firebase/Firebase";
import BaseDirectories from "@/baseDir/baseDirectories";
import { lendingStore } from "@/mobx_stores/RootStore";
import AuthLayout from "@/components/auth/AuthLayout";
import { AuthAlert, AuthInput, OtpInput, PasswordInput, SubmitButton } from "@/components/auth/AuthFields";
import { api, apiErrorMessage } from "@/lib/api";
import {
  PASSWORD_RULES,
  activateSession,
  firebaseMessage,
  nextRouteFor,
  toE164Nigeria,
  waitForAuth,
  errorCode,
} from "@/lib/authFlow";

type Step = "account" | "phone" | "verify-phone" | "bvn" | "verify-email" | "continue";
const STEPS: Step[] = ["account", "phone", "verify-phone", "bvn", "verify-email", "continue"];
const PHONE_KEY = "signupPhone";

const verifyEmailSettings = () => ({
  url: `${BaseDirectories.BASE_URL || window.location.origin}/verify-email`,
  handleCodeInApp: true,
});

/** Finishes signup: dashboard if the email is verified, otherwise the verify-email step. */
async function finish(user: User, go: (to: string) => void) {
  await user.reload().catch(() => undefined);
  const fresh = auth.currentUser ?? user;
  if (fresh.emailVerified) {
    await activateSession(fresh);
    go("/dashboard/onboarding");
  } else {
    go("/signup/verify-email");
  }
}

export default function SignupPage() {
  const { step: raw } = useParams();
  const step: Step = STEPS.includes((raw ?? "account") as Step) ? ((raw ?? "account") as Step) : "account";
  const navigate = useNavigate();
  const go = (to: string) => navigate(to, { replace: true });
  const [user, setUser] = useState<User | null | undefined>(undefined);

  // Every step after "account" needs the Firebase account that step created.
  useEffect(() => {
    waitForAuth().then((u) => {
      setUser(u);
      if (!u && step !== "account") navigate("/login", { replace: true });
      if (u && step === "continue") {
        nextRouteFor(u)
          .then((next) => navigate(next === "/dashboard" ? "/dashboard/onboarding" : next, { replace: true }))
          .catch(() => navigate("/login", { replace: true }));
      }
    });
  }, [step, navigate]);

  if (step !== "account" && !user) {
    return (
      <AuthLayout title="One moment…">
        <p role="status" className="text-brand-body">Loading your account…</p>
      </AuthLayout>
    );
  }

  switch (step) {
    case "phone":
      return <PhoneStep onDone={() => go("/signup/verify-phone")} />;
    case "verify-phone":
      return <OtpStep onDone={() => go("/signup/bvn")} onChangeNumber={() => go("/signup/phone")} />;
    case "bvn":
      return <BvnStep onDone={() => finish(auth.currentUser!, go)} />;
    case "verify-email":
      return <VerifyEmailStep user={user!} onVerified={() => finish(auth.currentUser!, go)} onRestart={async () => { await signOut(auth); go("/signup"); }} />;
    case "continue":
      return (
        <AuthLayout title="One moment…">
          <p role="status" className="text-brand-body">Picking up where you left off…</p>
        </AuthLayout>
      );
    default:
      return <AccountStep onDone={() => go("/signup/phone")} signedIn={Boolean(user)} />;
  }
}

// ------------------------------------------------------------------ steps

function AccountStep({ onDone, signedIn }: { onDone: () => void; signedIn: boolean }) {
  const [f, setF] = useState({ firstName: "", lastName: "", email: "", password: "", terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);
  const set = (k: keyof typeof f, v: string | boolean) => {
    setF((x) => ({ ...x, [k]: v }));
    setErrors((x) => ({ ...x, [k]: "" }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found: Record<string, string> = {};
    if (!f.firstName.trim()) found.firstName = "Enter your first name.";
    if (!f.lastName.trim()) found.lastName = "Enter your last name.";
    if (!/^\S+@\S+\.\S+$/.test(f.email.trim())) found.email = "Enter a valid email address.";
    if (!PASSWORD_RULES.every((r) => r.test(f.password))) found.password = "Your password needs at least 8 characters, including a letter and a number.";
    if (!f.terms) found.terms = "Please accept the terms to continue.";
    setErrors(found);
    setFormError("");
    if (Object.values(found).some(Boolean)) return;

    setLoading(true);
    try {
      const cred = await createUserWithEmailAndPassword(auth, f.email.trim(), f.password);
      await updateProfile(cred.user, { displayName: `${f.firstName.trim()} ${f.lastName.trim()}` }).catch(() => undefined);
      await sendEmailVerification(cred.user, verifyEmailSettings()).catch(() => undefined);
      const token = await cred.user.getIdToken(true);
      window.sessionStorage.setItem("accessToken", token);
      onDone();
    } catch (err) {
      setFormError(firebaseMessage(errorCode(err)));
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Create your account"
      subtitle="It takes about 3 minutes. You'll need your phone, BVN and NIN."
      step={{ current: 1, total: 4, label: "Your details" }}
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand-purple hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <title>Create an account - Loadstone Financial</title>
      {signedIn && (
        <AuthAlert tone="info">
          You're already signed in.{" "}
          <Link to="/signup/continue" className="font-semibold text-brand-purple underline">
            Continue your sign-up
          </Link>
        </AuthAlert>
      )}
      {formError && (
        <AuthAlert>
          {formError}
          {formError.includes("Log in") && (
            <>
              {" "}
              <Link to={`/login?email=${encodeURIComponent(f.email.trim())}`} className="font-semibold underline">
                Go to log in
              </Link>
            </>
          )}
        </AuthAlert>
      )}
      <form onSubmit={submit} noValidate className="space-y-5">
        <div className="grid gap-5 sm:grid-cols-2">
          <AuthInput label="First name" autoComplete="given-name" value={f.firstName} onChange={(v) => set("firstName", v)} error={errors.firstName} hint="As on your BVN" autoFocus />
          <AuthInput label="Last name" autoComplete="family-name" value={f.lastName} onChange={(v) => set("lastName", v)} error={errors.lastName} />
        </div>
        <AuthInput label="Email address" type="email" inputMode="email" autoComplete="email" value={f.email} onChange={(v) => set("email", v)} error={errors.email} placeholder="you@business.com" />
        <PasswordInput label="Create a password" autoComplete="new-password" value={f.password} onChange={(v) => set("password", v)} error={errors.password} showRules />
        <div>
          <label className="flex items-start gap-3 text-sm text-brand-body">
            <input
              type="checkbox"
              checked={f.terms}
              onChange={(e) => set("terms", e.target.checked)}
              aria-invalid={Boolean(errors.terms)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-brand-purple"
            />
            <span>
              I agree to Loadstone's{" "}
              <Link to="/T&C" target="_blank" className="font-semibold text-brand-purple hover:underline">Terms</Link> and{" "}
              <Link to="/privacy-policy" target="_blank" className="font-semibold text-brand-purple hover:underline">Privacy Policy</Link>.
            </span>
          </label>
          {errors.terms && <p role="alert" className="mt-1.5 text-sm font-medium text-red-600">{errors.terms}</p>}
        </div>
        <SubmitButton loading={loading}>{loading ? "Creating account…" : "Create account"}</SubmitButton>
      </form>
    </AuthLayout>
  );
}

function PhoneStep({ onDone }: { onDone: () => void }) {
  const [phone, setPhone] = useState(() => (sessionStorage.getItem(PHONE_KEY) ?? "").replace(/^\+234/, "0"));
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const e164 = toE164Nigeria(phone);
    if (!e164) return setError("Enter a valid Nigerian mobile number, e.g. 0803 123 4567.");
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/phone-number-verification", { phoneNumber: e164 });
      sessionStorage.setItem(PHONE_KEY, e164);
      onDone();
    } catch (err) {
      setError(apiErrorMessage(err, "We couldn't send a code to this number. Try again."));
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Add your phone number"
      subtitle="We'll text you a 6-digit code. Use the number linked to your BVN if you can."
      step={{ current: 2, total: 4, label: "Phone number" }}
    >
      <title>Phone number - Loadstone Financial</title>
      <form onSubmit={submit} noValidate className="space-y-5">
        <AuthInput
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          prefix="🇳🇬 +234"
          value={phone}
          onChange={(v) => {
            setPhone(v.replace(/[^\d\s]/g, "").slice(0, 14));
            setError("");
          }}
          error={error}
          placeholder="803 123 4567"
          autoFocus
        />
        <SubmitButton loading={loading}>{loading ? "Sending code…" : "Send code"}</SubmitButton>
      </form>
    </AuthLayout>
  );
}

function OtpStep({ onDone, onChangeNumber }: { onDone: () => void; onChangeNumber: () => void }) {
  const phone = sessionStorage.getItem(PHONE_KEY) ?? "";
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const [wait, setWait] = useState(60);

  useEffect(() => {
    if (wait <= 0) return;
    const t = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(t);
  }, [wait]);

  const verify = async (value: string) => {
    if (value.length !== 6) return setError("Enter the 6-digit code.");
    setError("");
    setLoading(true);
    try {
      await api.post("/auth/verify-phone-number-otp", { otp: value });
      await auth.currentUser?.reload().catch(() => undefined);
      onDone();
    } catch (err) {
      setError(apiErrorMessage(err, "That code isn't right. Check it and try again."));
      setLoading(false);
    }
  };

  const resend = async () => {
    setNotice("");
    setError("");
    try {
      await api.post("/auth/phone-number-verification", { phoneNumber: phone });
      setWait(60);
      setNotice("We've sent a new code.");
    } catch (err) {
      setError(apiErrorMessage(err, "Couldn't resend the code. Try again shortly."));
    }
  };

  return (
    <AuthLayout
      title="Enter the code"
      subtitle={
        <>
          We sent a 6-digit code to <b className="text-brand-ink">{phone || "your phone"}</b>.{" "}
          <button type="button" onClick={onChangeNumber} className="font-semibold text-brand-purple hover:underline">
            Change number
          </button>
        </>
      }
      step={{ current: 3, total: 4, label: "Verify phone" }}
    >
      <title>Verify phone - Loadstone Financial</title>
      {notice && <AuthAlert tone="success">{notice}</AuthAlert>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          verify(code);
        }}
        noValidate
        className="space-y-5"
      >
        <OtpInput
          value={code}
          onChange={(v) => {
            setCode(v);
            setError("");
            if (v.length === 6 && !loading) verify(v);
          }}
          error={error}
        />
        <SubmitButton loading={loading}>{loading ? "Verifying…" : "Verify"}</SubmitButton>
        <p className="text-center text-sm text-brand-body" aria-live="polite">
          {wait > 0 ? (
            <>Resend code in {wait}s</>
          ) : (
            <button type="button" onClick={resend} className="font-semibold text-brand-purple hover:underline">
              Resend code
            </button>
          )}
        </p>
      </form>
    </AuthLayout>
  );
}

function BvnStep({ onDone }: { onDone: () => void }) {
  const [bvn, setBvn] = useState("");
  const [nin, setNin] = useState("");
  const [errors, setErrors] = useState<{ bvn?: string; nin?: string }>({});
  const [formError, setFormError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const found: typeof errors = {};
    if (!/^\d{11}$/.test(bvn)) found.bvn = "Your BVN is 11 digits.";
    if (!/^\d{11}$/.test(nin)) found.nin = "Your NIN is 11 digits.";
    setErrors(found);
    setFormError("");
    if (Object.keys(found).length) return;
    setLoading(true);
    try {
      await api.post("/auth/bvn-signup", { bvn, nin, platform: "web" });
      // They accepted the Terms and Privacy Policy on the first step; record it
      // now that their profile exists. If this fails, the dashboard asks again.
      const consent = await lendingStore.consentStatus();
      if (consent.ok && consent.data.required) await lendingStore.recordConsent(consent.data.current);
      onDone();
    } catch (err) {
      setFormError(apiErrorMessage(err, "We couldn't verify these details. Check them and try again."));
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Verify your identity"
      subtitle="Nigerian law requires us to confirm who you are. We check your BVN and NIN with the official records — we never share them or use them to access your bank account."
      step={{ current: 4, total: 4, label: "BVN & NIN" }}
    >
      <title>Verify identity - Loadstone Financial</title>
      {formError && <AuthAlert>{formError}</AuthAlert>}
      <form onSubmit={submit} noValidate className="space-y-5">
        <AuthInput
          label="Bank Verification Number (BVN)"
          inputMode="numeric"
          autoComplete="off"
          maxLength={11}
          value={bvn}
          onChange={(v) => {
            setBvn(v.replace(/\D/g, "").slice(0, 11));
            setErrors((x) => ({ ...x, bvn: undefined }));
          }}
          error={errors.bvn}
          hint="Dial *565*0# on the phone number linked to your bank to get it."
          autoFocus
        />
        <AuthInput
          label="National Identification Number (NIN)"
          inputMode="numeric"
          autoComplete="off"
          maxLength={11}
          value={nin}
          onChange={(v) => {
            setNin(v.replace(/\D/g, "").slice(0, 11));
            setErrors((x) => ({ ...x, nin: undefined }));
          }}
          error={errors.nin}
          hint="On your NIN slip or NIMC app. Dial *346# to retrieve it."
        />
        <SubmitButton loading={loading}>{loading ? "Verifying…" : "Verify and finish"}</SubmitButton>
      </form>
    </AuthLayout>
  );
}

function VerifyEmailStep({ user, onVerified, onRestart }: { user: User; onVerified: () => void; onRestart: () => void }) {
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [checking, setChecking] = useState(false);

  const check = async () => {
    setChecking(true);
    setError("");
    await auth.currentUser?.reload().catch(() => undefined);
    setChecking(false);
    if (auth.currentUser?.emailVerified) onVerified();
    else setError("We haven't seen the confirmation yet. Click the link in the email, then try again.");
  };

  const resend = async () => {
    setNotice("");
    setError("");
    try {
      if (auth.currentUser) await sendEmailVerification(auth.currentUser, verifyEmailSettings());
      setNotice("We've sent another link.");
    } catch (err) {
      setError(firebaseMessage(errorCode(err), "Couldn't send the email. Wait a minute and try again."));
    }
  };

  return (
    <AuthLayout
      title="Confirm your email"
      subtitle={
        <>
          You're nearly done. We sent a link to <b className="text-brand-ink">{user.email}</b> — click it to confirm your email, then come back here.
        </>
      }
      footer={
        <>
          Wrong email?{" "}
          <button type="button" onClick={onRestart} className="font-semibold text-brand-purple hover:underline">
            Start again
          </button>
        </>
      }
    >
      <title>Confirm email - Loadstone Financial</title>
      {notice && <AuthAlert tone="success">{notice}</AuthAlert>}
      {error && <AuthAlert>{error}</AuthAlert>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          check();
        }}
        className="space-y-4"
      >
        <SubmitButton loading={checking}>{checking ? "Checking…" : "I've confirmed my email"}</SubmitButton>
        <button
          type="button"
          onClick={resend}
          className="h-12 w-full rounded-full font-semibold text-brand-purple ring-1 ring-brand-line transition-colors hover:bg-brand-purple-tint"
        >
          Resend the link
        </button>
      </form>
    </AuthLayout>
  );
}
