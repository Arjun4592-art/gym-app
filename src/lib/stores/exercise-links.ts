import { createLocalStore } from "@/lib/local-store";

const store = createLocalStore<Record<string, string>>("gym-sample.exercise-links.v1", {});

/** Video links (YouTube or a direct file) the owner pasted for exercises, keyed by exercise id. */
export const useExerciseLinks = store.use;
export const exerciseLinkActions = {
  set(exerciseId: string, url: string) {
    store.set({ ...store.getSnapshot(), [exerciseId]: url });
  },
  remove(exerciseId: string) {
    const next = { ...store.getSnapshot() };
    delete next[exerciseId];
    store.set(next);
  },
};
