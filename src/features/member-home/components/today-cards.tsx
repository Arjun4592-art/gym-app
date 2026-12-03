"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { AppleIcon, ArrowRightIcon, DumbbellIcon, FlameIcon } from "@/components/icons";
import { formatNumber } from "@/lib/format";
import { useLocale, useT } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { streakTier } from "@/lib/streak";
import type { MemberHomeData } from "../queries";

export function WorkoutCard({ workout }: { workout: MemberHomeData["workout"] }) {
  const { locale, t } = useLocale();
  return (
    <Card className="flex flex-col gap-4 ring-1 ring-ink/[0.04]">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-subtle/70"><DumbbellIcon size={22} /></span>
        <h2 className="text-lg font-bold">{t("memberHome.workoutTitle")}</h2>
      </div>
      {!workout ? (
        <p className="text-sm text-muted">{t("memberHome.noPlan")}</p>
      ) : (
        <>
          <div>
            <p className="text-xl font-bold">{workout.isRest ? t("memberHome.restToday") : localized(workout.dayName, locale)}</p>
            {workout.isRest ? (
              <p className="mt-1 text-sm text-muted">{t("memberHome.restHint")}</p>
            ) : (
              <p className="mt-2 flex flex-wrap items-center gap-1.5">
                {workout.bodyParts.map((b) => <Badge key={b}>{t(`bodyPart.${b}`)}</Badge>)}
                <span className="text-sm text-muted">{t("memberHome.exercises", { count: workout.exerciseCount })}</span>
              </p>
            )}
          </div>
          <Link href="/member/workout" className={buttonVariants({ size: "lg", className: "w-full" })}>
            {workout.isRest ? t("memberHome.workoutContinue") : t("memberHome.workoutStart")}
            <ArrowRightIcon size={18} />
          </Link>
        </>
      )}
    </Card>
  );
}

export function DietCard({ diet }: { diet: MemberHomeData["diet"] }) {
  const { locale, t } = useLocale();
  return (
    <Card className="flex flex-col gap-4 ring-1 ring-ink/[0.04]">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-subtle/70"><AppleIcon size={22} /></span>
        <h2 className="text-lg font-bold">{t("memberHome.dietTitle")}</h2>
      </div>
      {!diet ? (
        <p className="text-sm text-muted">{t("memberHome.noDiet")}</p>
      ) : (
        <>
          <div>
            <p className="text-xl font-bold">{t("memberHome.dietKcal", { kcal: formatNumber(diet.kcal) })}</p>
            <p className="mt-1 text-sm text-muted">{localized(diet.planName, locale)}</p>
            <p className="mt-2 text-xs font-semibold text-muted">{t("nutrition.macros", { protein: diet.protein, carbs: diet.carbs, fat: diet.fat })}</p>
          </div>
          <Link href="/member/diet" className={buttonVariants({ variant: "outline", size: "lg", className: "w-full" })}>
            {t("memberHome.dietSee")}
            <ArrowRightIcon size={18} />
          </Link>
        </>
      )}
    </Card>
  );
}

export function StreakCard({ streak, visits }: { streak: number; visits: number }) {
  const t = useT();
  const tier = streakTier(streak);
  return (
    <Card tone="lime" className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <span className="inline-flex size-11 items-center justify-center rounded-full bg-ink/10"><FlameIcon size={22} /></span>
        <h2 className="text-lg font-bold">{t("memberHome.streakTitle")}</h2>
      </div>
      <p className="text-[40px] font-bold leading-none">{t("memberHome.streakDays", { count: streak })}</p>
      <p className="text-sm font-medium">{t(`memberHome.streak${tier}`)}</p>
      <p className="text-xs font-semibold opacity-80">{t("memberHome.visitsMonth", { count: visits })}</p>
    </Card>
  );
}
