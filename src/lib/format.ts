export function formatNaira(n: number) {
  return `₦${n.toLocaleString("en-NG")}`;
}

export const onlyDigits = (v: string, max?: number) => {
  const d = v.replace(/\D/g, "");
  return max ? d.slice(0, max) : d;
};

/** "1500000" -> "1,500,000" while the user types an amount. */
export const formatAmountInput = (v: string) => {
  const d = v.replace(/[^\d]/g, "");
  return d ? Number(d).toLocaleString("en-NG") : "";
};

export const formatDate = (value: string | null | undefined) =>
  value ? new Date(value).toLocaleDateString("en-NG", { day: "numeric", month: "short", year: "numeric" }) : "—";

/** "Due 3 Jan 2027" or "Overdue since 3 Jan 2027". */
export function dueLabel(dueDate: string | null, overdue: boolean) {
  if (!dueDate) return "";
  const d = formatDate(dueDate);
  return overdue ? `Overdue since ${d}` : `Due ${d}`;
}

/** "visa" -> "Visa", "mastercard" -> "Mastercard". */
export const cardBrand = (brand?: string | null) => (brand ? brand.charAt(0).toUpperCase() + brand.slice(1) : "Card");
