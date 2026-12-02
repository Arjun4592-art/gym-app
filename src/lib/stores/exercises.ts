import { exercises as seed, slug } from "@/data/sample-exercises";
import { createLocalStore } from "@/lib/local-store";
import type { BodyPart, Equipment, Exercise, Level } from "@/types/content";

const store = createLocalStore<Exercise[]>("gym-sample.exercises.v1", seed);

export const useExercises = store.use;

export type NewExercise = { name: string; bodyPart: BodyPart; equipment: Equipment; level: Level };

export const exerciseActions = {
  add(input: NewExercise) {
    const list = store.getSnapshot();
    store.set([{ id: `${slug(input.name)}-${list.length}`, ...input, status: "draft" }, ...list]);
  },
  markReviewed(id: string) {
    store.set(store.getSnapshot().map((e) => (e.id === id ? { ...e, status: "reviewed" } : e)));
  },
};
