"use client";

import { StatCard } from "@/components/common/stat-card";
import { DumbbellIcon, KeyIcon, ShieldIcon, StaffIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { StaffRow } from "../types";

export function StaffStats({ staff }: { staff: StaffRow[] }) {
  const t = useT();
  const active = staff.filter((s) => s.active);
  const trainers = active.filter((s) => s.role === "trainer");
  const assigned = trainers.reduce((sum, s) => sum + s.assignedCount, 0);
  return (
    <div className="grid grid-cols-2 gap-4 md:gap-6 xl:grid-cols-4">
      <StatCard style={riseStyle(0)} label={t("staff.stats.total")} value={staff.length} icon={<StaffIcon size={20} />} />
      <StatCard style={riseStyle(1)} label={t("staff.stats.active")} value={active.length} icon={<ShieldIcon size={20} />} iconClassName="bg-success-bg text-success" />
      <StatCard style={riseStyle(2)} label={t("staff.stats.trainers")} value={trainers.length} icon={<DumbbellIcon size={20} />} iconClassName="bg-info-bg text-info" />
      <StatCard
        style={riseStyle(3)}
        label={t("staff.stats.load")}
        value={trainers.length ? Math.round(assigned / trainers.length) : 0}
        hint={t("staff.stats.loadHint")}
        icon={<KeyIcon size={20} />}
        iconClassName="bg-warning-bg text-warning"
      />
    </div>
  );
}
