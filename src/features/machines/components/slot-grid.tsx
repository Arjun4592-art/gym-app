"use client";

import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/common/section-card";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import type { Machine } from "@/types/content";
import { hourLabel, type Load } from "../load";

type Props = { machines: Machine[]; hours: number[]; load: Load; selected: number | null; onSelect: (hour: number) => void };

const cellTone = (free: number) => (free < 0 ? "bg-danger-bg text-danger" : free === 0 ? "bg-warning-bg text-warning" : "bg-success-bg text-success");

/** Rows are machines, columns are hours. Each cell says how many of that machine are still free. */
export function SlotGrid({ machines, hours, load, selected, onSelect }: Props) {
  const t = useT();
  const shown = selected === null ? [] : load.people[selected] ?? [];
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <SectionCard title={t("machines.gridTitle")} className="ring-1 ring-ink/[0.04]">
        <ul className="-mt-2 mb-4 flex flex-wrap gap-2 text-xs font-semibold">
          <li><Badge tone="success">{t("machines.legendFree")}</Badge></li>
          <li><Badge tone="warning">{t("machines.legendFull")}</Badge></li>
          <li><Badge tone="danger">{t("machines.legendOver")}</Badge></li>
        </ul>
        <div className="-mx-2 overflow-x-auto px-2 pb-2">
          <table className="w-max min-w-full border-separate border-spacing-1 text-sm">
            <caption className="sr-only">{t("machines.gridAria")}</caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 bg-card py-1 pr-3 text-left text-xs font-semibold text-muted">{t("machines.machine")}</th>
                {hours.map((h) => (
                  <th key={h} scope="col" className="min-w-[64px] p-0">
                    <button
                      type="button"
                      aria-pressed={selected === h}
                      onClick={() => onSelect(h)}
                      className={cn("flex h-11 w-full flex-col items-center justify-center rounded-control text-xs font-semibold transition-colors", selected === h ? "bg-ink text-on-dark" : "bg-subtle/60 hover:bg-subtle")}
                    >
                      <span>{hourLabel(h)}</span>
                      <span className={cn("text-[11px] font-medium", selected === h ? "text-on-dark-muted" : "text-muted")}>{t("machines.people", { count: load.people[h]?.length ?? 0 })}</span>
                    </button>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {machines.map((m) => (
                <tr key={m.id}>
                  <th scope="row" className="sticky left-0 z-10 bg-card py-1 pr-3 text-left align-middle">
                    <span className="block max-w-[150px] truncate text-sm font-semibold">{m.name}</span>
                    <span className="text-xs font-normal text-muted">{t("machines.total", { count: m.count })}</span>
                  </th>
                  {hours.map((h) => {
                    const free = m.count - (load.used[m.id]?.[h] ?? 0);
                    return (
                      <td key={h} className={cn("h-11 rounded-control text-center text-xs font-bold", cellTone(free))}>
                        {free < 0 ? t("machines.over", { count: -free }) : t("machines.free", { count: free })}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {load.unserved.length > 0 && <p className="mt-3 rounded-control bg-warning-bg p-3 text-sm text-warning">{t("machines.unserved", { parts: load.unserved.map((p) => t(`bodyPart.${p}`)).join(", ") })}</p>}
      </SectionCard>

      <SectionCard title={selected === null ? t("machines.pickHour") : t("machines.whoAt", { hour: hourLabel(selected) })} className="ring-1 ring-ink/[0.04]">
        {selected === null ? (
          <p className="text-sm text-muted">{t("machines.pickHourHint")}</p>
        ) : shown.length === 0 ? (
          <p className="text-sm text-muted">{t("machines.nobody")}</p>
        ) : (
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((p) => (
              <li key={p.id} className="flex items-center gap-3 rounded-2xl bg-subtle/40 p-3">
                <Avatar name={p.name} size="md" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">{p.name}</p>
                  <p className="truncate text-xs text-muted">{p.parts.map((b) => t(`bodyPart.${b}`)).join(", ")}</p>
                </div>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}
