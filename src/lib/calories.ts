import type { Equipment } from "@/types/content";

/**
 * Calories burned are an estimate: MET value x body weight (kg) x time in hours.
 * MET values are rounded from the Compendium of Physical Activities for resistance training.
 * A watch or heart-rate strap gives a better number, so the app always shows this as "about".
 */
const MET: Record<Equipment, number> = { barbell: 6, dumbbell: 5, machine: 4.5, cable: 4.5, bodyweight: 5, other: 4 };

/** Seconds spent lifting one rep, on average. */
const SECONDS_PER_REP = 4;

type Input = { equipment: Equipment; weightKg: number; restSec: number; doneReps: number[] };

/** Estimated kcal for the sets finished so far. Each set counts its lifting time plus the rest after it. */
export function exerciseKcal({ equipment, weightKg, restSec, doneReps }: Input) {
  const seconds = doneReps.reduce((sum, reps) => sum + Math.max(reps, 1) * SECONDS_PER_REP + restSec, 0);
  return Math.round((MET[equipment] * weightKg * seconds) / 3600);
}
