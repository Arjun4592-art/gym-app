import type { Metadata } from "next";
import { getPlanSummaries, PlanList } from "@/features/membership-plans";

export const metadata: Metadata = { title: "Plans and fees" };

export default async function MembershipPlansPage() {
  return <PlanList initial={await getPlanSummaries()} />;
}
