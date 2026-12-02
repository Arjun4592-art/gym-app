"use client";

import { AreaChart } from "@/components/charts";
import { SectionCard } from "@/components/common/section-card";
import { TrendUpIcon } from "@/components/icons";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { DashboardData } from "../queries";

export function RevenueCard({ revenue }: { revenue: DashboardData["revenue"] }) {
  const t = useT();
  const total = revenue.reduce((sum, m) => sum + m.value, 0);
  const first = revenue[0].value;
  const growth = first ? Math.round(((revenue[revenue.length - 1].value - first) / first) * 100) : 0;
  return (
    <SectionCard className="ring-1 ring-ink/[0.04]">
      <div className="mb-6">
        <h2 className="text-lg font-semibold md:text-[22px]">{t("dashboard.revenue.title")}</h2>
        <p className="text-sm text-muted">{t("dashboard.revenue.subtitle")}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="text-[32px] font-bold leading-none tracking-tight">{formatInr(total)}</p>
          <p className="inline-flex items-center gap-1 rounded-full bg-success-bg px-2.5 py-1 text-xs font-bold text-success">
            <TrendUpIcon size={13} strokeWidth={2.4} />
            {t("dashboard.revenue.growth", { percent: growth })}
          </p>
        </div>
      </div>
      <AreaChart data={revenue} format="inr" label={t("dashboard.revenue.aria")} />
    </SectionCard>
  );
}
