"use client";

import { useExerciseLinks } from "@/lib/stores/exercise-links";
import { parseVideoLink } from "@/lib/video-link";
import { useExerciseMedia } from "@/lib/media-store";
import { useT } from "@/lib/i18n/locale-provider";

/** Shows the demo clip for an exercise, if one was uploaded. Shows nothing when there is none. */
export function ExerciseMedia({ exerciseId, name }: { exerciseId: string; name: string }) {
  const t = useT();
  const media = useExerciseMedia(exerciseId);
  const link = useExerciseLinks()[exerciseId];
  const parsed = link ? parseVideoLink(link) : null;
  // An uploaded file wins. Otherwise the pasted link is shown: a YouTube player or a plain video file.
  if (!media && parsed) {
    return (
      <div className="overflow-hidden rounded-control bg-ink">
        {parsed.kind === "youtube" ? (
          <iframe
            src={parsed.embedUrl}
            title={t("exercises.media.videoLabel", { name })}
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
            className="aspect-video w-full"
          />
        ) : (
          <video src={parsed.url} controls muted playsInline loop preload="metadata" aria-label={t("exercises.media.videoLabel", { name })} className="max-h-[360px] w-full object-contain" />
        )}
      </div>
    );
  }
  if (!media) return null;
  return (
    <div className="overflow-hidden rounded-control bg-ink">
      {media.kind === "video" ? (
        <video src={media.url} controls muted playsInline loop preload="metadata" aria-label={t("exercises.media.videoLabel", { name })} className="max-h-[360px] w-full object-contain" />
      ) : (
        // A GIF cannot be paused, so it is shown as a plain image with a text alternative.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={media.url} alt={t("exercises.media.imageAlt", { name })} className="max-h-[360px] w-full object-contain" />
      )}
    </div>
  );
}
