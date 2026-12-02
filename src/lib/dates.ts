// Date helpers on plain YYYY-MM-DD strings. Everything is UTC, so server and browser always agree.
const DAY_MS = 86_400_000;
const pad = (n: number) => String(n).padStart(2, "0");

export const toDayNumber = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / DAY_MS;
export const fromDayNumber = (n: number) => new Date(n * DAY_MS).toISOString().slice(0, 10);
export const daysBetween = (fromIso: string, toIso: string) => toDayNumber(toIso) - toDayNumber(fromIso);
export const addDays = (iso: string, days: number) => fromDayNumber(toDayNumber(iso) + days);

/** Adds calendar months, clamping to the last day of a shorter month (31 Jan + 1 month = 28 Feb). */
export function addMonths(iso: string, months: number) {
  const [year, month, day] = iso.split("-").map(Number);
  const total = month - 1 + months;
  const newYear = year + Math.floor(total / 12);
  const newMonth = ((total % 12) + 12) % 12; // stays 0-11 for negative offsets too
  const lastDay = new Date(Date.UTC(newYear, newMonth + 1, 0)).getUTCDate();
  return `${newYear}-${pad(newMonth + 1)}-${pad(Math.min(day, lastDay))}`;
}

export function ageFromDob(dobIso: string, todayIso: string) {
  const [by, bm, bd] = dobIso.split("-").map(Number);
  const [ty, tm, td] = todayIso.split("-").map(Number);
  return ty - by - (tm < bm || (tm === bm && td < bd) ? 1 : 0);
}
