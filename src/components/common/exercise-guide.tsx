"use client";

import { ExerciseMedia } from "@/components/common/exercise-media";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized, localizedList } from "@/lib/i18n/localized";
import type { ExerciseGuide as Guide } from "@/types/content";

/** The six-part exercise entry (setup, movement, breathing, mistakes, tip, beginner option). */
type Props = { guide: Guide; exercise?: { id: string; name: string } };

export function ExerciseGuide({ guide, exercise }: Props) {
  const { locale, t } = useLocale();
  const movement = localizedList(guide.movement, locale);
  const mistakes = localizedList(guide.mistakes, locale);
  return (
    <div className="flex flex-col gap-5 text-sm">
      {exercise && <ExerciseMedia exerciseId={exercise.id} name={exercise.name} />}
      <Block title={t("guide.setup")}>
        <p>{localized(guide.setup, locale)}</p>
      </Block>
      <Block title={t("guide.movement")}>
        <ol className="flex flex-col gap-2">
          {movement.map((line, i) => (
            <li key={line} className="flex gap-3">
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-primary">{i + 1}</span>
              <span className="pt-0.5">{line}</span>
            </li>
          ))}
        </ol>
      </Block>
      <Block title={t("guide.breathing")}>
        <p>{localized(guide.breathing, locale)}</p>
      </Block>
      <Block title={t("guide.mistakes")}>
        <ul className="flex list-disc flex-col gap-1.5 pl-5 marker:text-muted">
          {mistakes.map((line) => <li key={line}>{line}</li>)}
        </ul>
      </Block>
      <div className="rounded-control bg-primary/15 p-4">
        <p className="text-xs font-semibold text-muted">{t("guide.tip")}</p>
        <p className="mt-1 font-medium">{localized(guide.tip, locale)}</p>
      </div>
      <Block title={t("guide.beginner")}>
        <p>{localized(guide.beginner, locale)}</p>
      </Block>
    </div>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted">{title}</h3>
      {children}
    </section>
  );
}
