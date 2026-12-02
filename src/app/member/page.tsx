import type { Metadata } from "next";
import { getMemberHome, MemberHome } from "@/features/member-home";

export const metadata: Metadata = { title: "Home" };

export default async function MemberHomePage() {
  return <MemberHome data={await getMemberHome()} />;
}
