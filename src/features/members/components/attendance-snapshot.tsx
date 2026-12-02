"use client";

import { RingGauge } from "@/components/common/ring-gauge";
import { SectionCard } from "@/components/common/section-card";
import { VisitGrid } from "@/components/common/visit-grid";
import { FlameIcon } from "@/components/icons";
import { calendarStats } from "@/lib/calendar-stats";
import { useT } from "@/lib/i18n/locale-provider";
import type { CalendarConfig } from "@/data/sample-gym";

/** A smaller attendance view for the overview tab and side panel: rate, streaks and the month grid. */
export function AttendanceSnapshot({ calendar, visits }: { calendar: CalendarConfig; visits: number[] }) {
  const t = useT();
  const stats = calendarStats(visits, calendar.today, calendar.daysInMonth);
  const days = (n: number) => (n === 1 ? t("member.attendance.streakOne") : t("member.attendance.streakOther", { count: n }));
  return (
    <SectionCard title={t("member.attendance.title")} className="ring-1 ring-ink/[0.04]">
      <p className="-mt-2 mb-5 text-sm text-muted">{stats.count === 1 ? t("member.attendance.countOne") : t("member.attendance.count", { count: stats.count })}</p>
      <div className="mb-6 flex items-center gap-5">
        <RingGauge value={stats.rate} label={t("member.attendance.rate")} strokeClassName="stroke-ink" tone="light" />
        <dl className="grid flex-1 gap-3">
          <div className="flex items-center gap-3 rounded-2xl bg-subtle/50 p-3">
            <FlameIcon size={20} className="shrink-0 text-warning" />
            <div>
              <dt className="text-xs text-muted">{t("member.attendance.currentStreak")}</dt>
              <dd className="text-base font-bold">{days(stats.currentStreak)}</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 rounded-2xl bg-subtle/50 p-3">
            <FlameIcon size={20} filled className="shrink-0" />
            <div>
              <dt className="text-xs text-muted">{t("member.attendance.bestStreak")}</dt>
              <dd className="text-base font-bold">{days(stats.bestStreak)}</dd>
            </div>
          </div>
        </dl>
      </div>
      <VisitGrid {...calendar} visits={visits} showLegend={false} />
    </SectionCard>
  );
}
