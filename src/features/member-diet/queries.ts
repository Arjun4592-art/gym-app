import { dietTotal } from "@/data/sample-diets";
import { getMemberContext } from "@/data/sample-member";
import type { DietPlan } from "@/types/content";

export type MemberDietData = { plan: DietPlan | null; total: number; showMinorWarning: boolean };

export async function getMemberDiet(): Promise<MemberDietData> {
  const { dietPlan, member } = getMemberContext();
  return { plan: dietPlan ?? null, total: dietPlan ? dietTotal(dietPlan) : 0, showMinorWarning: !!dietPlan && dietPlan.goal === "loseWeight" && member.age < 18 };
}
