import { gymSettings } from "@/data/sample-gym-extras";
import type { GymSettings } from "@/types/content";

export async function getGymSettings(): Promise<GymSettings> {
  return gymSettings;
}
