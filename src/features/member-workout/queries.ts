import { getExercise } from "@/data/sample-exercises";
import { getMemberContext } from "@/data/sample-member";
import { daysBetween } from "@/lib/dates";
import { resolveToday } from "@/lib/workout-today";
import type { BodyPart, Exercise, L, PlanDay, WorkoutLog } from "@/types/content";

export type DayView = {
  name: L;
  bodyParts: BodyPart[];
  exercises: { exercise: Exercise; sets: number; reps: string; restSec: number }[];
  /** Exercises left out because they are drafts or the owner removed them for this member. */
  hiddenCount: number;
};

export type MemberWorkoutData = {
  firstName: string;
  /** Used for the calories-burned estimate. */
  weightKg: number;
  /** The member's own id and today's body parts, for the gym-time picker. */
  memberId: string;
  hasPlan: boolean;
  canLog: boolean;
  isRest: boolean;
  today: DayView | null;
  /** The next training day, used on rest days and by "Train anyway". */
  alternative: DayView | null;
  recent: { part: BodyPart; daysAgo: number | null }[];
};

/** Members only see reviewed exercises, and never ones the owner marked "avoid" for them. */
function viewOf(day: PlanDay, avoid: string[]): DayView {
  const all = day.exercises.map((x) => ({ ...x, exercise: getExercise(x.exerciseId) })).filter((x): x is typeof x & { exercise: Exercise } => !!x.exercise);
  const visible = all.filter((x) => x.exercise.status === "reviewed" && !avoid.includes(x.exercise.id));
  return {
    name: day.name,
    bodyParts: day.bodyParts,
    exercises: visible.map(({ exercise, sets, reps, restSec }) => ({ exercise, sets, reps, restSec })),
    hiddenCount: all.length - visible.length,
  };
}

export async function getMemberWorkout(): Promise<MemberWorkoutData> {
  const ctx = getMemberContext();
  const plan = ctx.workoutPlan;
  const canLog = ctx.status !== "expired";
  if (!plan) return { firstName: ctx.firstName, weightKg: ctx.member.weightKg, memberId: ctx.member.id, hasPlan: false, canLog, isRest: false, today: null, alternative: null, recent: [] };
  const today = resolveToday(plan, ctx.logs, ctx.today);
  const parts = [...new Set(plan.days.flatMap((d) => d.bodyParts))];
  const recent = parts.map((part) => {
    const hit = ctx.logs.find((l) => l.status !== "skipped" && l.bodyParts.includes(part) && daysBetween(l.date, ctx.today) <= 7);
    return { part, daysAgo: hit ? daysBetween(hit.date, ctx.today) : null };
  });
  return {
    firstName: ctx.firstName,
    weightKg: ctx.member.weightKg,
    memberId: ctx.member.id,
    hasPlan: true,
    canLog,
    isRest: today.isRest,
    today: viewOf(today.day, ctx.avoidIds),
    alternative: today.isRest ? viewOf(plan.days[today.nextTrainingIndex], ctx.avoidIds) : null,
    recent,
  };
}

export type HistoryData = { logs: (WorkoutLog & { rows: { name: string; sets: { kg: number; reps: number }[] }[] })[]; counts: Record<WorkoutLog["status"], number> };

export async function getWorkoutHistory(): Promise<HistoryData> {
  const { logs } = getMemberContext();
  const counts = { completed: 0, partial: 0, skipped: 0 };
  for (const l of logs) counts[l.status]++;
  return { counts, logs: logs.map((l) => ({ ...l, rows: l.exercises.map((e) => ({ name: getExercise(e.exerciseId)?.name ?? e.exerciseId, sets: e.sets })) })) };
}
