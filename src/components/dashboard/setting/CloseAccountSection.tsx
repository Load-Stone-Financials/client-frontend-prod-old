import { SUPPORT_EMAIL } from "@/types/profile";

/**
 * Closing an account needs a person to check there's nothing owed, and
 * lenders must keep some records after closure, so this is a request to
 * support rather than an instant delete.
 */
export default function CloseAccountSection() {
  const subject = encodeURIComponent("Close my Loadstone account");
  const body = encodeURIComponent(
    "Hello Loadstone,\n\nPlease close my account.\n\nRegistered email: \nReason (optional): \n\nThank you.",
  );
  return (
    <div className="max-w-xl space-y-4">
      <h2 className="text-base font-bold text-gray-900">Close your account</h2>
      <p className="text-sm text-gray-700">
        Email us from the address you signed up with and we'll close your account. We'll reply to confirm.
      </p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-gray-700">
        <li>Any loan must be fully repaid first.</li>
        <li>You won't be able to sign in or request loans afterwards.</li>
        <li>We keep some records, such as loan and payment history, for as long as the law requires. See our Privacy Policy.</li>
      </ul>
      <a href={`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`} className="btn primary-btn btn-md">
        Email us to close my account
      </a>
    </div>
  );
}
