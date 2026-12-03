"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { CheckCircleIcon, PauseCircleIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { BodyPart, WorkoutLogStatus } from "@/types/content";

type Props = { status: WorkoutLogStatus; name: string; exercises: number; sets: number; bodyParts: BodyPart[]; firstName: string; kcal: number };

/** Shown after finishing, ending early or skipping. Calm wording: no guilt for a partial or skipped day. */
export function WorkoutSummary({ status, name, exercises, sets, bodyParts, firstName, kcal }: Props) {
  const t = useT();
  const title = status === "completed" ? "doneTitle" : status === "partial" ? "partialTitle" : "skippedTitle";
  return (
    <Card tone={status === "completed" ? "lime" : "dark"} className="relative flex flex-col gap-5 overflow-hidden p-6 md:p-8" role="status">
      <div className="flex items-center gap-3">
        {status === "completed" ? <CheckCircleIcon size={36} /> : <PauseCircleIcon size={36} />}
        <div>
          <h2 className="text-2xl font-bold leading-tight">{t(`memberWorkout.${title}`)}</h2>
          <p className="text-sm opacity-80">{name}</p>
        </div>
      </div>
      {status === "completed" && <p className="text-base font-semibold">{t("memberWorkout.wellDone", { name: firstName })}</p>}
      {status !== "completed" && <p className="text-sm opacity-80">{t(status === "partial" ? "memberWorkout.partialHint" : "memberWorkout.skippedHint")}</p>}
      {status !== "skipped" && (
        <ul className="flex flex-wrap gap-2 text-sm font-semibold">
          <li className="rounded-full bg-ink/10 px-3 py-1.5">{t("memberWorkout.summaryExercises", { count: exercises })}</li>
          <li className="rounded-full bg-ink/10 px-3 py-1.5">{t("memberWorkout.summarySets", { count: sets })}</li>
          {kcal > 0 && <li className="rounded-full bg-ink/10 px-3 py-1.5">{t("calories.about", { kcal })}</li>}
        </ul>
      )}
      {status !== "skipped" && kcal > 0 && <p className="text-xs opacity-80">{t("calories.note")}</p>}
      {status !== "skipped" && bodyParts.length > 0 && <p className="text-sm opacity-80">{t("memberWorkout.summaryParts", { parts: bodyParts.map((b) => t(`bodyPart.${b}`)).join(", ") })}</p>}
      <Link href="/member" className={buttonVariants({ variant: status === "completed" ? "secondary" : "primary", size: "lg", className: "w-full sm:w-fit" })}>{t("memberWorkout.backHome")}</Link>
    </Card>
  );
}
