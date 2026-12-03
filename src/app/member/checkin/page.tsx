import type { Metadata } from "next";
import { CheckinFlow, getCheckinContext } from "@/features/member-checkin";

export const metadata: Metadata = { title: "Check in" };

export default async function MemberCheckinPage() {
  return <CheckinFlow {...await getCheckinContext()} />;
}
