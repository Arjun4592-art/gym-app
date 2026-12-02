"use client";

import { useMemo, useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { SectionCard } from "@/components/common/section-card";
import { StatusBadge } from "@/components/common/status-badge";
import { CheckIcon, SearchIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { RosterEntry } from "../queries";

type Props = { roster: RosterEntry[]; onCheckIn: (id: string) => void };

/** Front-desk search. Finds by name or phone, and allows one check-in per member per day. */
export function MarkAttendanceForm({ roster, onCheckIn }: Props) {
  const t = useT();
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const digits = q.replace(/\D/g, "");
    return roster
      .filter((r) => r.name.toLowerCase().includes(q) || (digits.length >= 2 && r.phone.replace(/\D/g, "").includes(digits)))
      .slice(0, 5);
  }, [roster, query]);

  return (
    <SectionCard title={t("attendance.findLabel")}>
      <div className="relative">
        <SearchIcon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        <Input type="search" aria-label={t("attendance.findLabel")} placeholder={t("attendance.findPlaceholder")} value={query} onChange={(e) => setQuery(e.target.value)} className="pl-12" />
      </div>
      <p className="mt-2 text-xs text-muted">{t("attendance.oncePerDay")}</p>
      <div aria-live="polite" className="mt-4">
        {query.trim().length >= 2 && results.length === 0 && <p className="rounded-2xl bg-subtle/50 px-4 py-6 text-center text-sm text-muted">{t("attendance.noResults")}</p>}
        <ul className="flex flex-col gap-2">
          {results.map((r) => {
            const blocked = r.status === "expired" || r.status === "paused";
            return (
              <li key={r.id} className="flex flex-wrap items-center gap-3 rounded-2xl bg-subtle/40 p-3">
                <Avatar name={r.name} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{r.name}</p>
                  <p className="text-xs text-muted">{blocked ? t("attendance.expiredBlocked") : r.phone}</p>
                </div>
                {blocked && <StatusBadge status={r.status} />}
                {r.checkedInAt ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-success"><CheckIcon size={16} />{t("attendance.checkedInAt", { time: r.checkedInAt })}</span>
                ) : (
                  !blocked && <Button size="pill" onClick={() => onCheckIn(r.id)}>{t("attendance.checkIn")}</Button>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </SectionCard>
  );
}
