/** Numbers shown beside the member's attendance calendar. Pure, so it is easy to test and reuse. */
export type CalendarStats = {
  count: number;
  /** Percent of days so far this month with a visit */
  rate: number;
  currentStreak: number;
  bestStreak: number;
  /** Visits per week so far, one decimal */
  weeklyAverage: number;
  lastVisit: number | null;
  weeks: { label: string; value: number; current: boolean }[];
};

export function calendarStats(visits: number[], today: number, daysInMonth: number): CalendarStats {
  const set = new Set(visits.filter((d) => d <= today));
  let best = 0;
  let run = 0;
  for (let d = 1; d <= today; d++) {
    run = set.has(d) ? run + 1 : 0;
    best = Math.max(best, run);
  }
  let current = 0;
  for (let d = set.has(today) ? today : today - 1; d >= 1 && set.has(d); d--) current++;

  const weeks = [];
  for (let start = 1; start <= daysInMonth; start += 7) {
    const end = Math.min(start + 6, daysInMonth);
    weeks.push({
      label: `${start}-${end}`,
      value: [...set].filter((d) => d >= start && d <= end).length,
      current: today >= start && today <= end,
    });
  }
  return {
    count: set.size,
    rate: today > 0 ? Math.round((set.size / today) * 100) : 0,
    currentStreak: current,
    bestStreak: best,
    weeklyAverage: today > 0 ? Math.round((set.size / (today / 7)) * 10) / 10 : 0,
    lastVisit: set.size ? Math.max(...set) : null,
    weeks,
  };
}
