import { getMemberContext } from "@/data/sample-member";
import type { ProgressEntry } from "@/types/content";

export async function getMemberProgress(): Promise<ProgressEntry[]> {
  return [...getMemberContext().progress].sort((a, b) => a.date.localeCompare(b.date));
}
