import { signOutUser } from "@/lib/signOut";

let ending = false;

/**
 * The Firebase session is gone (expired, revoked, or signed out in another
 * tab) while the app still thought the borrower was signed in. Clear
 * everything and send them to log in again, once.
 */
export async function endExpiredSession() {
  if (ending) return;
  ending = true;
  await signOutUser().catch(() => undefined);
  const back = window.location.pathname.startsWith("/dashboard") ? `&next=${encodeURIComponent(window.location.pathname)}` : "";
  window.location.replace(`/login?session=expired${back}`);
}
