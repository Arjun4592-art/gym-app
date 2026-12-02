import type { Metadata } from "next";
import { sampleOwner } from "@/data/sample-gym";
import {
  AttendanceTrendCard,
  getDashboardData,
  MembershipMixCard,
  OwnerGreeting,
  OwnerHero,
  OwnerSidePanel,
  OwnerStatGrid,
  QuickActions,
  RevealGroup,
  RevenueCard,
  RevealItem,
} from "@/features/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default async function OwnerDashboardPage() {
  const data = await getDashboardData();
  return (
    <RevealGroup className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_360px]">
      <div className="flex min-w-0 flex-col gap-8">
        <RevealItem>
          <OwnerGreeting firstName={sampleOwner.firstName} gymName={sampleOwner.gymName} />
        </RevealItem>
        <RevealItem>
          <OwnerHero
            collected={data.hero.collected}
            newMembers={data.stats.newThisMonth}
            pendingAmount={data.stats.pendingAmount}
            pendingCount={data.stats.pendingCount}
            rings={data.hero.rings}
          />
        </RevealItem>
        <RevealItem>
          <OwnerStatGrid stats={data.stats} sparks={data.sparks} />
        </RevealItem>
        <RevealItem className="grid gap-4 md:gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
          <RevenueCard revenue={data.revenue} />
          <MembershipMixCard mix={data.mix} />
        </RevealItem>
        <RevealItem>
          <QuickActions />
        </RevealItem>
        <RevealItem>
          <AttendanceTrendCard trend={data.trend} />
        </RevealItem>
      </div>
      <RevealItem>
        <OwnerSidePanel data={data} />
      </RevealItem>
    </RevealGroup>
  );
}
