"use client";

import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/common/empty-state";
import { FilterChips } from "@/components/common/filter-chips";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { ActivityIcon, LockIcon } from "@/components/icons";
import { formatShortDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { ActivityEntry } from "@/types/content";

type RoleFilter = "all" | ActivityEntry["role"];
const roles: ActivityEntry["role"][] = ["owner", "manager", "trainer", "frontDesk"];

export function ActivityList({ entries }: { entries: ActivityEntry[] }) {
  const t = useT();
  const [role, setRole] = useState<RoleFilter>("all");
  const visible = entries.filter((e) => role === "all" || e.role === role);
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={t("activity.title")} subtitle={t("activity.subtitle")} actions={<Badge tone="neutral"><LockIcon size={14} strokeWidth={2} />{t("activity.readOnly")}</Badge>} />
      <FilterChips
        label={t("activity.filterLabel")}
        active={role}
        onChange={setRole}
        options={[{ value: "all", label: t("activity.all") }, ...roles.map((r) => ({ value: r, label: t(`staff.role.${r}`) }))]}
      />
      <SectionCard className="ring-1 ring-ink/[0.04]">
        {visible.length === 0 ? (
          <EmptyState icon={<ActivityIcon size={32} />} title={t("activity.empty")} />
        ) : (
          <ul className="divide-y divide-subtle">
            {visible.map((e) => (
              <li key={e.id} className="flex items-center gap-4 py-4 first:pt-0 last:pb-0">
                <Avatar name={e.actor} size="md" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold">{e.action}</p>
                  <p className="truncate text-sm text-muted">{e.target}</p>
                  <p className="mt-0.5 text-xs text-muted">{e.actor} · {t(`staff.role.${e.role}`)}</p>
                </div>
                <time className="shrink-0 text-right text-xs font-medium text-muted" dateTime={e.at.replace(" ", "T")}>
                  {formatShortDate(e.at.slice(0, 10))}
                  <br />
                  {e.at.slice(11)}
                </time>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
    </div>
  );
}
