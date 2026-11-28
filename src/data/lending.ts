// Option lists for the onboarding and loan forms. Values must match the
// backend enums exactly (loan-details/enums/organization.enum.ts and
// loans/types/loan.type.ts) - labels can be friendlier.

export const businessTypeOptions = [
  { value: "Sole Proprietorship", label: "Sole proprietorship / business name" },
  { value: "Private Limited Company", label: "Private limited company (Ltd)" },
  { value: "Public Limited Company", label: "Public limited company (PLC)" },
  { value: "Public Company Limited by Guarantee", label: "Company limited by guarantee" },
  { value: "Private Unlimited Company", label: "Private unlimited company" },
  { value: "Others", label: "Other / not registered" },
];

export const industryOptions = [
  "General merchandise", "Fashion", "Food and Beverages", "Agriculture", "Autos",
  "Beauty products", "Electronics", "House Appliances", "Furniture and Fittings",
  "Health and Pharma Products", "Industrial goods", "Office Supplies",
  "Packaging and Plastics", "Personal Care", "Logistics", "Education",
  "Consulting Services", "Professional Services", "Technology Services",
  "Home Services", "Media and Entertainment", "Utility Services",
  "Agency Banking", "Others",
].map((v) => ({ value: v, label: v }));

export const businessDurationOptions = [
  { value: "0-1 years", label: "Less than 1 year" },
  { value: "1-3 years", label: "1 – 3 years" },
  { value: "3-5 years", label: "3 – 5 years" },
  { value: "5-10 years", label: "5 – 10 years" },
  { value: "10+ years", label: "More than 10 years" },
];

export const idTypeOptions = [
  { value: "NIN", label: "NIN slip / NIN card" },
  { value: "National ID", label: "National ID card" },
  { value: "Drivers License", label: "Driver's licence" },
  { value: "International Passport", label: "International passport" },
  { value: "Voters Card", label: "Voter's card" },
];

export const loanReasonOptions = [
  "Purchase Inventory", "Working Capital Financing", "Pay Suppliers",
  "General Working Capital", "Purchase Order", "Purchase Equipment",
  "Pay Salary", "Make a Supply", "Discount an Invoice", "Other",
].map((v) => ({ value: v, label: v }));

export const nigerianStates = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT", "Gombe", "Imo",
  "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos", "Nasarawa",
  "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto", "Taraba",
  "Yobe", "Zamfara",
];
