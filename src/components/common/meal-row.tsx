"use client";

import { AppleIcon, DropIcon, DumbbellIcon, FlameIcon, WheatIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { formatNumber } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { useMedia } from "@/lib/media-store";
import { riseStyle } from "@/lib/motion";
import type { Macros, Meal } from "@/types/content";

/** The id a meal photo is stored under. */
export const mealMediaId = (mealId: string) => `meal:${mealId}`;

// A soft tint per time of day, so rows without a photo still look different from one another.
const tint: Record<Meal["slot"], string> = {
  early: "bg-chart-yellow/20", breakfast: "bg-primary/20", midMorning: "bg-subtle", lunch: "bg-primary/15", preWorkout: "bg-chart-yellow/20",
  evening: "bg-subtle", postWorkout: "bg-primary/20", dinner: "bg-primary/10", bedtime: "bg-subtle",
};

type Stats = Macros & { kcal: number };

/** Protein, carbs, fats and calories in one row: a small icon, a label and the number. */
export function MacroRow({ stats, className }: { stats: Stats; className?: string }) {
  const { t } = useLocale();
  const items = [
    { key: "protein", icon: DumbbellIcon, label: t("nutrition.protein"), value: `${formatNumber(stats.protein)}g` },
    { key: "carbs", icon: WheatIcon, label: t("nutrition.carbs"), value: `${formatNumber(stats.carbs)}g` },
    { key: "fat", icon: DropIcon, label: t("nutrition.fat"), value: `${formatNumber(stats.fat)}g` },
    { key: "kcal", icon: FlameIcon, label: t("nutrition.calories"), value: formatNumber(stats.kcal) },
  ];
  return (
    <dl className={cn("grid grid-cols-4 gap-2", className)}>
      {items.map(({ key, icon: Icon, label, value }) => (
        <div key={key} className="flex flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2">
          <Icon size={26} className="shrink-0 text-foreground" />
          <div>
            <dt className="text-[11px] font-semibold uppercase tracking-wide text-muted">{label}</dt>
            <dd className="text-base font-bold leading-tight">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}

type Props = {
  meal: Meal;
  index?: number;
  /** Put the photo on the right instead of the left (desktop only). */
  flip?: boolean;
  /** Extra content under the text, such as upload buttons for the owner. */
  footer?: React.ReactNode;
};

/** One meal as a row: photo on one side, name, food list and nutrition numbers on the other. */
export function MealRow({ meal, index = 0, flip = false, footer }: Props) {
  const { locale, t } = useLocale();
  const photo = useMedia(mealMediaId(meal.id));
  const name = t(`slot.${meal.slot}`);
  const foods = locale === "en" ? meal.foods.en : meal.foods.hi.length ? meal.foods.hi : meal.foods.en;
  return (
    <article style={riseStyle(index)} className="rise grid items-center gap-5 py-7 first:pt-2 sm:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] sm:gap-8">
      <div className={cn("relative aspect-[4/3] w-full overflow-hidden rounded-panel ring-1 ring-ink/[0.06]", !photo && tint[meal.slot], flip && "sm:order-2")}>
        {photo ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.url} alt={t("dietPlans.photo.alt", { meal: name })} className="size-full object-cover" />
        ) : (
          <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center text-ink/25"><AppleIcon size={64} /></span>
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-4">
        <h2 className="text-xl font-extrabold uppercase tracking-[0.08em]">{name}</h2>
        <ul className="flex flex-col gap-1.5 text-[15px]">
          {foods.map((food) => (
            <li key={food} className="flex items-start gap-3">
              <span aria-hidden="true" className="mt-[0.55em] size-1.5 shrink-0 rounded-full bg-foreground" />
              <span>{food}</span>
            </li>
          ))}
        </ul>
        <MacroRow stats={meal} className="border-t border-subtle pt-4" />
        {footer && <div className="pt-1">{footer}</div>}
      </div>
    </article>
  );
}
