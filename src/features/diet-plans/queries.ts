import { dietPlans, getDietPlan } from "@/data/sample-diets";
import { members, statusOf } from "@/data/sample-db";
import { gymSettings } from "@/data/sample-gym-extras";
import type { AssignOption } from "@/components/common/assign-member-dialog";
import type { DietPlan } from "@/types/content";

export async function getDietPlanList(): Promise<DietPlan[]> {
  return dietPlans;
}

export const getDietPlanIds = () => dietPlans.map((p) => p.id);

export async function getDietPlanDetail(id: string) {
  const plan = getDietPlan(id);
  return plan ? { plan, floor: gymSettings.calorieFloor } : null;
}

export async function getDietAssignOptions(): Promise<AssignOption[]> {
  return members.filter((m) => statusOf(m).status !== "expired").map((m) => ({ id: m.id, name: m.name, under18: m.age < 18 }));
}
