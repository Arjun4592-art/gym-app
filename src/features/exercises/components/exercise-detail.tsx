"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { ExerciseGuide } from "@/components/common/exercise-guide";
import { useT } from "@/lib/i18n/locale-provider";
import { MediaUploader } from "./media-uploader";
import type { Exercise } from "@/types/content";

type Props = { exercise: Exercise | null; onClose: () => void; onReview: (id: string) => void };

export function ExerciseDetail({ exercise, onClose, onReview }: Props) {
  const t = useT();
  return (
    <Dialog open={!!exercise} onOpenChange={(open) => !open && onClose()}>
      <DialogContent closeLabel={t("common.close")} className="md:w-[min(92vw,600px)]">
        {exercise && (
          <>
            <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{exercise.name}</DialogTitle>
            <DialogDescription className="mt-2 flex flex-wrap items-center gap-2">
              <Badge tone="neutral">{t(`bodyPart.${exercise.bodyPart}`)}</Badge>
              <Badge tone="neutral">{t(`equipment.${exercise.equipment}`)}</Badge>
              <Badge tone="neutral">{t(`level.${exercise.level}`)}</Badge>
            </DialogDescription>
            <div className="mt-6">
              <div className="mb-6"><MediaUploader exerciseId={exercise.id} name={exercise.name} /></div>
              {exercise.guide ? <ExerciseGuide guide={exercise.guide} /> : <p className="rounded-control bg-warning-bg p-4 text-sm text-warning">{t("guide.missing")}</p>}
            </div>
            {exercise.status === "draft" && exercise.guide && (
              <div className="mt-6 flex flex-col gap-2">
                <Button onClick={() => onReview(exercise.id)}>{t("exercises.markReviewed")}</Button>
                <p className="text-xs text-muted">{t("exercises.reviewHint")}</p>
              </div>
            )}
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
