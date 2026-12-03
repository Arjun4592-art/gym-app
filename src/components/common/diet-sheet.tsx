"use client";

import { FlameIcon } from "@/components/icons";
import { formatNumber } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import type { DietPlan, Meal } from "@/types/content";
import { MealRow } from "./meal-row";

/** Day total for the sheet, worked out from the meals. */
export function sheetTotals(meals: Meal[]) {
  return meals.reduce(
    (sum, meal) => ({ kcal: sum.kcal + meal.kcal, protein: sum.protein + meal.protein, carbs: sum.carbs + meal.carbs, fat: sum.fat + meal.fat }),
    { kcal: 0, protein: 0, carbs: 0, fat: 0 },
  );
}

type Props = {
  plan: DietPlan;
  title: string;
  /** Extra content under each meal, such as upload buttons for the owner. */
  renderFooter?: (meal: Meal) => React.ReactNode;
};

/** The whole day as one printed-style sheet: a title, every meal in order, then the day total. */
export function DietSheet({ plan, title, renderFooter }: Props) {
  const { locale, t } = useLocale();
  const total = sheetTotals(plan.meals);
  return (
    <section aria-label={title} className="rounded-panel bg-card p-5 ring-1 ring-ink/[0.04] md:p-10">
      <header className="mb-4 flex flex-col items-center gap-3 text-center">
        <h2 className="text-3xl font-extrabold uppercase tracking-[0.12em] md:text-4xl">{title}</h2>
        <div aria-hidden="true" className="flex w-full max-w-sm items-center gap-3 text-subtle">
          <span className="h-px flex-1 bg-current" />
          <span className="size-2 rotate-45 bg-primary ring-1 ring-ink/20" />
          <span className="h-px flex-1 bg-current" />
        </div>
        <p className="text-sm font-semibold text-muted">{localized(plan.name, locale)}</p>
      </header>
      <ol className="divide-y divide-subtle">
        {plan.meals.map((meal, i) => (
          <li key={meal.id}><MealRow meal={meal} index={i} footer={renderFooter?.(meal)} /></li>
        ))}
      </ol>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-chip bg-subtle/60 px-5 py-3 text-sm md:rounded-full">
        <span className="inline-flex items-center gap-2 font-extrabold uppercase tracking-wide"><FlameIcon size={18} />{t("nutrition.dailyTotal")}</span>
        <span>{t("nutrition.protein")} <b>{formatNumber(total.protein)}g</b></span>
        <span aria-hidden="true" className="text-muted">|</span>
        <span>{t("nutrition.carbs")} <b>{formatNumber(total.carbs)}g</b></span>
        <span aria-hidden="true" className="text-muted">|</span>
        <span>{t("nutrition.fat")} <b>{formatNumber(total.fat)}g</b></span>
        <span aria-hidden="true" className="text-muted">|</span>
        <span>{t("nutrition.calories")} <b>{formatNumber(total.kcal)}</b></span>
      </div>
      <p className="mt-4 text-center text-xs text-muted">{t("nutrition.estimate")}</p>
    </section>
  );
}
