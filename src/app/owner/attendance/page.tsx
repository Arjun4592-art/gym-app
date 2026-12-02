import type { Metadata } from "next";
import { AttendanceHeader } from "@/features/attendance/components/attendance-header";
import { AttendanceDesk, getAttendanceData } from "@/features/attendance";

export const metadata: Metadata = { title: "Attendance" };

export default async function AttendancePage() {
  const data = await getAttendanceData();
  return (
    <div className="flex flex-col gap-8">
      <AttendanceHeader />
      <AttendanceDesk data={data} />
    </div>
  );
}
