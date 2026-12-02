"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { toast } from "@/components/ui/toast";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { PageHeader } from "@/components/common/page-header";
import { ArrowRightIcon, CalendarIcon, PlusIcon, TrashIcon } from "@/components/icons";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { riseStyle } from "@/lib/motion";
import { planActions, useWorkoutPlans } from "@/lib/stores/workout-plans";
import type { WorkoutPlan } from "@/types/content";
import { PlanForm } from "./plan-form";

type Props = { assignedCounts: Record<string, number> };

export function WorkoutPlanList({ assignedCounts }: Props) {
  const { locale, t } = useLocale();
  const router = useRouter();
  const plans = useWorkoutPlans();
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<WorkoutPlan | null>(null);
  const used = deleting ? (assignedCounts[deleting.name.en] ?? 0) : 0;

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t("workoutPlans.title")}
        subtitle={t("workoutPlans.subtitle")}
        actions={<Button onClick={() => setCreating(true)}><PlusIcon size={18} />{t("workoutPlans.manage.add")}</Button>}
      />
      <ul className="grid gap-4 md:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {plans.map((plan, i) => (
          <li key={plan.id} className="relative">
            <Link href={`/owner/workout-plans/${plan.id}`} className="block h-full">
              <Card style={riseStyle(i)} className="rise lift flex h-full flex-col gap-5 p-6 ring-1 ring-ink/[0.04]">
                <span className="inline-flex size-11 items-center justify-center rounded-full bg-subtle/70"><CalendarIcon size={22} /></span>
                <div>
                  <h3 className="pr-10 text-xl font-bold leading-snug">{localized(plan.name, locale)}</h3>
                  <p className="mt-2 text-sm text-muted">{localized(plan.description, locale)}</p>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2">
                  <Badge tone="dark">{t(`workoutPlans.mode.${plan.mode}`)}</Badge>
                  <Badge tone="info">{t(`level.${plan.level}`)}</Badge>
                  <Badge tone="neutral">{t("workoutPlans.perWeek", { count: plan.daysPerWeek })}</Badge>
                  <ArrowRightIcon size={18} className="ml-auto text-muted" />
                </div>
              </Card>
            </Link>
            <button
              type="button"
              onClick={() => setDeleting(plan)}
              aria-label={`${t("workoutPlans.manage.delete")}: ${localized(plan.name, locale)}`}
              className="absolute right-4 top-4 inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-danger-bg hover:text-danger"
            >
              <TrashIcon size={20} />
            </button>
          </li>
        ))}
      </ul>
      <PlanForm
        open={creating}
        onOpenChange={setCreating}
        onCreate={(input) => {
          const id = planActions.create(input);
          toast(t("workoutPlans.manage.created"));
          router.push(`/owner/workout-plans/${id}`);
        }}
      />
      <ConfirmDialog
        open={!!deleting}
        onOpenChange={(open) => !open && setDeleting(null)}
        title={t("workoutPlans.manage.deleteTitle")}
        body={deleting ? t("workoutPlans.manage.deleteBody", { name: localized(deleting.name, locale) }) : ""}
        warning={used > 0 ? t("workoutPlans.manage.deleteAssigned", { count: used }) : undefined}
        confirmLabel={t("workoutPlans.manage.deleteConfirm")}
        onConfirm={() => {
          if (deleting) planActions.remove(deleting.id);
          toast(t("workoutPlans.manage.deleted"));
        }}
      />
    </div>
  );
}
