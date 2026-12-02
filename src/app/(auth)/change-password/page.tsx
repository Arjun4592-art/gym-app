import type { Metadata } from "next";
import { ChangePasswordForm } from "@/features/auth";

export const metadata: Metadata = { title: "Set a new password" };

export default function Page() {
  return <ChangePasswordForm />;
}
