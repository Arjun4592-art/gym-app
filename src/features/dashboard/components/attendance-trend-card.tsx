"use client";

import { BarChart } from "@/components/charts";
import { SectionCard } from "@/components/common/section-card";
import { useT } from "@/lib/i18n/locale-provider";
import type { DashboardData } from "../queries";

/** Seven bars, one per day. Today is lime and also labelled, so colour is never the only signal. */
export function AttendanceTrendCard({ trend }: { trend: DashboardData["trend"] }) {
  const t = useT();
  const total = trend.reduce((sum, d) => sum + d.count, 0);
  return (
    <SectionCard title={t("dashboard.trend.title")} className="ring-1 ring-ink/[0.04]">
      <p className="-mt-2 mb-6 text-sm text-muted">{t("dashboard.trend.total", { count: total })}</p>
      <BarChart
        label={t("dashboard.trend.title")}
        data={trend.map((d) => ({ label: d.isToday ? t("dashboard.trend.today") : d.label, value: d.count, highlight: d.isToday }))}
      />
    </SectionCard>
  );
}
