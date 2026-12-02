"use client";

import { BarChart } from "@/components/charts";
import { SectionCard } from "@/components/common/section-card";
import { useT } from "@/lib/i18n/locale-provider";

const hourLabel = (h: number) => (h === 12 ? "12p" : h > 12 ? `${h - 12}p` : `${h}a`);

export function PeakHoursCard({ hours }: { hours: { hour: number; count: number }[] }) {
  const t = useT();
  const peak = Math.max(...hours.map((h) => h.count));
  return (
    <SectionCard title={t("attendance.peak.title")} className="rise ring-1 ring-ink/[0.04]">
      <p className="-mt-2 mb-6 text-sm text-muted">{t("attendance.peak.subtitle")}</p>
      <BarChart
        label={t("attendance.peak.aria")}
        labelEvery={2}
        height={170}
        data={hours.map((h) => ({ label: hourLabel(h.hour), value: h.count, highlight: h.count === peak }))}
      />
    </SectionCard>
  );
}
