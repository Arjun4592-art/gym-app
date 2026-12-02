"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { AssignMemberDialog, type AssignOption } from "@/components/common/assign-member-dialog";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { EmptyState } from "@/components/common/empty-state";
import { PageHeader } from "@/components/common/page-header";
import { ArrowLeftIcon, CalendarIcon, InfoIcon, PlusIcon, TrashIcon, UserPlusIcon } from "@/components/icons";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { useExercises } from "@/lib/stores/exercises";
import { planActions, useWorkoutPlans } from "@/lib/stores/workout-plans";
import { useMounted } from "@/lib/use-mounted";
import { AddDayDialog } from "./add-day-dialog";
import { AddExerciseDialog } from "./add-exercise-dialog";
import { PlanDayCard } from "./plan-day-card";

type Props = { id: string; options: AssignOption[]; assignedCounts: Record<string, number> };

export function WorkoutPlanDetail({ id, options, assignedCounts }: Props) {
  const { locale, t } = useLocale();
  const router = useRouter();
  const mounted = useMounted();
  const plan = useWorkoutPlans().find((p) => p.id === id);
  const library = useExercises();
  const byId = useMemo(() => new Map(library.map((e) => [e.id, e])), [library]);
  const [assigning, setAssigning] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [addingTo, setAddingTo] = useState<number | null>(null);
  const [addingDay, setAddingDay] = useState(false);
  const [removingDay, setRemovingDay] = useState<number | null>(null);

  const back = (
    <Link href="/owner/workout-plans" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground">
      <ArrowLeftIcon size={18} />{t("workoutPlans.back")}
    </Link>
  );
  if (!plan) {
    // Plans made in this browser are only known after hydration, so wait before saying one is missing.
    return <div className="flex flex-col gap-8">{back}{mounted && <EmptyState icon={<CalendarIcon size={32} />} title={t("workoutPlans.manage.notFound")} />}</div>;
  }
  const used = assignedCounts[plan.name.en] ?? 0;
  const dayTitle = (i: number) => localized(plan.days[i].name, locale);

  return (
    <div className="flex flex-col gap-8">
      {back}
      <PageHeader
        title={localized(plan.name, locale)}
        subtitle={localized(plan.description, locale)}
        actions={
          <>
            <Button variant="outline" onClick={() => setDeleting(true)}><TrashIcon size={18} />{t("workoutPlans.manage.delete")}</Button>
            <Button onClick={() => setAssigning(true)}><UserPlusIcon size={18} />{t("workoutPlans.assign")}</Button>
          </>
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="dark">{t(`workoutPlans.mode.${plan.mode}`)}</Badge>
        <Badge tone="info">{t(`level.${plan.level}`)}</Badge>
        <Badge tone="neutral">{t("workoutPlans.perWeek", { count: plan.daysPerWeek })}</Badge>
        {used > 0 && <Badge tone="neutral">{t("workoutPlans.manage.assignedCount", { count: used })}</Badge>}
        <span className="text-sm text-muted">{t(plan.mode === "rotation" ? "workoutPlans.modeHintRotation" : "workoutPlans.modeHintWeekday")}</span>
      </div>
      {plan.heavy && <p className="flex items-start gap-3 rounded-control bg-warning-bg p-4 text-sm text-warning"><InfoIcon size={20} className="mt-0.5 shrink-0" />{t("workoutPlans.heavy")}</p>}
      <ul className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {plan.days.map((day, i) => (
          <li key={`${day.name.en}-${i}`}>
            <PlanDayCard
              day={day}
              exercises={byId}
              onAddExercise={() => setAddingTo(i)}
              onRemoveExercise={(n) => { planActions.removeExercise(plan.id, i, n); toast(t("workoutPlans.manage.removed")); }}
              onRemoveDay={() => (plan.days.length <= 1 ? toast(t("workoutPlans.manage.lastDay")) : setRemovingDay(i))}
            />
          </li>
        ))}
      </ul>
      <div><Button variant="secondary" onClick={() => setAddingDay(true)}><PlusIcon size={18} />{t("workoutPlans.manage.addDay")}</Button></div>
      <p className="text-sm text-muted">{t("workoutPlans.adjust")} {t("workoutPlans.manage.editNote")}</p>
      <AddExerciseDialog
        open={addingTo !== null}
        onOpenChange={(open) => !open && setAddingTo(null)}
        dayName={addingTo !== null ? dayTitle(addingTo) : ""}
        exercises={library}
        onAdd={(item, exercise) => {
          if (addingTo === null) return;
          planActions.addExercise(plan.id, addingTo, item, exercise.bodyPart);
          toast(t("workoutPlans.manage.added"));
        }}
      />
      <AddDayDialog open={addingDay} onOpenChange={setAddingDay} plan={plan} onAdd={(day) => { planActions.addDay(plan.id, day); toast(t("workoutPlans.manage.dayAdded")); }} />
      <ConfirmDialog
        open={removingDay !== null}
        onOpenChange={(open) => !open && setRemovingDay(null)}
        title={t("workoutPlans.manage.removeDayTitle")}
        body={removingDay !== null ? t("workoutPlans.manage.removeDayBody", { name: dayTitle(removingDay) }) : ""}
        confirmLabel={t("workoutPlans.manage.removeDayConfirm")}
        onConfirm={() => { if (removingDay !== null) planActions.removeDay(plan.id, removingDay); toast(t("workoutPlans.manage.dayRemoved")); }}
      />
      <ConfirmDialog
        open={deleting}
        onOpenChange={setDeleting}
        title={t("workoutPlans.manage.deleteTitle")}
        body={t("workoutPlans.manage.deleteBody", { name: localized(plan.name, locale) })}
        warning={used > 0 ? t("workoutPlans.manage.deleteAssigned", { count: used }) : undefined}
        confirmLabel={t("workoutPlans.manage.deleteConfirm")}
        onConfirm={() => { planActions.remove(plan.id); toast(t("workoutPlans.manage.deleted")); router.push("/owner/workout-plans"); }}
      />
      <AssignMemberDialog open={assigning} onOpenChange={setAssigning} title={t("workoutPlans.assignTitle")} hint={t("workoutPlans.assignHint")} options={options} successMessage={(name) => t("workoutPlans.assigned", { name })} />
    </div>
  );
}
