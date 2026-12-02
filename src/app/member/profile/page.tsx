import type { Metadata } from "next";
import { getMemberAccount, ProfileView } from "@/features/member-account";

export const metadata: Metadata = { title: "Profile" };

export default async function MemberProfilePage() {
  return <ProfileView data={await getMemberAccount()} />;
}
