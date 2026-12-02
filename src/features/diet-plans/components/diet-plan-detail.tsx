"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AssignMemberDialog, type AssignOption } from "@/components/common/assign-member-dialog";
import { PageHeader } from "@/components/common/page-header";
import { MealCard, mealMediaId } from "@/components/common/meal-card";
import { MediaFileButtons } from "@/components/common/media-file-buttons";
import { ArrowLeftIcon, CheckCircleIcon, InfoIcon, UserPlusIcon, WarningIcon } from "@/components/icons";
import { dietTotal } from "@/data/sample-diets";
import { formatNumber } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { IMAGE_ACCEPT, IMAGE_MAX_BYTES } from "@/lib/media-store";
import { localized } from "@/lib/i18n/localized";
import type { DietPlan } from "@/types/content";

type Props = { plan: DietPlan; floor: number; options: AssignOption[] };

export function DietPlanDetail({ plan, floor, options }: Props) {
  const { locale, t } = useLocale();
  const [assigning, setAssigning] = useState(false);
  const total = dietTotal(plan);
  const below = total < floor;
  return (
    <div className="flex flex-col gap-8">
      <Link href="/owner/diet-plans" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground">
        <ArrowLeftIcon size={18} />{t("dietPlans.back")}
      </Link>
      <PageHeader
        title={localized(plan.name, locale)}
        subtitle={t("dietPlans.water", { litres: plan.waterLitres })}
        actions={<Button onClick={() => setAssigning(true)}><UserPlusIcon size={18} />{t("dietPlans.assign")}</Button>}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="info">{t(`goal.${plan.goal}`)}</Badge>
        <Badge tone={below ? "warning" : "success"}>
          {below ? <WarningIcon size={14} strokeWidth={2} /> : <CheckCircleIcon size={14} strokeWidth={2} />}
          {below ? t("dietPlans.floorWarning", { floor: formatNumber(floor) }) : t("dietPlans.floorOk", { floor: formatNumber(floor) })}
        </Badge>
      </div>
      <ol className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {plan.meals.map((meal, i) => (
          <li key={meal.id}>
            <MealCard
              meal={meal}
              index={i}
              footer={
                <MediaFileButtons
                  mediaId={mealMediaId(meal.id)}
                  accept={IMAGE_ACCEPT}
                  imagesOnly
                  maxBytes={IMAGE_MAX_BYTES}
                  size="pill"
                  labels={{
                    upload: t("dietPlans.photo.upload"), replace: t("dietPlans.photo.replace"), remove: t("dietPlans.photo.remove"), saving: t("exercises.media.saving"),
                    uploaded: t("dietPlans.photo.uploaded"), removed: t("dietPlans.photo.removed"), errType: t("dietPlans.photo.errType"), errSize: t("dietPlans.photo.errSize"), errSave: t("exercises.media.errSave"),
                  }}
                />
              }
            />
          </li>
        ))}
      </ol>
      <div className="flex items-center justify-between rounded-control bg-ink px-5 py-4 text-on-dark">
        <span className="text-sm font-semibold">{t("dietPlans.total")}</span>
        <span className="text-xl font-bold text-primary">{formatNumber(total)} kcal</span>
      </div>
      <div className="flex flex-col gap-2 text-sm text-muted">
        <p className="flex items-start gap-2"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("dietPlans.photo.hint")}</p>
        {plan.goal === "loseWeight" && <p className="flex items-start gap-2"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("dietPlans.minorsNote")}</p>}
        <p className="flex items-start gap-2"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("safety.diet")}</p>
        <p className="flex items-start gap-2"><InfoIcon size={18} className="mt-0.5 shrink-0" />{t("dietPlans.vegNote")}</p>
      </div>
      <AssignMemberDialog
        open={assigning}
        onOpenChange={setAssigning}
        title={t("dietPlans.assignTitle")}
        hint={t("dietPlans.assignHint")}
        options={options}
        blockMinors={plan.goal === "loseWeight"}
        successMessage={(name) => t("dietPlans.assigned", { name })}
      />
    </div>
  );
}
