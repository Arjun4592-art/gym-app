// All formatting uses en-IN for both languages (lakh-style numbers, DD/MM/YYYY dates).
const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});
const num = new Intl.NumberFormat("en-IN");
const dateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
const shortDateFmt = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "short",
  timeZone: "UTC",
});

export const formatInr = (value: number) => inr.format(value);
export const formatNumber = (value: number) => num.format(value);

/** Accepts a YYYY-MM-DD string. Parsed and printed in UTC so server and browser always agree. */
export const formatDate = (iso: string) => dateFmt.format(new Date(`${iso}T00:00:00Z`));
export const formatShortDate = (iso: string) => shortDateFmt.format(new Date(`${iso}T00:00:00Z`));

export function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
  return (first + last).toUpperCase();
}
