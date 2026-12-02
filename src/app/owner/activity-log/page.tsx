import type { Metadata } from "next";
import { ActivityList, getActivityLog } from "@/features/activity-log";

export const metadata: Metadata = { title: "Activity log" };

export default async function ActivityLogPage() {
  return <ActivityList entries={await getActivityLog()} />;
}
