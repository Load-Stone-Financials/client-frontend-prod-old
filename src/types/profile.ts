/** GET /onboarding/profile: what the borrower sees in Settings. */
export interface BorrowerProfile {
  personal: {
    firstName: string | null;
    middleName: string | null;
    lastName: string | null;
    email: string | null;
    phoneNumber: string | null;
    gender: string | null;
    dateOfBirth: string | null;
    /** Masked, e.g. "•••••••0001", or "On file". */
    bvn: string | null;
    nin: string | null;
    customerId: string | null;
    memberSince: string | null;
  };
  business: {
    businessName: string;
    businessType: string | null;
    industry: string | null;
    businessAddress: string | null;
    city: string | null;
    state: string | null;
    monthlySales: number | null;
    businessDuration: string | null;
  } | null;
  bankAccount: {
    bankName: string;
    accountNumber: string;
    accountName: string;
  } | null;
  identity: {
    idType: string | null;
    idUploaded: boolean;
    selfieVerified: boolean;
  };
  agreements: {
    terms: { version: string; acceptedAt: string } | null;
    privacy: { version: string; acceptedAt: string } | null;
  };
}

export const SUPPORT_EMAIL = "info@loadstonefinancials.com";
