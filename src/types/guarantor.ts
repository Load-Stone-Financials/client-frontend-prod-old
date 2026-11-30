/** A guarantor as the API returns it (GET /sureties). */
export type GuarantorStatus = "pending" | "accepted" | "rejected";

export type Guarantor = {
  _id: string;
  title?: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  relationship?: string;
  status: GuarantorStatus;
  createdAt?: string;
  // Filled in by the guarantor when they accept.
  address?: string;
  city?: string;
  state?: string;
  country?: string;
  occupation?: string;
  company?: string;
  roleInCompany?: string;
};

export type NewGuarantor = {
  title: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  relationship?: string;
};

export const guarantorName = (g: Pick<Guarantor, "title" | "firstName" | "lastName">) =>
  [g.title, g.firstName, g.lastName].filter(Boolean).join(" ");

export const GUARANTOR_STATUS: Record<GuarantorStatus, { label: string; className: string }> = {
  pending: { label: "Waiting for them", className: "bg-yellow-100 text-yellow-800" },
  accepted: { label: "Accepted", className: "bg-green-100 text-green-800" },
  rejected: { label: "Declined", className: "bg-red-100 text-red-800" },
};
