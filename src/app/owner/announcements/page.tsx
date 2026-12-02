import type { Metadata } from "next";
import { AnnouncementList, getAnnouncements } from "@/features/announcements";

export const metadata: Metadata = { title: "Announcements" };

export default async function AnnouncementsPage() {
  return <AnnouncementList initial={await getAnnouncements()} />;
}
