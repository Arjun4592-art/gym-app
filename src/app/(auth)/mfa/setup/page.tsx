import type { Metadata } from "next";
import { MfaSetupForm } from "@/features/auth";

export const metadata: Metadata = { title: "Set up two-step login" };

export default function Page() {
  return <MfaSetupForm />;
}
