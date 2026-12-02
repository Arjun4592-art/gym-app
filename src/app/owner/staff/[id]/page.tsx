import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SAMPLE_TODAY } from "@/data/sample-db";
import { BackToStaff, getStaffIds, getStaffProfile, StaffProfile, StaffProfileSkeleton } from "@/features/staff";

type Params = PageProps<"/owner/staff/[id]">["params"];

export async function generateStaticParams() {
  return getStaffIds().map((id) => ({ id }));
}

export async function generateMetadata(props: PageProps<"/owner/staff/[id]">): Promise<Metadata> {
  const profile = await getStaffProfile((await props.params).id);
  return { title: profile?.name ?? "Staff" };
}

async function StaffContent({ params }: { params: Params }) {
  const profile = await getStaffProfile((await params).id);
  if (!profile) notFound();
  return <StaffProfile profile={profile} today={SAMPLE_TODAY} />;
}

export default function StaffProfilePage(props: PageProps<"/owner/staff/[id]">) {
  return (
    <div className="flex flex-col gap-6">
      <BackToStaff />
      <Suspense fallback={<StaffProfileSkeleton />}>
        <StaffContent params={props.params} />
      </Suspense>
    </div>
  );
}
