import type { Metadata } from "next";
import { sampleCalendar } from "@/data/sample-gym";
import { MembersHeader } from "@/features/members/components/members-header";
import { getMemberInsights, getMemberRows, MemberInsightsRow, MemberList } from "@/features/members";

export const metadata: Metadata = { title: "Members" };

export default async function MembersPage() {
  const [rows, insights] = await Promise.all([getMemberRows(), getMemberInsights()]);
  const active = rows.filter((m) => m.status === "active" || m.status === "expiring").length;
  const expiring = rows.filter((m) => m.status === "expiring").length;
  return (
    <div className="flex flex-col gap-8">
      <MembersHeader active={active} expiring={expiring} />
      <MemberInsightsRow insights={insights} />
      <MemberList rows={rows} calendar={sampleCalendar} />
    </div>
  );
}
