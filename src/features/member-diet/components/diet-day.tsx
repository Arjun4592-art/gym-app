"use client";

import { Card } from "@/components/ui/card";
import { MealCard } from "@/components/common/meal-card";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { AppleIcon, InfoIcon } from "@/components/icons";
import { formatNumber } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import type { MemberDietData } from "../queries";

export function DietDay({ data }: { data: MemberDietData }) {
  const { locale, t } = useLocale();
  const { plan } = data;
  if (!plan) return <EmptyState icon={<AppleIcon size={32} />} title={t("memberDiet.empty")} />;
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title={t("memberDiet.title")} subtitle={t("memberDiet.subtitle", { kcal: formatNumber(data.total) })} />
      {data.showMinorWarning && <p className="flex items-start gap-3 rounded-control bg-warning-bg p-4 text-sm text-warning"><InfoIcon size={20} className="mt-0.5 shrink-0" />{t("memberDiet.minorWarn")}</p>}
      <Card tone="lime" className="flex items-center justify-between gap-4">
        <p className="text-base font-bold">{t("memberDiet.water", { litres: plan.waterLitres })}</p>
        <p className="shrink-0 text-sm font-semibold opacity-80">{localized(plan.name, locale)}</p>
      </Card>
      <ol className="grid gap-4 sm:grid-cols-2">
        {plan.meals.map((meal, i) => (
          <li key={meal.id}><MealCard meal={meal} index={i} /></li>
        ))}
      </ol>
      <div className="flex items-center justify-between rounded-control bg-ink px-5 py-4 text-on-dark">
        <span className="text-sm font-semibold">{t("memberDiet.total")}</span>
        <span className="text-xl font-bold text-primary">{formatNumber(data.total)} kcal</span>
      </div>
      <p className="flex items-start gap-2 text-sm text-muted"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("safety.diet")}</p>
    </div>
  );
}
