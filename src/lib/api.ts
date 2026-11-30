import axios, { AxiosError } from "axios";
import BaseDirectories from "@/baseDir/baseDirectories";
import { auth } from "@/firebase/Firebase";

/**
 * Shared client for the Loadstone API. Every request carries a fresh
 * Firebase ID token (the SDK refreshes it before it expires), falling back
 * to the token saved at login.
 */
export const api = axios.create({
  baseURL: BaseDirectories.API_BASE_URL,
  timeout: 30_000,
  headers: { accept: "application/json" },
});

api.interceptors.request.use(async (config) => {
  // Wait for Firebase to restore the saved sign-in, so we never send a stale
  // token from an earlier session.
  await auth.authStateReady().catch(() => undefined);
  let token = "";
  try {
    token = (await auth.currentUser?.getIdToken()) ?? "";
  } catch {
    token = "";
  }
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Signed out underneath us (expired session, password changed elsewhere,
// signed out in another tab): go back to the login page instead of showing
// "Forbidden" on every screen.
api.interceptors.response.use(undefined, async (error: AxiosError) => {
  const status = error?.response?.status;
  if ((status === 401 || status === 403) && !auth.currentUser && window.sessionStorage.getItem("userStatus")) {
    const { endExpiredSession } = await import("./session");
    await endExpiredSession();
  }
  return Promise.reject(error);
});

/** Turns any API error into one sentence a user can act on. */
export function apiErrorMessage(error: unknown, fallback = "Something went wrong. Please try again."): string {
  const err = error as AxiosError<{ message?: string | string[] }>;
  if (err?.code === "ECONNABORTED") return "The request timed out. Check your connection and try again.";
  if (err?.response?.status === 429) return "Too many attempts. Please wait a minute and try again.";
  const message = err?.response?.data?.message;
  // The API's default guard message isn't meant for people.
  if (message === "Forbidden resource") return "You don't have access to this. Try signing out and back in.";
  if (Array.isArray(message)) return message[0] ?? fallback;
  if (typeof message === "string" && message.trim()) return message;
  if (!err?.response && err?.message === "Network Error") return "Can't reach Loadstone right now. Check your connection.";
  return fallback;
}
