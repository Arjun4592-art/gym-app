import { riseStyle } from "@/lib/motion";
import type { CalendarConfig } from "@/data/sample-gym";
import type { MemberProfile } from "../types";
import { AssignedPlansCard } from "./assigned-plans-card";
import { AttendanceSnapshot } from "./attendance-snapshot";
import { GuardianCard } from "./guardian-card";
import { HealthDeclarationCard } from "./health-declaration-card";
import { MemberDetailsCard } from "./member-details-card";
import { MemberFeesCard } from "./member-fees-card";
import { MembershipCard } from "./membership-card";

/** Everything about the member on one screen: money and attendance first, then details. */
export function MemberOverviewTab({ member, calendar }: { member: MemberProfile; calendar: CalendarConfig }) {
  return (
    <div className="grid items-start gap-4 md:gap-6 lg:grid-cols-2">
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="rise" style={riseStyle(0)}><MemberFeesCard planPrice={member.planPrice} startDate={member.startDate} feesDue={member.feesDue} payments={member.payments} /></div>
        <div className="rise" style={riseStyle(2)}><MemberDetailsCard {...member} /></div>
        <div className="rise" style={riseStyle(4)}><MembershipCard {...member} /></div>
      </div>
      <div className="flex flex-col gap-4 md:gap-6">
        <div className="rise" style={riseStyle(1)}><AttendanceSnapshot calendar={calendar} visits={member.visits} /></div>
        <div className="rise" style={riseStyle(3)}><AssignedPlansCard {...member} /></div>
        <div className="rise" style={riseStyle(5)}><HealthDeclarationCard note={member.healthNote} /></div>
        {member.guardian && <div className="rise" style={riseStyle(6)}><GuardianCard guardian={member.guardian} /></div>}
      </div>
    </div>
  );
}
