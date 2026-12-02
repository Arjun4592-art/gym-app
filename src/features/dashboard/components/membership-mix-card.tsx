"use client";

import { DonutChart } from "@/components/charts";
import { SectionCard } from "@/components/common/section-card";
import { useT } from "@/lib/i18n/locale-provider";
import type { DashboardData } from "../queries";

export function MembershipMixCard({ mix }: { mix: DashboardData["mix"] }) {
  const t = useT();
  const total = mix.active + mix.expiring + mix.expired + mix.paused;
  return (
    <SectionCard title={t("dashboard.mix.title")} className="ring-1 ring-ink/[0.04]">
      <DonutChart
        label={t("dashboard.mix.aria")}
        centerValue={String(total)}
        centerLabel={t("dashboard.mix.center")}
        className="sm:flex-col sm:items-stretch xl:flex-col"
        segments={[
          { key: "active", label: t("status.active"), value: mix.active, stroke: "stroke-ink", dot: "bg-ink" },
          { key: "expiring", label: t("status.expiring"), value: mix.expiring, stroke: "stroke-chart-orange", dot: "bg-chart-orange" },
          { key: "expired", label: t("status.expired"), value: mix.expired, stroke: "stroke-chart-red", dot: "bg-chart-red" },
          { key: "paused", label: t("status.paused"), value: mix.paused, stroke: "stroke-input", dot: "bg-input" },
        ]}
      />
    </SectionCard>
  );
}
