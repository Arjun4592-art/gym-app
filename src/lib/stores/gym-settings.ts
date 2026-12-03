import { gymSettings as seed } from "@/data/sample-gym-extras";
import { createLocalStore } from "@/lib/local-store";
import type { GymSettings } from "@/types/content";

const store = createLocalStore<GymSettings>("gym-sample.settings.v1", seed);

/** Gym settings as the owner last saved them. Falls back to the sample values. */
export const useGymSettings = store.use;
export const saveGymSettings = (next: GymSettings) => store.set(next);
