import { useEffect, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import { api, apiErrorMessage } from "@/lib/api";
import { formatDate, formatNaira } from "@/lib/format";
import { FormAlert } from "../onboarding/fields";
import { SUPPORT_EMAIL, type BorrowerProfile } from "@/types/profile";

function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-xl border border-gray-100 p-4 sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-4">
        <h2 className="text-base font-bold text-gray-900">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Rows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <dl className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt className="text-xs font-medium text-gray-500">{label}</dt>
          <dd className="mt-0.5 break-words text-sm font-semibold text-gray-900">{value || "—"}</dd>
        </div>
      ))}
    </dl>
  );
}

const EditLink = ({ to, children }: { to: string; children: ReactNode }) => (
  <Link to={to} className="whitespace-nowrap text-sm font-semibold text-brand-purple hover:underline">
    {children}
  </Link>
);

export default function ProfileSection() {
  const [profile, setProfile] = useState<BorrowerProfile | null>(null);
  const [error, setError] = useState("");

  const fetchProfile = () =>
    api
      .get<{ data: BorrowerProfile }>("/onboarding/profile")
      .then((r) => setProfile(r.data.data))
      .catch((e) => setError(apiErrorMessage(e, "We couldn't load your profile.")));
  useEffect(() => {
    fetchProfile();
  }, []);
  const load = () => {
    setError("");
    fetchProfile();
  };

  if (error) {
    return (
      <div className="space-y-3">
        <FormAlert>{error}</FormAlert>
        <button type="button" onClick={load} className="btn primary-btn btn-md">
          Try again
        </button>
      </div>
    );
  }
  if (!profile) {
    return (
      <div aria-busy="true" className="space-y-4">
        <Skeleton height={140} />
        <Skeleton height={140} />
      </div>
    );
  }

  const p = profile.personal;
  const b = profile.business;
  const fullName = [p.firstName, p.middleName, p.lastName].filter(Boolean).join(" ");

  return (
    <div className="space-y-4">
      <Section title="Personal details">
        <Rows
          rows={[
            ["Full name", fullName],
            ["Email", p.email],
            ["Phone", p.phoneNumber],
            ["Date of birth", p.dateOfBirth ? formatDate(p.dateOfBirth) : null],
            ["Gender", p.gender],
            ["BVN", p.bvn],
            ["NIN", p.nin],
            ["Customer ID", p.customerId],
          ]}
        />
        <p className="mt-4 text-xs text-gray-500">
          Your name and date of birth come from your BVN. If something is wrong, email{" "}
          <a href={`mailto:${SUPPORT_EMAIL}?subject=Correct my details`} className="font-semibold text-brand-purple underline">
            {SUPPORT_EMAIL}
          </a>
          .
        </p>
      </Section>

      <Section title="Business" action={<EditLink to="/dashboard/onboarding?step=business">{b ? "Edit" : "Add"}</EditLink>}>
        {b ? (
          <Rows
            rows={[
              ["Business name", b.businessName],
              ["Business type", b.businessType],
              ["Industry", b.industry],
              ["Address", [b.businessAddress, b.city, b.state].filter(Boolean).join(", ")],
              ["Average monthly sales", b.monthlySales != null ? formatNaira(b.monthlySales) : null],
              ["Time in business", b.businessDuration],
            ]}
          />
        ) : (
          <p className="text-sm text-gray-600">You haven't added your business yet.</p>
        )}
      </Section>

      <Section
        title="Payout account"
        action={<EditLink to="/dashboard/onboarding?step=bankAccount">{profile.bankAccount ? "Change" : "Add"}</EditLink>}
      >
        {profile.bankAccount ? (
          <Rows
            rows={[
              ["Bank", profile.bankAccount.bankName],
              ["Account number", profile.bankAccount.accountNumber],
              ["Account name", profile.bankAccount.accountName],
            ]}
          />
        ) : (
          <p className="text-sm text-gray-600">Add the bank account we pay your loans into.</p>
        )}
      </Section>

      <Section title="ID and selfie" action={<EditLink to="/dashboard/onboarding?step=identity">Update</EditLink>}>
        <Rows
          rows={[
            ["ID document", profile.identity.idUploaded ? `${profile.identity.idType ?? "ID"} uploaded` : "Not uploaded"],
            ["Selfie", profile.identity.selfieVerified ? "Verified" : "Not verified"],
          ]}
        />
      </Section>

      <Section title="Agreements">
        <Rows
          rows={[
            [
              "Terms and Conditions",
              profile.agreements.terms ? `Accepted ${formatDate(profile.agreements.terms.acceptedAt)}` : "Not accepted",
            ],
            [
              "Privacy Policy",
              profile.agreements.privacy ? `Accepted ${formatDate(profile.agreements.privacy.acceptedAt)}` : "Not accepted",
            ],
          ]}
        />
        <p className="mt-4 flex gap-4 text-sm">
          <Link to="/T&C" className="font-semibold text-brand-purple hover:underline">
            Read the Terms
          </Link>
          <Link to="/privacy-policy" className="font-semibold text-brand-purple hover:underline">
            Read the Privacy Policy
          </Link>
        </p>
      </Section>
    </div>
  );
}
