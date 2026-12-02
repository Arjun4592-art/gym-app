import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SAMPLE_TODAY } from "@/data/sample-db";
import { sampleCalendar } from "@/data/sample-gym";
import { AttendanceCalendar } from "@/features/attendance";
import {
  getMemberIds,
  getMemberProfile,
  MemberOverviewTab,
  MemberProfileHeader,
  MemberProfileSkeleton,
  MemberTabs,
} from "@/features/members";
import { BackToMembers } from "@/features/members/components/back-to-members";
import { PaymentHistory } from "@/features/payments";

type Params = PageProps<"/owner/members/[id]">["params"];

export async function generateStaticParams() {
  return getMemberIds().map((id) => ({ id }));
}

export async function generateMetadata(props: PageProps<"/owner/members/[id]">): Promise<Metadata> {
  const member = await getMemberProfile((await props.params).id);
  return { title: member?.name ?? "Member" };
}

/** Reads the route params inside a Suspense boundary, so navigating here can show a skeleton at once. */
async function MemberContent({ params }: { params: Params }) {
  const member = await getMemberProfile((await params).id);
  if (!member) notFound();
  return (
    <>
      <MemberProfileHeader {...member} />
      <MemberTabs
        overview={<MemberOverviewTab member={member} calendar={sampleCalendar} />}
        payments={<PaymentHistory initial={member.payments} today={SAMPLE_TODAY} defaultAmount={member.feesDue || member.planPrice} />}
        attendance={<AttendanceCalendar {...sampleCalendar} visits={member.visits} />}
      />
    </>
  );
}

export default function MemberPage(props: PageProps<"/owner/members/[id]">) {
  return (
    <div className="flex flex-col gap-6">
      <BackToMembers />
      <Suspense fallback={<MemberProfileSkeleton />}>
        <MemberContent params={props.params} />
      </Suspense>
    </div>
  );
}
