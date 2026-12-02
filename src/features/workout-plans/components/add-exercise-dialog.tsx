"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/common/form-field";
import { bodyParts } from "@/data/sample-exercises";
import { useT } from "@/lib/i18n/locale-provider";
import type { Exercise, PlanExercise } from "@/types/content";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  dayName: string;
  exercises: Exercise[];
  onAdd: (item: PlanExercise, exercise: Exercise) => void;
};

export function AddExerciseDialog({ open, onOpenChange, dayName, exercises, onAdd }: Props) {
  const t = useT();
  const [exerciseId, setExerciseId] = useState("");
  const [sets, setSets] = useState("3");
  const [reps, setReps] = useState("10-12");
  const [rest, setRest] = useState("75");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const chosen = exercises.find((e) => e.id === exerciseId);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const n = Number(sets), r = Number(rest);
    const next: Record<string, string> = {};
    if (!chosen) next.exercise = t("workoutPlans.manage.exerciseRequired");
    if (!(Number.isInteger(n) && n >= 1 && n <= 10)) next.sets = t("workoutPlans.manage.setsInvalid");
    if (!reps.trim()) next.reps = t("workoutPlans.manage.repsRequired");
    if (!(Number.isFinite(r) && r >= 0 && r <= 600)) next.rest = t("workoutPlans.manage.restInvalid");
    setErrors(next);
    if (Object.keys(next).length || !chosen) return;
    onAdd({ exerciseId: chosen.id, sets: n, reps: reps.trim(), restSec: r }, chosen);
    setExerciseId("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("workoutPlans.manage.addExerciseTitle", { day: dayName })}</DialogTitle>
          <DialogDescription className="sr-only">{t("workoutPlans.manage.addExercise")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-4">
            <FormField label={t("workoutPlans.manage.exercise")} error={errors.exercise}>
              {(a) => (
                <Select {...a} value={exerciseId} onChange={(e) => setExerciseId(e.target.value)}>
                  <option value="">{t("workoutPlans.manage.choose")}</option>
                  {bodyParts.map((part) => (
                    <optgroup key={part} label={t(`bodyPart.${part}`)}>
                      {exercises.filter((e) => e.bodyPart === part).map((e) => <option key={e.id} value={e.id}>{e.name}{e.status === "draft" ? ` (${t("exercises.draft")})` : ""}</option>)}
                    </optgroup>
                  ))}
                </Select>
              )}
            </FormField>
            {chosen?.status === "draft" && <p className="rounded-control bg-warning-bg p-3 text-sm text-warning">{t("workoutPlans.manage.draftWarn")}</p>}
            <div className="grid gap-4 sm:grid-cols-3">
              <FormField label={t("workoutPlans.manage.sets")} error={errors.sets}>{(a) => <Input {...a} inputMode="numeric" value={sets} onChange={(e) => setSets(e.target.value.replace(/\D/g, ""))} />}</FormField>
              <FormField label={t("workoutPlans.manage.reps")} hint={t("workoutPlans.manage.repsHint")} error={errors.reps}>{(a) => <Input {...a} value={reps} onChange={(e) => setReps(e.target.value)} />}</FormField>
              <FormField label={t("workoutPlans.manage.restSec")} error={errors.rest}>{(a) => <Input {...a} inputMode="numeric" value={rest} onChange={(e) => setRest(e.target.value.replace(/\D/g, ""))} />}</FormField>
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose asChild><Button type="button" variant="ghost">{t("common.cancel")}</Button></DialogClose>
            <Button type="submit">{t("workoutPlans.manage.addExercise")}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
