"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { PageHeader } from "@/components/common/page-header";
import { AppleIcon, ArrowRightIcon } from "@/components/icons";
import { dietMacros, dietTotal } from "@/data/sample-diets";
import { formatNumber } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { riseStyle } from "@/lib/motion";
import type { DietPlan } from "@/types/content";

export function DietPlanList({ plans }: { plans: DietPlan[] }) {
  const { locale, t } = useLocale();
  return (
    <div className="flex flex-col gap-8">
      <PageHeader title={t("dietPlans.title")} subtitle={t("dietPlans.subtitle")} />
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {plans.map((plan, i) => (
          <li key={plan.id}>
            <Link href={`/owner/diet-plans/${plan.id}`} className="block h-full">
              <Card style={riseStyle(i)} className="rise lift flex h-full flex-col gap-5 p-6 ring-1 ring-ink/[0.04]">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-subtle/70"><AppleIcon size={22} /></span>
                <div>
                  <h3 className="text-xl font-bold leading-snug">{localized(plan.name, locale)}</h3>
                  <p className="mt-2 text-sm text-muted">{t("dietPlans.range", { range: plan.kcalRange })}</p>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <Badge tone="info">{t(`goal.${plan.goal}`)}</Badge>
                  <Badge tone="neutral">{t("dietPlans.meals", { count: plan.meals.length })}</Badge>
                  <ArrowRightIcon size={18} className="ml-auto text-muted" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{t("dietPlans.kcalDay", { kcal: formatNumber(dietTotal(plan)) })}</p>
                  <p className="mt-1 text-xs text-muted">{t("nutrition.macros", dietMacros(plan))}</p>
                </div>
              </Card>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
