import type { Metadata } from "next";
import { workoutPlans } from "@/data/sample-workouts";
import { getAssignedCounts, getAssignOptions, getWorkoutPlanIds, WorkoutPlanDetail } from "@/features/workout-plans";

export async function generateStaticParams() {
  return getWorkoutPlanIds().map((id) => ({ id }));
}

export async function generateMetadata(props: PageProps<"/owner/workout-plans/[id]">): Promise<Metadata> {
  const { id } = await props.params;
  return { title: workoutPlans.find((p) => p.id === id)?.name.en ?? "Workout plan" };
}

/** Plans created in the browser have ids the server does not know, so the page never calls notFound() itself. */
export default async function WorkoutPlanPage(props: PageProps<"/owner/workout-plans/[id]">) {
  const { id } = await props.params;
  return <WorkoutPlanDetail id={id} options={await getAssignOptions()} assignedCounts={await getAssignedCounts()} />;
}
