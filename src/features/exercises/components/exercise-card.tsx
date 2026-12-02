"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { CheckCircleIcon, ClockIcon, DumbbellIcon, VideoIcon } from "@/components/icons";
import { useExerciseMedia } from "@/lib/media-store";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { Exercise } from "@/types/content";

type Props = { exercise: Exercise; index: number; onOpen: () => void };

export function ExerciseCard({ exercise, index, onOpen }: Props) {
  const t = useT();
  const reviewed = exercise.status === "reviewed";
  const media = useExerciseMedia(exercise.id);
  return (
    <button type="button" onClick={onOpen} aria-label={`${t("exercises.details")}: ${exercise.name}`} className="block w-full text-left">
      <Card style={riseStyle(index)} className="rise lift flex h-full flex-col gap-4 p-5 ring-1 ring-ink/[0.04]">
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex size-11 items-center justify-center rounded-full bg-subtle/70"><DumbbellIcon size={22} /></span>
          <Badge tone={reviewed ? "success" : "warning"}>
            {reviewed ? <CheckCircleIcon size={14} strokeWidth={2} /> : <ClockIcon size={14} strokeWidth={2} />}
            {t(reviewed ? "exercises.reviewed" : "exercises.draft")}
          </Badge>
        </div>
        <div>
          <h3 className="text-base font-bold leading-snug">{exercise.name}</h3>
          <p className="mt-1 text-sm text-muted">{t(`bodyPart.${exercise.bodyPart}`)} · {t(`equipment.${exercise.equipment}`)}</p>
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-2">
          <Badge tone="neutral">{t(`level.${exercise.level}`)}</Badge>
          {media && <Badge tone="info"><VideoIcon size={14} strokeWidth={2} />{t("exercises.media.badge")}</Badge>}
        </div>
      </Card>
    </button>
  );
}
