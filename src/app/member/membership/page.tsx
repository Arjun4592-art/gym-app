import type { Metadata } from "next";
import { getMemberAccount, MembershipView } from "@/features/member-account";

export const metadata: Metadata = { title: "Membership" };

export default async function MembershipPage() {
  return <MembershipView data={await getMemberAccount()} />;
}
