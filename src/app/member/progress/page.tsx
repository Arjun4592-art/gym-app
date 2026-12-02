import type { Metadata } from "next";
import { getMemberProgress, ProgressView } from "@/features/member-progress";

export const metadata: Metadata = { title: "Progress" };

export default async function MemberProgressPage() {
  return <ProgressView initial={await getMemberProgress()} />;
}
