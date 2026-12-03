"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/common/page-header";
import { EmptyState } from "@/components/common/empty-state";
import { DumbbellIcon, FlameIcon, InfoIcon, MoonIcon } from "@/components/icons";
import { exerciseKcal } from "@/lib/calories";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import type { WorkoutLogStatus } from "@/types/content";
import type { DayView, MemberWorkoutData } from "../queries";
import { ExerciseBlock, type SetState } from "./exercise-block";
import { GymTimePicker } from "./gym-time-picker";
import { RecentParts } from "./recent-parts";
import { WorkoutSummary } from "./workout-summary";

const firstNumber = (reps: string) => reps.match(/\d+/)?.[0] ?? "";
const freshSets = (day: DayView) => Object.fromEntries(day.exercises.map((x) => [x.exercise.id, Array.from({ length: x.sets }, () => ({ kg: "", reps: firstNumber(x.reps), done: false }))]));

export function WorkoutGuide({ data }: { data: MemberWorkoutData }) {
  const { locale, t } = useLocale();
  const [trainAnyway, setTrainAnyway] = useState(false);
  const day = data.isRest && !trainAnyway ? null : trainAnyway ? data.alternative : data.today;
  const [sets, setSets] = useState<Record<string, SetState[]>>(() => (data.today ? freshSets(data.today) : {}));
  const [finished, setFinished] = useState<WorkoutLogStatus | null>(null);

  const totals = useMemo(() => {
    const all = Object.values(sets).flat();
    return { done: all.filter((s) => s.done).length, total: all.length };
  }, [sets]);

  // Calories burned: an estimate from the member's weight, the sets they ticked and the rest between them.
  const kcalById = useMemo(() => {
    const out: Record<string, number> = {};
    for (const item of day?.exercises ?? []) {
      const doneReps = (sets[item.exercise.id] ?? []).filter((s) => s.done).map((s) => Number(s.reps) || 0);
      out[item.exercise.id] = doneReps.length ? exerciseKcal({ equipment: item.exercise.equipment, weightKg: data.weightKg, restSec: item.restSec, doneReps }) : 0;
    }
    return out;
  }, [day, sets, data.weightKg]);
  const totalKcal = Object.values(kcalById).reduce((a, b) => a + b, 0);

  if (!data.hasPlan || !data.today) {
    return <EmptyState icon={<DumbbellIcon size={32} />} title={t("memberWorkout.noPlan")} />;
  }

  const activeDay = day;
  const finish = (status: WorkoutLogStatus) => setFinished(status);

  function startAnyway() {
    if (data.alternative) setSets(freshSets(data.alternative));
    setTrainAnyway(true);
  }

  if (!activeDay) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title={t("memberWorkout.title")} subtitle={localized(data.today.name, locale)} />
        <Card tone="dark" className="relative flex flex-col gap-4 overflow-hidden p-6 md:p-8">
          <MoonIcon size={36} className="text-primary" />
          <h2 className="text-2xl font-bold">{t("memberWorkout.restTitle")}</h2>
          <p className="text-sm text-on-dark-muted">{t("memberWorkout.restHint")}</p>
          {data.alternative && <p className="text-sm font-semibold">{t("memberWorkout.nextDay", { name: localized(data.alternative.name, locale) })}</p>}
          <div className="flex flex-wrap gap-3">
            {data.canLog && data.alternative && <Button onClick={startAnyway}>{t("memberWorkout.trainAnyway")}</Button>}
            <Link href="/member/workout/history" className={buttonVariants({ variant: "outline" })}>{t("memberWorkout.history")}</Link>
          </div>
        </Card>
        <RecentParts recent={data.recent} />
      </div>
    );
  }

  if (finished) {
    return (
      <div className="flex flex-col gap-6">
        <WorkoutSummary
          status={finished}
          name={localized(activeDay.name, locale)}
          exercises={Object.values(sets).filter((s) => s.some((x) => x.done)).length}
          sets={totals.done}
          bodyParts={activeDay.bodyParts}
          firstName={data.firstName}
          kcal={totalKcal}
        />
      </div>
    );
  }

  const update = (id: string, index: number, patch: Partial<SetState>) =>
    setSets((cur) => ({ ...cur, [id]: cur[id].map((s, i) => (i === index ? { ...s, ...patch } : s)) }));
  const empty = activeDay.exercises.length === 0;

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title={localized(activeDay.name, locale)}
        subtitle={activeDay.bodyParts.map((b) => t(`bodyPart.${b}`)).join(" · ")}
        actions={<Link href="/member/workout/history" className={buttonVariants({ variant: "outline" })}>{t("memberWorkout.history")}</Link>}
      />
      {data.canLog && <GymTimePicker memberId={data.memberId} />}
      {!data.canLog && <p className="flex items-start gap-3 rounded-control bg-warning-bg p-4 text-sm text-warning"><InfoIcon size={20} className="mt-0.5 shrink-0" />{t("memberWorkout.readOnly")}</p>}
      <p className="flex items-start gap-3 rounded-control bg-subtle/60 p-4 text-sm text-muted"><InfoIcon size={20} className="mt-0.5 shrink-0" />{t("safety.workout")} {t("safety.newPlan")}</p>
      {activeDay.hiddenCount > 0 && <p className="text-sm text-muted">{t("memberWorkout.hidden", { count: activeDay.hiddenCount })}</p>}
      {empty ? (
        <EmptyState icon={<DumbbellIcon size={32} />} title={t("memberWorkout.allHidden")} />
      ) : (
        <>
          <div className="sticky top-16 z-20 -mx-4 bg-background/90 px-4 py-3 backdrop-blur-md sm:-mx-8 sm:px-8">
            <div className="flex items-center justify-between gap-3 text-sm font-semibold">
              <span>{t("memberWorkout.progress", { done: totals.done, total: totals.total })}</span>
              {totalKcal > 0 && <span className="inline-flex items-center gap-1.5 text-muted"><FlameIcon size={16} />{t("calories.about", { kcal: totalKcal })}</span>}
            </div>
            <Progress value={totals.total ? (totals.done / totals.total) * 100 : 0} label={t("memberWorkout.progressAria")} className="mt-2" />
          </div>
          <ul className="flex flex-col gap-4">
            {activeDay.exercises.map((item) => (
              <li key={item.exercise.id}>
                <ExerciseBlock item={item} sets={sets[item.exercise.id] ?? []} disabled={!data.canLog} kcal={kcalById[item.exercise.id] ?? 0} onChange={(i, patch) => update(item.exercise.id, i, patch)} />
              </li>
            ))}
          </ul>
          {data.canLog && (
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button size="lg" className="sm:flex-1" onClick={() => finish("completed")} disabled={totals.done === 0}>{t("memberWorkout.finish")}</Button>
              <Button size="lg" variant="outline" onClick={() => finish("partial")} disabled={totals.done === 0}>{t("memberWorkout.endEarly")}</Button>
              <Button size="lg" variant="ghost" onClick={() => finish("skipped")}>{t("memberWorkout.skip")}</Button>
            </div>
          )}
        </>
      )}
      <RecentParts recent={data.recent} />
    </div>
  );
}
