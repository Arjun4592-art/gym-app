import type { Metadata } from "next";
import { LegalPage } from "@/components/layouts/legal-page";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPolicyPage() {
  return <LegalPage kind="privacy" />;
}
