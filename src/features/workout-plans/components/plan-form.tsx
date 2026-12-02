"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { FormField } from "@/components/common/form-field";
import { useT } from "@/lib/i18n/locale-provider";
import type { NewPlan } from "@/lib/stores/workout-plans";
import type { Level, WorkoutPlan } from "@/types/content";

const levels: Level[] = ["beginner", "intermediate", "advanced"];
const goals: WorkoutPlan["goal"][] = ["general", "loseWeight", "buildMuscle", "home"];
const modes: WorkoutPlan["mode"][] = ["rotation", "weekday"];

type Props = { open: boolean; onOpenChange: (open: boolean) => void; onCreate: (plan: NewPlan) => void };

export function PlanForm({ open, onOpenChange, onCreate }: Props) {
  const t = useT();
  const [nameEn, setNameEn] = useState("");
  const [nameHi, setNameHi] = useState("");
  const [description, setDescription] = useState("");
  const [mode, setMode] = useState<WorkoutPlan["mode"]>("rotation");
  const [level, setLevel] = useState<Level>("beginner");
  const [goal, setGoal] = useState<WorkoutPlan["goal"]>("general");
  const [error, setError] = useState<string>();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!nameEn.trim()) return setError(t("workoutPlans.manage.nameRequired"));
    onCreate({ name: { en: nameEn.trim(), hi: nameHi.trim() }, description: { en: description.trim(), hi: "" }, mode, level, goal });
    setNameEn(""); setNameHi(""); setDescription(""); setError(undefined);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("workoutPlans.manage.formTitle")}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("workoutPlans.manage.formHint")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-4">
            <FormField label={t("workoutPlans.manage.nameEn")} error={error}>{(a) => <Input {...a} value={nameEn} onChange={(e) => { setNameEn(e.target.value); setError(undefined); }} autoComplete="off" />}</FormField>
            <FormField label={t("workoutPlans.manage.nameHi")}>{(a) => <Input {...a} value={nameHi} onChange={(e) => setNameHi(e.target.value)} autoComplete="off" />}</FormField>
            <FormField label={t("workoutPlans.manage.description")}>{(a) => <Textarea {...a} rows={2} value={description} placeholder={t("workoutPlans.manage.descriptionPlaceholder")} onChange={(e) => setDescription(e.target.value)} />}</FormField>
            <FormField label={t("workoutPlans.manage.mode")} hint={t(mode === "rotation" ? "workoutPlans.modeHintRotation" : "workoutPlans.modeHintWeekday")}>
              {(a) => <Select {...a} value={mode} onChange={(e) => setMode(e.target.value as WorkoutPlan["mode"])}>{modes.map((m) => <option key={m} value={m}>{t(`workoutPlans.mode.${m}`)}</option>)}</Select>}
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label={t("workoutPlans.manage.level")}>{(a) => <Select {...a} value={level} onChange={(e) => setLevel(e.target.value as Level)}>{levels.map((l) => <option key={l} value={l}>{t(`level.${l}`)}</option>)}</Select>}</FormField>
              <FormField label={t("workoutPlans.manage.goal")}>{(a) => <Select {...a} value={goal} onChange={(e) => setGoal(e.target.value as WorkoutPlan["goal"])}>{goals.map((g) => <option key={g} value={g}>{t(`workoutPlans.goal.${g}`)}</option>)}</Select>}</FormField>
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose asChild><Button type="button" variant="ghost">{t("common.cancel")}</Button></DialogClose>
            <Button type="submit">{t("workoutPlans.manage.add")}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
