import type { Metadata } from "next";
import { PrivacyView } from "@/features/member-account";

export const metadata: Metadata = { title: "Privacy and my data" };

export default function PrivacyPage() {
  return <PrivacyView />;
}
