import { activityLog } from "@/data/sample-gym-extras";
import type { ActivityEntry } from "@/types/content";

export async function getActivityLog(): Promise<ActivityEntry[]> {
  return activityLog;
}
