"use client";

import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/common/empty-state";
import { SectionCard } from "@/components/common/section-card";
import { CalendarIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { RosterEntry } from "../queries";

export function AttendanceList({ entries }: { entries: RosterEntry[] }) {
  const t = useT();
  return (
    <SectionCard title={t("attendance.todayTitle")}>
      {entries.length === 0 ? (
        <EmptyState icon={<CalendarIcon size={32} />} title={t("attendance.todayEmpty")} />
      ) : (
        <ul className="max-h-[520px] divide-y divide-subtle overflow-y-auto">
          {entries.map((e) => (
            <li key={e.id} className="rise flex items-center gap-3 py-3 first:pt-0 last:pb-0">
              <Avatar name={e.name} size="md" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{e.name}</p>
                <p className="text-xs text-muted">{e.phone}</p>
              </div>
              <span className="text-sm font-semibold">{e.checkedInAt}</span>
            </li>
          ))}
        </ul>
      )}
    </SectionCard>
  );
}
