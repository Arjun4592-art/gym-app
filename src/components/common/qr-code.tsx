"use client";

import QRCode from "qrcode";
import { useMemo } from "react";
import { cn } from "@/lib/cn";

type QrCodeProps = { value: string; label: string; className?: string };

/** Draws a QR code as an SVG path. No markup is injected, and the colour follows the text colour token. */
export function QrCode({ value, label, className }: QrCodeProps) {
  const { size, path } = useMemo(() => {
    const { modules } = QRCode.create(value, { errorCorrectionLevel: "M" });
    let d = "";
    for (let row = 0; row < modules.size; row++) for (let col = 0; col < modules.size; col++) if (modules.get(row, col)) d += `M${col} ${row}h1v1h-1z`;
    return { size: modules.size, path: d };
  }, [value]);
  return (
    <svg role="img" aria-label={label} viewBox={`-2 -2 ${size + 4} ${size + 4}`} shapeRendering="crispEdges" className={cn("text-ink", className)}>
      <path d={path} fill="currentColor" />
    </svg>
  );
}
