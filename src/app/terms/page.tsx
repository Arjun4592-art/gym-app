import type { Metadata } from "next";
import { LegalPage } from "@/components/layouts/legal-page";

export const metadata: Metadata = { title: "Terms of use" };

export default function TermsPage() {
  return <LegalPage kind="terms" />;
}
