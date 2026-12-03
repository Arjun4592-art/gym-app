"use client";

import { useMemo, useState } from "react";
import { toast } from "@/components/ui/toast";
import { StatCard } from "@/components/common/stat-card";
import { CalendarIcon, ChartIcon, ClockIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { useCheckIns } from "@/lib/stores/checkins";
import { riseStyle } from "@/lib/motion";
import type { AttendanceData } from "../queries";
import { AppCheckinsCard } from "./app-checkins-card";
import { AttendanceList } from "./attendance-list";
import { MarkAttendanceForm } from "./mark-attendance-form";
import { PeakHoursCard } from "./peak-hours-card";

const nowLabel = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};

/** Holds the roster so the search form and today's list stay in step. */
export function AttendanceDesk({ data }: { data: AttendanceData }) {
  const t = useT();
  const [desk, setDesk] = useState(data.roster);
  const appCheckIns = useCheckIns();

  // Members who checked in from their phone count as present too. Their time comes from the phone check-in.
  const roster = useMemo(
    () =>
      desk.map((r) => {
        const app = appCheckIns.find((c) => c.memberId === r.id);
        return app && !r.checkedInAt ? { ...r, checkedInAt: new Date(app.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false }) } : r;
      }),
    [desk, appCheckIns],
  );

  function checkIn(id: string) {
    const entry = roster.find((r) => r.id === id);
    if (!entry || entry.checkedInAt) return;
    setDesk((list) => list.map((r) => (r.id === id ? { ...r, checkedInAt: nowLabel() } : r)));
    toast(t("attendance.done", { name: entry.name }));
  }

  const today = roster.filter((r) => r.checkedInAt).sort((a, b) => b.checkedInAt!.localeCompare(a.checkedInAt!));

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
        <StatCard style={riseStyle(0)} label={t("attendance.statToday")} value={today.length} icon={<ClockIcon size={20} />} iconClassName="bg-success-bg text-success" />
        <StatCard style={riseStyle(1)} label={t("attendance.statWeek")} value={data.stats.week} icon={<CalendarIcon size={20} />} />
        <StatCard style={riseStyle(2)} label={t("attendance.statAverage")} value={data.stats.average} icon={<ChartIcon size={20} />} />
      </div>
      <PeakHoursCard hours={data.hours} />
      <AppCheckinsCard />
      <div className="grid items-start gap-4 md:gap-6 lg:grid-cols-2">
        <MarkAttendanceForm roster={roster} onCheckIn={checkIn} />
        <AttendanceList entries={today} />
      </div>
    </div>
  );
}
