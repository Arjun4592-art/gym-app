"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { TrashIcon, UploadIcon } from "@/components/icons";
import { checkMediaFile, removeMedia, saveMedia, useMedia } from "@/lib/media-store";

type Labels = { upload: string; replace: string; remove: string; saving: string; uploaded: string; removed: string; errType: string; errSize: string; errSave: string };

type Props = {
  mediaId: string;
  accept: string;
  labels: Labels;
  imagesOnly?: boolean;
  maxBytes?: number;
  size?: "default" | "pill";
};

/** Upload, replace and remove buttons for one stored file. Checks type and size before saving. */
export function MediaFileButtons({ mediaId, accept, labels, imagesOnly, maxBytes, size = "default" }: Props) {
  const media = useMedia(mediaId);
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string>();
  const [busy, setBusy] = useState(false);

  async function pick(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    const check = checkMediaFile(file, { imagesOnly, maxBytes });
    if (check !== "ok") return setError(check === "type" ? labels.errType : labels.errSize);
    setError(undefined);
    setBusy(true);
    try {
      await saveMedia(mediaId, file);
      toast(labels.uploaded);
    } catch {
      setError(labels.errSave);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <input ref={input} type="file" accept={accept} onChange={pick} className="sr-only" tabIndex={-1} aria-hidden="true" />
      <div className="flex flex-wrap gap-2">
        <Button type="button" variant="secondary" size={size} loading={busy} onClick={() => input.current?.click()}>
          <UploadIcon size={18} />
          {busy ? labels.saving : media ? labels.replace : labels.upload}
        </Button>
        {media && (
          <Button type="button" variant="outline" size={size} onClick={async () => { await removeMedia(mediaId); toast(labels.removed); }}>
            <TrashIcon size={18} />{labels.remove}
          </Button>
        )}
      </div>
      {error && <p role="alert" className="text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}
