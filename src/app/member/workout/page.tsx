import type { Metadata } from "next";
import { getMemberWorkout, WorkoutGuide } from "@/features/member-workout";

export const metadata: Metadata = { title: "Today's workout" };

export default async function MemberWorkoutPage() {
  return <WorkoutGuide data={await getMemberWorkout()} />;
}
