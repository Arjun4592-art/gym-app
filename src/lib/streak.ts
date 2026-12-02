/** Consecutive visit days ending today. If today has no visit yet, the streak still counts through yesterday. */
export function currentStreak(visits: number[], today: number) {
  const days = new Set(visits.filter((d) => d <= today));
  let day = days.has(today) ? today : today - 1;
  let count = 0;
  while (day >= 1 && days.has(day)) {
    count++;
    day--;
  }
  return count;
}

/** Picks the encouragement message tier for a streak length. */
export function streakTier(streak: number): 0 | 1 | 3 | 7 | 30 | 100 {
  if (streak >= 100) return 100;
  if (streak >= 30) return 30;
  if (streak >= 7) return 7;
  if (streak >= 3) return 3;
  return streak >= 1 ? 1 : 0;
}
