import type { Metadata } from "next";
import { getWorkoutHistory, HistoryList } from "@/features/member-workout";

export const metadata: Metadata = { title: "Workout history" };

export default async function WorkoutHistoryPage() {
  return <HistoryList data={await getWorkoutHistory()} />;
}
