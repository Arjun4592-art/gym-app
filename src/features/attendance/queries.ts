import { members, sampleCheckInTime, statusOf, typicalDayByHour } from "@/data/sample-db";
import type { MemberStatus } from "@/types/gym";

export type RosterEntry = {
  id: string;
  name: string;
  phone: string;
  status: MemberStatus;
  /** HH:mm when the member has already checked in today. */
  checkedInAt?: string;
};

export type AttendanceData = {
  roster: RosterEntry[];
  stats: { today: number; week: number; average: number };
  hours: { hour: number; count: number }[];
};

export async function getAttendanceData(): Promise<AttendanceData> {
  const roster = members.map((m) => ({
    id: m.id,
    name: m.name,
    phone: m.phone,
    status: statusOf(m).status,
    checkedInAt: m.visits.includes(28) ? sampleCheckInTime(m.id) : undefined,
  }));
  const week = members.reduce((sum, m) => sum + m.visits.filter((d) => d >= 22).length, 0);
  return {
    hours: typicalDayByHour(Math.round(week / 7)),
    roster,
    stats: { today: roster.filter((r) => r.checkedInAt).length, week, average: Math.round(week / 7) },
  };
}
