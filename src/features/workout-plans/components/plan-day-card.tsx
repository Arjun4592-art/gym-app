"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SectionCard } from "@/components/common/section-card";
import { PlusIcon, TrashIcon } from "@/components/icons";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import type { Exercise, PlanDay } from "@/types/content";

type Props = {
  day: PlanDay;
  exercises: Map<string, Exercise>;
  onAddExercise: () => void;
  onRemoveExercise: (index: number) => void;
  onRemoveDay: () => void;
};

export function PlanDayCard({ day, exercises, onAddExercise, onRemoveExercise, onRemoveDay }: Props) {
  const { locale, t } = useLocale();
  const title = `${day.weekday ? `${t(`weekday.d${day.weekday}`)}: ` : ""}${localized(day.name, locale)}`;
  return (
    <SectionCard
      title={title}
      action={
        <button
          type="button"
          onClick={onRemoveDay}
          aria-label={`${t("workoutPlans.manage.removeDay")}: ${title}`}
          className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-danger-bg hover:text-danger"
        >
          <TrashIcon size={20} />
        </button>
      }
      className="rise h-full ring-1 ring-ink/[0.04]"
    >
      {day.rest ? (
        <p className="text-sm text-muted">{t("workoutPlans.restDay")}</p>
      ) : (
        <>
          {day.bodyParts.length > 0 && <p className="-mt-2 mb-4 flex flex-wrap gap-1.5">{day.bodyParts.map((b) => <Badge key={b} tone="neutral">{t(`bodyPart.${b}`)}</Badge>)}</p>}
          {day.exercises.length === 0 ? (
            <p className="text-sm text-muted">{t("workoutPlans.manage.emptyDay")}</p>
          ) : (
            <ol className="divide-y divide-subtle">
              {day.exercises.map((x, index) => {
                const exercise = exercises.get(x.exerciseId);
                const name = exercise?.name ?? x.exerciseId;
                return (
                  <li key={`${x.exerciseId}-${index}`} className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{name}</p>
                      <p className="text-xs text-muted">{t("workoutPlans.setsReps", { sets: x.sets, reps: x.reps })}{x.restSec > 0 && ` · ${t("workoutPlans.rest", { sec: x.restSec })}`}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      {exercise?.status === "draft" && <Badge tone="warning" title={t("workoutPlans.draftNote")}>{t("exercises.draft")}</Badge>}
                      <button
                        type="button"
                        onClick={() => onRemoveExercise(index)}
                        aria-label={t("workoutPlans.manage.removeExercise", { name })}
                        className="inline-flex size-11 items-center justify-center rounded-full text-muted transition-colors hover:bg-danger-bg hover:text-danger"
                      >
                        <TrashIcon size={18} />
                      </button>
                    </div>
                  </li>
                );
              })}
            </ol>
          )}
          <Button type="button" variant="outline" className="mt-4" onClick={onAddExercise}><PlusIcon size={18} />{t("workoutPlans.manage.addExercise")}</Button>
        </>
      )}
    </SectionCard>
  );
}
