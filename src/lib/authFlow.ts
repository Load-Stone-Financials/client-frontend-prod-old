import type { User } from "firebase/auth";
import { auth } from "@/firebase/Firebase";
import { api } from "@/lib/api";
import { authStore } from "@/mobx_stores/RootStore";

/** Resolves once Firebase has restored (or ruled out) a signed-in session. */
export async function waitForAuth(): Promise<User | null> {
  await auth.authStateReady();
  return auth.currentUser;
}

/** Marks the browser session as signed in for the dashboard routes. */
export async function activateSession(user: User) {
  const token = await user.getIdToken(true);
  window.sessionStorage.setItem("accessToken", token);
  window.sessionStorage.setItem("userStatus", "true");
  authStore.SetAccessToken(token);
  authStore.setUser(user);
  authStore.setIsActiveUser(true);
}

export type SignupRoute = "/signup/phone" | "/signup/bvn" | "/signup/verify-email";

/**
 * Where a signed-in user should go next: the first unfinished signup step,
 * or the dashboard. Used after login and when resuming signup.
 */
export async function nextRouteFor(user: User): Promise<SignupRoute | "/dashboard"> {
  await user.reload().catch(() => undefined);
  const fresh = auth.currentUser ?? user;
  if (!fresh.phoneNumber) return "/signup/phone";
  const { data } = await api.get("/users/bvn-status");
  if (!data?.hasBvn) return "/signup/bvn";
  if (!fresh.emailVerified) return "/signup/verify-email";
  await activateSession(fresh);
  return "/dashboard";
}

/** Plain-English messages for Firebase auth error codes. */
export function firebaseMessage(code: string | undefined, fallback = "Something went wrong. Please try again."): string {
  switch (code) {
    case "auth/invalid-email":
      return "Enter a valid email address.";
    case "auth/user-not-found":
    case "auth/wrong-password":
    case "auth/invalid-credential":
    case "auth/invalid-login-credentials":
      return "That email and password don't match. Check them and try again.";
    case "auth/email-already-in-use":
      return "An account with this email already exists. Log in instead.";
    case "auth/weak-password":
      return "Choose a stronger password (at least 8 characters, with a number).";
    case "auth/too-many-requests":
      return "Too many attempts. Wait a few minutes and try again.";
    case "auth/network-request-failed":
      return "You're offline or the connection dropped. Check your internet and try again.";
    case "auth/user-disabled":
      return "This account has been disabled. Contact support.";
    default:
      return fallback;
  }
}

/** Nigerian mobile number -> E.164 (+234...). Accepts 080..., 80..., 23480..., +23480... */
export function toE164Nigeria(input: string): string | null {
  const digits = input.replace(/\D/g, "");
  let national = digits;
  if (national.startsWith("234")) national = national.slice(3);
  if (national.startsWith("0")) national = national.slice(1);
  if (!/^[789][01]\d{8}$/.test(national)) return null;
  return `+234${national}`;
}

export const PASSWORD_RULES = [
  { id: "length", label: "At least 8 characters", test: (p: string) => p.length >= 8 },
  { id: "number", label: "A number", test: (p: string) => /\d/.test(p) },
  { id: "letter", label: "A letter", test: (p: string) => /[A-Za-z]/.test(p) },
];

/** The Firebase error code on a caught error, if any. */
export const errorCode = (err: unknown): string | undefined => (err as { code?: string } | null)?.code;
