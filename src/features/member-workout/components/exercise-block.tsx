"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { ExerciseGuide } from "@/components/common/exercise-guide";
import { CheckCircleIcon, ChevronDownIcon, FlameIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import type { DayView } from "../queries";

export type SetState = { kg: string; reps: string; done: boolean };

type Props = {
  item: DayView["exercises"][number];
  sets: SetState[];
  disabled: boolean;
  /** Estimated calories burned so far on this exercise. Zero until a set is done. */
  kcal: number;
  onChange: (index: number, patch: Partial<SetState>) => void;
};

export function ExerciseBlock({ item, sets, disabled, kcal, onChange }: Props) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const { exercise } = item;
  const complete = sets.every((s) => s.done);
  return (
    <Card className="flex flex-col gap-4 ring-1 ring-ink/[0.04]">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-lg font-bold leading-snug">{exercise.name}</h3>
          <p className="mt-1 text-sm text-muted">
            {t("memberWorkout.target", { sets: item.sets, reps: item.reps })}
            {item.restSec > 0 && ` · ${t("memberWorkout.rest", { sec: item.restSec })}`}
          </p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          {complete && <Badge tone="success"><CheckCircleIcon size={14} strokeWidth={2} />{t("memberWorkout.exerciseDone")}</Badge>}
          {kcal > 0 && <Badge tone="neutral"><FlameIcon size={14} strokeWidth={2} />{t("calories.about", { kcal })}</Badge>}
        </div>
      </div>
      <ul className="flex flex-col gap-2">
        {sets.map((s, i) => (
          <li key={i} className={cn("flex items-center gap-3 rounded-control p-2 transition-colors", s.done ? "bg-success-bg/60" : "bg-subtle/50")}>
            <Checkbox
              checked={s.done}
              disabled={disabled}
              aria-label={t("memberWorkout.markSet", { n: i + 1 })}
              onChange={(e) => onChange(i, { done: e.target.checked })}
            />
            <span className="w-14 shrink-0 text-sm font-semibold">{t("memberWorkout.set", { n: i + 1 })}</span>
            <Input
              inputMode="decimal"
              aria-label={`${t("memberWorkout.weight")}, ${t("memberWorkout.set", { n: i + 1 })}`}
              placeholder="kg"
              disabled={disabled}
              value={s.kg}
              onChange={(e) => onChange(i, { kg: e.target.value.replace(/[^\d.]/g, "") })}
              className="h-11 min-w-0 flex-1 text-center"
            />
            <Input
              inputMode="numeric"
              aria-label={`${t("memberWorkout.reps")}, ${t("memberWorkout.set", { n: i + 1 })}`}
              placeholder={t("memberWorkout.reps")}
              disabled={disabled}
              value={s.reps}
              onChange={(e) => onChange(i, { reps: e.target.value.replace(/\D/g, "") })}
              className="h-11 min-w-0 flex-1 text-center"
            />
          </li>
        ))}
      </ul>
      {exercise.guide && (
        <div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            className="inline-flex min-h-11 items-center gap-2 rounded-full text-sm font-semibold text-foreground underline-offset-4 hover:underline"
          >
            {open ? t("memberWorkout.hideSteps") : t("memberWorkout.showSteps")}
            <ChevronDownIcon size={18} className={cn("transition-transform duration-200", open && "rotate-180")} />
          </button>
          {open && <div className="mt-3 border-t border-subtle pt-4"><ExerciseGuide guide={exercise.guide} exercise={exercise} /></div>}
        </div>
      )}
    </Card>
  );
}
