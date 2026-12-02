import type { Metadata } from "next";
import { DietPlanList, getDietPlanList } from "@/features/diet-plans";

export const metadata: Metadata = { title: "Diet plans" };

export default async function DietPlansPage() {
  return <DietPlanList plans={await getDietPlanList()} />;
}
