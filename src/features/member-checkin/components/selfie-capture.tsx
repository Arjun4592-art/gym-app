"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { CameraIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

const WIDTH = 480;

/** Shrinks a picture to a small JPEG so many of them fit in browser storage. */
function toSmallJpeg(source: CanvasImageSource, w: number, h: number) {
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = Math.round((WIDTH * h) / w);
  canvas.getContext("2d")?.drawImage(source, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.6);
}

type Props = { value: string | null; onChange: (dataUrl: string | null) => void };

/**
 * Takes a selfie from the live front camera, so an old photo cannot be picked from the gallery.
 * If the camera is blocked, the phone's own camera app opens instead through the file picker.
 */
export function SelfieCapture({ value, onChange }: Props) {
  const t = useT();
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [live, setLive] = useState(false);
  const [blocked, setBlocked] = useState(false);

  const stop = useCallback(() => {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setLive(false);
  }, []);

  useEffect(() => stop, [stop]);

  async function open() {
    setBlocked(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
      streamRef.current = stream;
      setLive(true);
      // The video element appears on the next render, so attach the stream after it exists.
      requestAnimationFrame(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          void videoRef.current.play();
        }
      });
    } catch {
      setBlocked(true);
    }
  }

  function snap() {
    const video = videoRef.current;
    if (!video || !video.videoWidth) return;
    onChange(toSmallJpeg(video, video.videoWidth, video.videoHeight));
    stop();
  }

  async function fromFile(file: File | undefined) {
    if (!file) return;
    try {
      const bitmap = await createImageBitmap(file);
      onChange(toSmallJpeg(bitmap, bitmap.width, bitmap.height));
    } catch {
      setBlocked(true);
    }
  }

  if (value) {
    return (
      <div className="flex flex-col items-start gap-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={value} alt={t("checkin.selfieAlt")} className="aspect-[4/3] w-full max-w-xs rounded-control object-cover" />
        <Button type="button" variant="outline" onClick={() => (onChange(null), void open())}>{t("checkin.retake")}</Button>
      </div>
    );
  }

  if (live) {
    return (
      <div className="flex flex-col items-start gap-3">
        <video ref={videoRef} muted playsInline aria-label={t("checkin.cameraAria")} className="aspect-[4/3] w-full max-w-xs -scale-x-100 rounded-control bg-ink object-cover" />
        <div className="flex gap-3">
          <Button type="button" onClick={snap}><CameraIcon size={18} />{t("checkin.snap")}</Button>
          <Button type="button" variant="ghost" onClick={stop}>{t("common.cancel")}</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <Button type="button" variant="outline" onClick={open}><CameraIcon size={18} />{t("checkin.openCamera")}</Button>
      {blocked && (
        <div className="flex flex-col gap-2 rounded-control bg-warning-bg p-3 text-sm text-warning" role="alert">
          <p>{t("checkin.cameraBlocked")}</p>
          <label className="inline-flex min-h-11 cursor-pointer items-center font-semibold underline underline-offset-4">
            {t("checkin.useCameraApp")}
            <input type="file" accept="image/*" capture="user" className="sr-only" onChange={(e) => void fromFile(e.target.files?.[0])} />
          </label>
        </div>
      )}
    </div>
  );
}
