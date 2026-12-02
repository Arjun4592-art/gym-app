"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { ArrowLeftIcon, ChevronDownIcon, DumbbellIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { riseStyle } from "@/lib/motion";
import type { WorkoutLogStatus } from "@/types/content";
import type { HistoryData } from "../queries";

const tone: Record<WorkoutLogStatus, "success" | "warning" | "neutral"> = { completed: "success", partial: "warning", skipped: "neutral" };

export function HistoryList({ data }: { data: HistoryData }) {
  const { locale, t } = useLocale();
  const [openId, setOpenId] = useState<string | null>(null);
  return (
    <div className="flex flex-col gap-6">
      <Link href="/member/workout" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground">
        <ArrowLeftIcon size={18} />{t("memberWorkout.backWorkout")}
      </Link>
      <PageHeader title={t("memberWorkout.historyTitle")} subtitle={t("memberWorkout.historySubtitle")} />
      <div className="flex flex-wrap gap-2">
        <Badge tone="success">{t("memberWorkout.countCompleted", { count: data.counts.completed })}</Badge>
        <Badge tone="warning">{t("memberWorkout.countPartial", { count: data.counts.partial })}</Badge>
        <Badge tone="neutral">{t("memberWorkout.countSkipped", { count: data.counts.skipped })}</Badge>
      </div>
      {data.logs.length === 0 ? (
        <EmptyState icon={<DumbbellIcon size={32} />} title={t("memberWorkout.historyEmpty")} action={<Link href="/member/workout" className={buttonVariants()}>{t("memberHome.workoutStart")}</Link>} />
      ) : (
        <ul className="flex flex-col gap-3">
          {data.logs.map((log, i) => {
            const open = openId === log.id;
            const canOpen = log.rows.length > 0;
            return (
              <li key={log.id}>
                <Card style={riseStyle(i)} className="rise flex flex-col gap-3 ring-1 ring-ink/[0.04]">
                  <button type="button" disabled={!canOpen} aria-expanded={canOpen ? open : undefined} onClick={() => setOpenId(open ? null : log.id)} className="flex w-full items-center gap-3 text-left">
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold">{localized(log.dayName, locale)}</p>
                      <p className="text-sm text-muted">{formatDate(log.date)}{log.sets > 0 && ` · ${t("memberWorkout.historySets", { count: log.sets })}`}</p>
                    </div>
                    <Badge tone={tone[log.status]}>{t(`workoutStatus.${log.status}`)}</Badge>
                    {canOpen && <ChevronDownIcon size={18} className={cn("shrink-0 text-muted transition-transform duration-200", open && "rotate-180")} />}
                  </button>
                  {open && (
                    <ul className="flex flex-col gap-3 border-t border-subtle pt-3">
                      {log.rows.map((row) => (
                        <li key={row.name}>
                          <p className="text-sm font-semibold">{row.name}</p>
                          <ul className="mt-1 text-sm text-muted">
                            {row.sets.map((s, n) => <li key={n}>{t("memberWorkout.setLine", { n: n + 1, kg: s.kg, reps: s.reps })}</li>)}
                          </ul>
                        </li>
                      ))}
                    </ul>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
