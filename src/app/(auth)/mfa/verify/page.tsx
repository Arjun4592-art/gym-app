import type { Metadata } from "next";
import { MfaVerifyForm } from "@/features/auth";

export const metadata: Metadata = { title: "Two-step login" };

export default function Page() {
  return <MfaVerifyForm />;
}
