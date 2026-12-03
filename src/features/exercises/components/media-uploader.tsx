"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { ExerciseMedia } from "@/components/common/exercise-media";
import { FormField } from "@/components/common/form-field";
import { MediaFileButtons } from "@/components/common/media-file-buttons";
import { InfoIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { MEDIA_ACCEPT, useMedia } from "@/lib/media-store";
import { exerciseLinkActions, useExerciseLinks } from "@/lib/stores/exercise-links";
import { parseVideoLink } from "@/lib/video-link";

/** Upload, replace or remove the demo video or GIF for one exercise. */
export function MediaUploader({ exerciseId, name }: { exerciseId: string; name: string }) {
  const t = useT();
  const media = useMedia(exerciseId);
  const savedLink = useExerciseLinks()[exerciseId] ?? "";
  const [draft, setDraft] = useState<string | null>(null);
  const [linkError, setLinkError] = useState<string | undefined>();
  const link = draft ?? savedLink;

  function saveLink() {
    if (!parseVideoLink(link)) return setLinkError(t("exercises.media.linkInvalid"));
    setLinkError(undefined);
    exerciseLinkActions.set(exerciseId, link.trim());
    setDraft(null);
    toast(t("exercises.media.linkSaved"));
  }

  return (
    <section className="flex flex-col gap-3">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-muted">{t("exercises.media.title")}</h3>
      <ExerciseMedia exerciseId={exerciseId} name={name} />
      {!media && !savedLink && <p className="rounded-control bg-subtle/60 p-4 text-sm text-muted">{t("exercises.media.empty")}</p>}
      <MediaFileButtons
        mediaId={exerciseId}
        accept={MEDIA_ACCEPT}
        labels={{
          upload: t("exercises.media.upload"), replace: t("exercises.media.replace"), remove: t("exercises.media.remove"), saving: t("exercises.media.saving"),
          uploaded: t("exercises.media.uploaded"), removed: t("exercises.media.removed"), errType: t("exercises.media.errType"), errSize: t("exercises.media.errSize"), errSave: t("exercises.media.errSave"),
        }}
      />
      <div className="flex flex-col gap-3 border-t border-subtle pt-4">
        <FormField label={t("exercises.media.linkLabel")} hint={t("exercises.media.linkHint")} error={linkError}>
          {(a) => <Input {...a} type="url" inputMode="url" placeholder="https://www.youtube.com/watch?v=..." value={link} onChange={(e) => setDraft(e.target.value)} />}
        </FormField>
        <div className="flex flex-wrap gap-3">
          <Button type="button" variant="outline" size="pill" onClick={saveLink} disabled={!link.trim()}>{t("exercises.media.linkSave")}</Button>
          {savedLink && <Button type="button" variant="ghost" size="pill" onClick={() => (exerciseLinkActions.remove(exerciseId), setDraft(null), setLinkError(undefined), toast(t("exercises.media.linkRemoved")))}>{t("exercises.media.linkRemove")}</Button>}
        </div>
      </div>
      <p className="flex items-start gap-2 text-xs text-muted"><InfoIcon size={16} className="mt-0.5 shrink-0" />{t("exercises.media.hint")} {t("exercises.media.sampleNote")}</p>
    </section>
  );
}
