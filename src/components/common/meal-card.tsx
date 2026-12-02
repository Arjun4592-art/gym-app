"use client";

import { Card } from "@/components/ui/card";
import { AppleIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { useMedia } from "@/lib/media-store";
import { riseStyle } from "@/lib/motion";
import type { Meal } from "@/types/content";

/** The id a meal photo is stored under. */
export const mealMediaId = (mealId: string) => `meal:${mealId}`;

// A soft tint per time of day, so cards without a photo still look different from one another.
const tint: Record<Meal["slot"], string> = {
  early: "bg-chart-yellow/20", breakfast: "bg-primary/20", midMorning: "bg-subtle", lunch: "bg-primary/15", preWorkout: "bg-chart-yellow/20",
  evening: "bg-subtle", postWorkout: "bg-primary/20", dinner: "bg-primary/10", bedtime: "bg-subtle",
};

type Props = { meal: Meal; index?: number; /** Extra content under the text, such as upload buttons for the owner. */ footer?: React.ReactNode };

/** One meal as a card with a photo area on top. Shows a tinted placeholder until a photo is added. */
export function MealCard({ meal, index = 0, footer }: Props) {
  const { locale, t } = useLocale();
  const photo = useMedia(mealMediaId(meal.id));
  const name = t(`slot.${meal.slot}`);
  return (
    <Card padding="none" style={riseStyle(index)} className="rise flex h-full flex-col overflow-hidden ring-1 ring-ink/[0.04]">
      <div className={cn("relative aspect-[16/9] w-full overflow-hidden", !photo && tint[meal.slot])}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.url} alt={t("dietPlans.photo.alt", { meal: name })} className="size-full object-cover" />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-ink/25"><AppleIcon size={56} /></span>
        )}
        <span className="absolute right-3 top-3 rounded-full bg-card/95 px-3 py-1 text-xs font-bold shadow-card">{formatNumber(meal.kcal)} kcal</span>
      </div>
      <div className="flex flex-1 flex-col gap-2 p-5">
        <h2 className="text-lg font-bold leading-snug">{name}</h2>
        <p className="text-sm text-muted">{localized(meal.items, locale)}</p>
        {footer && <div className="mt-auto pt-3">{footer}</div>}
      </div>
    </Card>
  );
}
