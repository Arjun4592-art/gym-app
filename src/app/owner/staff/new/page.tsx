import type { Metadata } from "next";
import { StaffForm, StaffFormHeader } from "@/features/staff";

export const metadata: Metadata = { title: "Add staff" };

export default function NewStaffPage() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      <StaffFormHeader />
      <StaffForm />
    </div>
  );
}
