import { announcements } from "@/data/sample-gym-extras";
import type { Announcement } from "@/types/content";

export async function getAnnouncements(): Promise<Announcement[]> {
  return [...announcements].sort((a, b) => Number(b.pinned) - Number(a.pinned) || b.date.localeCompare(a.date));
}
