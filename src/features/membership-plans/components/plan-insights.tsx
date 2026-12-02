"use client";

import { BarChart, DonutChart } from "@/components/charts";
import { SectionCard } from "@/components/common/section-card";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { PlanSummary } from "../queries";

const palette = [
  { stroke: "stroke-ink", dot: "bg-ink" },
  { stroke: "stroke-chart-orange", dot: "bg-chart-orange" },
  { stroke: "stroke-chart-blue", dot: "bg-chart-blue" },
  { stroke: "stroke-chart-green", dot: "bg-chart-green" },
  { stroke: "stroke-chart-yellow", dot: "bg-chart-yellow" },
  { stroke: "stroke-chart-red", dot: "bg-chart-red" },
  { stroke: "stroke-input", dot: "bg-input" },
];

export function PlanInsights({ plans }: { plans: PlanSummary[] }) {
  const t = useT();
  const total = plans.reduce((sum, p) => sum + p.revenue, 0);
  return (
    <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
      <SectionCard title={t("plans.insights.revenue")} className="rise ring-1 ring-ink/[0.04]">
        <DonutChart
          label={t("plans.insights.revenueAria")}
          centerValue={formatInr(total)}
          centerLabel={t("plans.insights.revenueCenter")}
          segments={plans.map((p, i) => ({ key: p.id, label: p.name, value: p.revenue, ...palette[i % palette.length] }))}
        />
      </SectionCard>
      <SectionCard title={t("plans.insights.members")} className="rise ring-1 ring-ink/[0.04]">
        <p className="-mt-2 mb-5 text-sm text-muted">{t("plans.insights.membersHint")}</p>
        <BarChart data={plans.map((p) => ({ label: p.name, value: p.memberCount, highlight: p.popular }))} label={t("plans.insights.membersAria")} height={168} />
      </SectionCard>
    </div>
  );
}
