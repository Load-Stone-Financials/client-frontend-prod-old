import { signOut } from "firebase/auth";
import { auth } from "@/firebase/Firebase";
import { authStore } from "@/mobx_stores/RootStore";

// Same key as CookieConsentBanner: the cookie choice belongs to the browser,
// not the account, so it survives signing out.
const COOKIE_CHOICE_KEY = "cookie-consent";

/**
 * Signs the borrower out of this browser: Firebase session, saved tokens and
 * cached data. Storage is cleared even if Firebase can't be reached.
 */
export async function signOutUser() {
  authStore.setUserNotAuthenticated();
  try {
    await signOut(auth);
  } finally {
    const cookieChoice = window.localStorage.getItem(COOKIE_CHOICE_KEY);
    window.sessionStorage.clear();
    window.localStorage.clear();
    if (cookieChoice) window.localStorage.setItem(COOKIE_CHOICE_KEY, cookieChoice);
    if ("caches" in window) {
      caches.keys().then((names) => names.forEach((n) => caches.delete(n))).catch(() => undefined);
    }
  }
}
