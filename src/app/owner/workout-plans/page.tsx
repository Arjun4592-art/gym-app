import type { Metadata } from "next";
import { getAssignedCounts, WorkoutPlanList } from "@/features/workout-plans";

export const metadata: Metadata = { title: "Workout plans" };

export default async function WorkoutPlansPage() {
  return <WorkoutPlanList assignedCounts={await getAssignedCounts()} />;
}
