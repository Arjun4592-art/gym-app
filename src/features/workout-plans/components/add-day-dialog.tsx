"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/common/form-field";
import { useT } from "@/lib/i18n/locale-provider";
import type { L, Weekday, WorkoutPlan } from "@/types/content";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  plan: WorkoutPlan;
  onAdd: (day: { name: L; rest: boolean; weekday?: Weekday }) => void;
};

const allWeekdays: Weekday[] = [1, 2, 3, 4, 5, 6, 7];

export function AddDayDialog({ open, onOpenChange, plan, onAdd }: Props) {
  const t = useT();
  const freeWeekdays = allWeekdays.filter((d) => !plan.days.some((x) => x.weekday === d));
  const needsWeekday = plan.mode === "weekday";
  const [nameEn, setNameEn] = useState("");
  const [nameHi, setNameHi] = useState("");
  const [type, setType] = useState<"training" | "rest">("training");
  const [weekday, setWeekday] = useState("");
  const [errors, setErrors] = useState<{ name?: string; weekday?: string }>({});

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const name = nameEn.trim();
    const next: typeof errors = {};
    if (!name) next.name = t("workoutPlans.manage.dayNameRequired");
    else if (plan.days.some((d) => d.name.en.toLowerCase() === name.toLowerCase())) next.name = t("workoutPlans.manage.dayNameTaken");
    if (needsWeekday && !weekday) next.weekday = t("workoutPlans.manage.noWeekdays");
    setErrors(next);
    if (next.name || next.weekday) return;
    onAdd({ name: { en: name, hi: nameHi.trim() }, rest: type === "rest", weekday: needsWeekday ? (Number(weekday) as Weekday) : undefined });
    setNameEn(""); setNameHi(""); setWeekday("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("workoutPlans.manage.addDayTitle")}</DialogTitle>
          <DialogDescription className="sr-only">{t("workoutPlans.manage.addDay")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-4">
            <FormField label={t("workoutPlans.manage.dayName")} error={errors.name}>
              {(a) => <Input {...a} value={nameEn} placeholder={t("workoutPlans.manage.dayNamePlaceholder")} onChange={(e) => setNameEn(e.target.value)} autoComplete="off" />}
            </FormField>
            <FormField label={`${t("workoutPlans.manage.dayName")} (Hinglish)`}>{(a) => <Input {...a} value={nameHi} onChange={(e) => setNameHi(e.target.value)} autoComplete="off" />}</FormField>
            <FormField label={t("workoutPlans.manage.dayType")}>
              {(a) => (
                <Select {...a} value={type} onChange={(e) => setType(e.target.value as "training" | "rest")}>
                  <option value="training">{t("workoutPlans.manage.training")}</option>
                  <option value="rest">{t("workoutPlans.manage.rest")}</option>
                </Select>
              )}
            </FormField>
            {needsWeekday && (
              <FormField label={t("workoutPlans.manage.weekday")} error={errors.weekday} hint={freeWeekdays.length === 0 ? t("workoutPlans.manage.noWeekdays") : undefined}>
                {(a) => (
                  <Select {...a} value={weekday} onChange={(e) => setWeekday(e.target.value)} disabled={freeWeekdays.length === 0}>
                    <option value="" />
                    {freeWeekdays.map((d) => <option key={d} value={d}>{t(`weekday.d${d}`)}</option>)}
                  </Select>
                )}
              </FormField>
            )}
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose asChild><Button type="button" variant="ghost">{t("common.cancel")}</Button></DialogClose>
            <Button type="submit">{t("workoutPlans.manage.addDay")}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
