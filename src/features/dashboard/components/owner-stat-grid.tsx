"use client";

import { StatCard } from "@/components/common/stat-card";
import { ClockIcon, RupeeIcon, UsersIcon, WarningIcon } from "@/components/icons";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { DashboardData } from "../queries";

const change = (series: number[]) => {
  const first = series[0];
  return first ? Math.round(((series[series.length - 1] - first) / first) * 100) : 0;
};

export function OwnerStatGrid({ stats, sparks }: { stats: DashboardData["stats"]; sparks: DashboardData["sparks"] }) {
  const t = useT();
  return (
    <div className="@container">
    <div className="grid grid-cols-2 gap-4 @3xl:grid-cols-4 md:gap-6">
      <StatCard
        style={riseStyle(0)}
        label={t("dashboard.stats.active")}
        value={stats.active}
        hint={t("dashboard.stats.activeHint", { count: stats.newThisMonth })}
        icon={<UsersIcon size={20} />}
        spark={sparks.active}
        delta={change(sparks.active)}
      />
      <StatCard
        style={riseStyle(1)}
        label={t("dashboard.stats.expiring")}
        value={stats.expiring}
        hint={t("dashboard.stats.expiringHint")}
        icon={<WarningIcon size={20} />}
        iconClassName="bg-warning-bg text-warning"
        spark={sparks.expiring}
        upIsGood={false}
      />
      <StatCard
        style={riseStyle(2)}
        label={t("dashboard.stats.pending")}
        value={stats.pendingCount}
        hint={t("dashboard.stats.pendingHint", { amount: formatInr(stats.pendingAmount) })}
        icon={<RupeeIcon size={20} />}
        iconClassName="bg-danger-bg text-danger"
        spark={sparks.pending}
        upIsGood={false}
      />
      <StatCard
        style={riseStyle(3)}
        label={t("dashboard.stats.today")}
        value={stats.todayCount}
        hint={t("dashboard.stats.todayHint", { total: stats.active })}
        icon={<ClockIcon size={20} />}
        iconClassName="bg-success-bg text-success"
        spark={sparks.today}
        delta={change(sparks.today)}
      />
    </div>
    </div>
  );
}
