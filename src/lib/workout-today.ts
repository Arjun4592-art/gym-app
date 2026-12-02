import type { PlanDay, WorkoutLog, WorkoutPlan } from "@/types/content";
import { daysBetween } from "./dates";

export type TodayWorkout = {
  index: number;
  day: PlanDay;
  /** True when today's slot is a rest day and the member has not chosen to train anyway. */
  isRest: boolean;
  /** The next day of the plan that has exercises. Shown on rest days and used by "Train anyway". */
  nextTrainingIndex: number;
};

const nextTraining = (plan: WorkoutPlan, from: number) => {
  for (let step = 0; step < plan.days.length; step++) {
    const i = (from + step) % plan.days.length;
    if (!plan.days[i].rest) return i;
  }
  return from;
};

/** ISO weekday: Monday is 1 and Sunday is 7. */
const isoWeekday = (iso: string) => ((new Date(`${iso}T00:00:00Z`).getUTCDay() + 6) % 7) + 1;

/**
 * Decides which day of the plan to show today (03-database-structure.md, section 4).
 * Rotation plans move on only when a workout is finished, ended early or skipped. Not opening the app changes nothing.
 * Weekday plans follow the calendar. Logs are newest first.
 */
export function resolveToday(plan: WorkoutPlan, logs: WorkoutLog[], today: string): TodayWorkout {
  if (plan.mode === "weekday") {
    const index = Math.max(0, plan.days.findIndex((d) => d.weekday === isoWeekday(today)));
    return { index, day: plan.days[index], isRest: !!plan.days[index].rest, nextTrainingIndex: nextTraining(plan, index) };
  }
  const last = logs[0];
  const lastIndex = last ? plan.days.findIndex((d) => d.name.en === last.dayName.en) : -1;
  let index = (lastIndex + 1) % plan.days.length;
  // A rest day that has already passed on the calendar is used up, so the plan moves on.
  if (plan.days[index].rest && last && daysBetween(last.date, today) >= 2) index = nextTraining(plan, index);
  return { index, day: plan.days[index], isRest: !!plan.days[index].rest, nextTrainingIndex: nextTraining(plan, index) };
}
