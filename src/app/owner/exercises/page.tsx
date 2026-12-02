import type { Metadata } from "next";
import { ExerciseLibrary } from "@/features/exercises";

export const metadata: Metadata = { title: "Exercise library" };

export default function ExercisesPage() {
  return <ExerciseLibrary />;
}
