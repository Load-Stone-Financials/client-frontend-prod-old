import { FileText } from "lucide-react";
import LegalPageLayout from "../_shared/LegalPageLayout";

export default function TermsandCondition() {
  return (
    <LegalPageLayout
      icon={FileText}
      title="Terms and conditions"
      intro="The terms that govern your use of Loadstone’s website and services."
      toc={[{ id: "request-a-copy", label: "Request a copy" }]}
    >
      <title>Terms and conditions · Loadstone</title>
      <h2 id="request-a-copy" className="font-display text-2xl font-bold text-brand-ink">
        Request a copy
      </h2>
      <p className="mt-4 text-lg leading-relaxed text-brand-body">
        We’re updating this page. To receive the current terms and conditions, email{" "}
        <a href="mailto:info@loadstonefinancials.com" className="font-semibold text-brand-purple underline underline-offset-4">
          info@loadstonefinancials.com
        </a>{" "}
        and our team will send them to you.
      </p>
    </LegalPageLayout>
  );
}
