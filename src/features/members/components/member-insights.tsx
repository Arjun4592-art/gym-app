"use client";

import { BarChart, DonutChart } from "@/components/charts";
import { SectionCard } from "@/components/common/section-card";
import { formatNumber } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberInsights } from "../queries";

/** Two small charts above the member list: status split and new members per month. */
export function MemberInsightsRow({ insights }: { insights: MemberInsights }) {
  const t = useT();
  const { status, joined } = insights;
  const total = status.active + status.expiring + status.expired + status.paused;
  const newest = joined[joined.length - 1].value;
  return (
    <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
      <SectionCard title={t("members.insights.status")} className="rise ring-1 ring-ink/[0.04]">
        <DonutChart
          label={t("members.insights.statusAria")}
          centerValue={formatNumber(total)}
          centerLabel={t("members.insights.statusCenter")}
          segments={[
            { key: "active", label: t("status.active"), value: status.active, stroke: "stroke-ink", dot: "bg-ink" },
            { key: "expiring", label: t("status.expiring"), value: status.expiring, stroke: "stroke-chart-orange", dot: "bg-chart-orange" },
            { key: "expired", label: t("status.expired"), value: status.expired, stroke: "stroke-chart-red", dot: "bg-chart-red" },
            { key: "paused", label: t("status.paused"), value: status.paused, stroke: "stroke-input", dot: "bg-input" },
          ]}
        />
      </SectionCard>
      <SectionCard title={t("members.insights.joined")} className="rise ring-1 ring-ink/[0.04]" >
        <p className="-mt-2 mb-5 text-sm text-muted">{t("members.insights.joinedHint")}, {newest}</p>
        <BarChart data={joined} label={t("members.insights.joinedAria")} height={168} />
      </SectionCard>
    </div>
  );
}
