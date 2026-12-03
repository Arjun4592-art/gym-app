"use client";

import { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/common/page-header";
import { StatCard } from "@/components/common/stat-card";
import { ClockIcon, DumbbellIcon, UsersIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import { useGymSettings } from "@/lib/stores/gym-settings";
import { useMachines } from "@/lib/stores/machines";
import { useSlotBookings } from "@/lib/stores/slot-bookings";
import type { BodyPart } from "@/types/content";
import { computeLoad, hourLabel, openHours } from "../load";
import type { PlannedMember } from "../queries";
import { MachineList } from "./machine-list";
import { SlotGrid } from "./slot-grid";

type Props = { planned: PlannedMember[]; memberId: string; memberParts: BodyPart[] };

/** Owner page: which machines are free at which hour today, and the machine list that feeds it. */
export function MachinePlanner({ planned, memberId, memberParts }: Props) {
  const t = useT();
  const machines = useMachines();
  const settings = useGymSettings();
  const bookings = useSlotBookings();
  const [selected, setSelected] = useState<number | null>(null);
  const hours = useMemo(() => openHours(settings.opens, settings.closes), [settings.opens, settings.closes]);

  // The signed-in sample member can change their own hour on the phone side. That choice replaces the sample one.
  const merged = useMemo(() => {
    const own = bookings[memberId];
    if (own === undefined) return planned;
    const rest = planned.filter((p) => p.id !== memberId);
    const existing = planned.find((p) => p.id === memberId);
    return [...rest, { id: memberId, name: existing?.name ?? memberId, hour: own, parts: existing?.parts ?? memberParts }];
  }, [planned, bookings, memberId, memberParts]);

  const load = useMemo(() => computeLoad(machines, merged, hours), [machines, merged, hours]);
  const counts = hours.map((h) => ({ hour: h, count: load.people[h]?.length ?? 0 }));
  const busiest = counts.reduce((best, c) => (c.count > best.count ? c : best), counts[0] ?? { hour: hours[0] ?? 0, count: 0 });
  const quietest = counts.reduce((best, c) => (c.count < best.count ? c : best), counts[0] ?? { hour: hours[0] ?? 0, count: 0 });
  const overbooked = machines.reduce((sum, m) => sum + hours.filter((h) => (load.used[m.id]?.[h] ?? 0) > m.count).length, 0);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t("machines.title")} subtitle={t("machines.subtitle")} />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 md:gap-6">
        <StatCard style={riseStyle(0)} label={t("machines.statBusiest", { hour: hourLabel(busiest.hour) })} value={busiest.count} icon={<UsersIcon size={20} />} />
        <StatCard style={riseStyle(1)} label={t("machines.statQuietest", { hour: hourLabel(quietest.hour) })} value={quietest.count} icon={<ClockIcon size={20} />} iconClassName="bg-success-bg text-success" />
        <StatCard style={riseStyle(2)} label={t("machines.statOver")} value={overbooked} icon={<DumbbellIcon size={20} />} iconClassName={overbooked > 0 ? "bg-danger-bg text-danger" : undefined} />
      </div>
      <Tabs defaultValue="plan">
        <TabsList>
          <TabsTrigger value="plan">{t("machines.tabPlan")}</TabsTrigger>
          <TabsTrigger value="machines">{t("machines.tabMachines")}</TabsTrigger>
        </TabsList>
        <TabsContent value="plan"><SlotGrid machines={machines} hours={hours} load={load} selected={selected} onSelect={(h) => setSelected((cur) => (cur === h ? null : h))} /></TabsContent>
        <TabsContent value="machines"><MachineList machines={machines} /></TabsContent>
      </Tabs>
      <p className="text-xs text-muted">{t("machines.note")}</p>
    </div>
  );
}
