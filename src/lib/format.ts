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
