import type { Metadata } from "next";
import { SAMPLE_TODAY } from "@/data/sample-db";
import { getPlanOptions, MemberForm } from "@/features/members";
import { MemberFormHeader } from "@/features/members/components/member-form-header";

export const metadata: Metadata = { title: "Add member" };

export default async function NewMemberPage() {
  const plans = await getPlanOptions();
  return (
    <div className="mx-auto flex max-w-3xl flex-col gap-8">
      <MemberFormHeader />
      <MemberForm plans={plans} today={SAMPLE_TODAY} />
    </div>
  );
}
