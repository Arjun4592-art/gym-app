import { members, statusOf } from "@/data/sample-db";
import type { AssignOption } from "@/components/common/assign-member-dialog";
import { workoutPlans } from "@/data/sample-workouts";

export const getWorkoutPlanIds = () => workoutPlans.map((p) => p.id);

export async function getAssignOptions(): Promise<AssignOption[]> {
  return members.filter((m) => statusOf(m).status !== "expired").map((m) => ({ id: m.id, name: m.name, under18: m.age < 18 }));
}

/** How many members use each plan, keyed by the plan's English name (that is how members point to a plan). */
export async function getAssignedCounts(): Promise<Record<string, number>> {
  const counts: Record<string, number> = {};
  for (const m of members) if (m.workoutPlan) counts[m.workoutPlan] = (counts[m.workoutPlan] ?? 0) + 1;
  return counts;
}
