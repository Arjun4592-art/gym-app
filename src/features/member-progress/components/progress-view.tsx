"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AreaChart } from "@/components/charts/area-chart";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { InfoIcon, ScaleIcon } from "@/components/icons";
import { SAMPLE_TODAY } from "@/data/sample-db";
import { formatNumber, formatShortDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { ProgressEntry } from "@/types/content";
import { ProgressForm } from "./progress-form";

const metrics = [
  { id: "weight", key: "weightKg", unit: "kg" },
  { id: "waist", key: "waistCm", unit: "cm" },
  { id: "chest", key: "chestCm", unit: "cm" },
  { id: "arm", key: "armCm", unit: "cm" },
  { id: "hips", key: "hipsCm", unit: "cm" },
] as const;

export function ProgressView({ initial }: { initial: ProgressEntry[] }) {
  const t = useT();
  const [entries, setEntries] = useState(initial);
  const add = (entry: ProgressEntry) => setEntries((list) => [...list.filter((e) => e.date !== entry.date), entry].sort((a, b) => a.date.localeCompare(b.date)));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t("memberProgress.title")} subtitle={t("memberProgress.subtitle")} />
      {entries.length === 0 ? (
        <EmptyState icon={<ScaleIcon size={32} />} title={t("memberProgress.empty")} />
      ) : (
        <Tabs defaultValue="weight">
          <TabsList aria-label={t("memberProgress.tabsLabel")}>
            {metrics.map((m) => <TabsTrigger key={m.id} value={m.id}>{t(`memberProgress.${m.id}`)}</TabsTrigger>)}
          </TabsList>
          {metrics.map((m) => {
            const series = entries.filter((e) => e[m.key] !== undefined).map((e) => ({ label: formatShortDate(e.date), value: e[m.key] as number }));
            const first = series[0]?.value;
            const last = series[series.length - 1]?.value;
            const diff = first !== undefined && last !== undefined ? Math.round((last - first) * 10) / 10 : 0;
            return (
              <TabsContent key={m.id} value={m.id} className="mt-4">
                <Card className="flex flex-col gap-4 ring-1 ring-ink/[0.04]">
                  {series.length === 0 ? (
                    <p className="text-sm text-muted">{t("memberProgress.empty")}</p>
                  ) : (
                    <>
                      <div>
                        <p className="text-sm font-semibold text-muted">{t("memberProgress.latest")}</p>
                        <p className="text-[40px] font-bold leading-none">{formatNumber(last)} <span className="text-lg text-muted">{m.unit}</span></p>
                        <p className="mt-2 text-sm text-muted">{diff === 0 ? t("memberProgress.same") : t("memberProgress.since", { value: `${diff > 0 ? "+" : ""}${diff} ${m.unit}` })}</p>
                      </div>
                      {series.length > 1 && <AreaChart data={series} label={t("memberProgress.chartAria", { metric: t(`memberProgress.${m.id}`) })} />}
                      <p className="text-xs text-muted">{t("memberProgress.entries", { count: series.length })}</p>
                    </>
                  )}
                </Card>
              </TabsContent>
            );
          })}
        </Tabs>
      )}
      <p className="flex items-start gap-2 text-sm text-muted"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("memberProgress.trendNote")}</p>
      <ProgressForm today={SAMPLE_TODAY} onSave={add} />
    </div>
  );
}
