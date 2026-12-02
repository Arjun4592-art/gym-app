"use client";

import { BarChart } from "@/components/charts";
import { RingGauge } from "@/components/common/ring-gauge";
import { VisitGrid } from "@/components/common/visit-grid";
import { SectionCard } from "@/components/common/section-card";
import { FlameIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { formatShortDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { calendarStats } from "@/lib/calendar-stats";

type Props = {
  /** First day of the month, YYYY-MM-01 */
  monthStart: string;
  daysInMonth: number;
  /** Day of month treated as today */
  today: number;
  visits: number[];
};

const monthFmt = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

function Tile({ icon, label, value, tone }: { icon: React.ReactNode; label: string; value: string; tone?: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-subtle/50 p-3.5">
      <span className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-card", tone)}>{icon}</span>
      <div className="min-w-0">
        <p className="truncate text-xs text-muted">{label}</p>
        <p className="text-lg font-bold leading-tight">{value}</p>
      </div>
    </div>
  );
}

/**
 * Compact month grid. Consecutive visit days join into one band, so streaks are easy to spot,
 * and a visit is always marked by fill and number colour, not colour alone.
 */
export function AttendanceCalendar({ monthStart, daysInMonth, today, visits }: Props) {
  const t = useT();
  const first = new Date(`${monthStart}T00:00:00Z`);
  const stats = calendarStats(visits, today, daysInMonth);
  const streak = (n: number) => (n === 1 ? t("member.attendance.streakOne") : t("member.attendance.streakOther", { count: n }));
  const iso = (d: number) => `${monthStart.slice(0, 8)}${String(d).padStart(2, "0")}`;

  return (
    <SectionCard className="ring-1 ring-ink/[0.04]">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold md:text-[22px]">{t("member.attendance.title")}</h2>
          <p className="text-sm text-muted">{monthFmt.format(first)}</p>
        </div>
        <p className="rounded-full bg-ink px-3.5 py-1.5 text-sm font-semibold text-primary">{stats.count === 1 ? t("member.attendance.countOne") : t("member.attendance.count", { count: stats.count })}</p>
      </div>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:gap-10">
        <VisitGrid monthStart={monthStart} daysInMonth={daysInMonth} today={today} visits={visits} />

        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex items-center gap-6">
            <RingGauge value={stats.rate} label={t("member.attendance.rate")} strokeClassName="stroke-ink" tone="light" />
            <div className="grid min-w-0 flex-1 gap-3">
              <Tile icon={<FlameIcon size={20} />} label={t("member.attendance.currentStreak")} value={streak(stats.currentStreak)} tone="text-warning" />
              <Tile icon={<FlameIcon size={20} filled />} label={t("member.attendance.bestStreak")} value={streak(stats.bestStreak)} tone="bg-ink text-primary" />
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-subtle/50 p-4">
              <p className="text-xs text-muted">{t("member.attendance.weeklyAvg")}</p>
              <p className="text-2xl font-bold tracking-tight">{stats.weeklyAverage}</p>
            </div>
            <div className="rounded-2xl bg-subtle/50 p-4">
              <p className="text-xs text-muted">{t("member.attendance.lastVisitLabel")}</p>
              <p className="text-2xl font-bold tracking-tight">
                {stats.lastVisit === null ? "-" : stats.lastVisit === today ? t("member.attendance.legendToday") : formatShortDate(iso(stats.lastVisit))}
              </p>
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold">{t("member.attendance.weeks")}</p>
            <BarChart label={t("member.attendance.weeksAria")} height={120} data={stats.weeks.map((w) => ({ label: w.label, value: w.value, highlight: w.current }))} />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
