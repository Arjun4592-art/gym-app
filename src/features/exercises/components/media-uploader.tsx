"use client";

import { ExerciseMedia } from "@/components/common/exercise-media";
import { MediaFileButtons } from "@/components/common/media-file-buttons";
import { InfoIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { MEDIA_ACCEPT, useMedia } from "@/lib/media-store";

/** Upload, replace or remove the demo video or GIF for one exercise. */
export function MediaUploader({ exerciseId, name }: { exerciseId: string; name: string }) {
  const t = useT();
  const media = useMedia(exerciseId);
  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">{t("exercises.media.title")}</h3>
      <ExerciseMedia exerciseId={exerciseId} name={name} />
      {!media && <p className="rounded-control bg-subtle/60 p-4 text-sm text-muted">{t("exercises.media.empty")}</p>}
      <MediaFileButtons
        mediaId={exerciseId}
        accept={MEDIA_ACCEPT}
        labels={{
          upload: t("exercises.media.upload"), replace: t("exercises.media.replace"), remove: t("exercises.media.remove"), saving: t("exercises.media.saving"),
          uploaded: t("exercises.media.uploaded"), removed: t("exercises.media.removed"), errType: t("exercises.media.errType"), errSize: t("exercises.media.errSize"), errSave: t("exercises.media.errSave"),
        }}
      />
      <p className="flex items-start gap-2 text-xs text-muted"><InfoIcon size={16} className="mt-0.5 shrink-0" />{t("exercises.media.hint")} {t("exercises.media.sampleNote")}</p>
    </section>
  );
}
