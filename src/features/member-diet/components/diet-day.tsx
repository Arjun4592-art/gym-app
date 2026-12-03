"use client";

import { Card } from "@/components/ui/card";
import { DietSheet } from "@/components/common/diet-sheet";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { AppleIcon, InfoIcon } from "@/components/icons";
import { formatNumber } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import type { MemberDietData } from "../queries";

export function DietDay({ data }: { data: MemberDietData }) {
  const { t } = useLocale();
  const { plan } = data;
  if (!plan) return <EmptyState icon={<AppleIcon size={32} />} title={t("memberDiet.empty")} />;
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t("memberDiet.title")} subtitle={t("memberDiet.subtitle", { kcal: formatNumber(data.total) })} />
      {data.showMinorWarning && <p className="flex items-start gap-3 rounded-control bg-warning-bg p-4 text-sm text-warning"><InfoIcon size={20} className="mt-0.5 shrink-0" />{t("memberDiet.minorWarn")}</p>}
      <Card tone="lime">
        <p className="text-base font-bold">{t("memberDiet.water", { litres: plan.waterLitres })}</p>
      </Card>
      <DietSheet plan={plan} title={t("memberDiet.title")} />
      <p className="flex items-start gap-2 text-sm text-muted"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("safety.diet")}</p>
    </div>
  );
}
