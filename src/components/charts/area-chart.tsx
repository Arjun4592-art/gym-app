"use client";

import { useId, useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { formatInr, formatNumber } from "@/lib/format";
import { clamp, niceMax, smoothPath } from "./scale";

type Point = { label: string; value: number };

type AreaChartProps = {
  data: Point[];
  format?: "inr" | "number";
  /** Short description for screen readers. */
  label: string;
  className?: string;
};

const W = 600;
const H = 220;
const TOP = 18;
const BOTTOM = 10;

/** Smooth area chart. The line draws in, and moving over it shows a crosshair and a value tooltip. */
export function AreaChart({ data, format = "number", label, className }: AreaChartProps) {
  const gradientId = useId();
  const [active, setActive] = useState<number | null>(null);
  const fmt = format === "inr" ? formatInr : formatNumber;
  const max = niceMax(Math.max(...data.map((d) => d.value)));
  const x = (i: number) => (i / (data.length - 1)) * W;
  const y = (v: number) => H - BOTTOM - (v / max) * (H - TOP - BOTTOM);
  const points = data.map((d, i) => ({ x: x(i), y: y(d.value) }));
  const line = smoothPath(points);
  const area = `${line} L${W},${H} L0,${H} Z`;
  const grid = [0, 0.25, 0.5, 0.75, 1];
  const shown = active ?? data.length - 1;

  function onMove(event: React.PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1);
    setActive(Math.round(ratio * (data.length - 1)));
  }

  return (
    <figure className={cn("w-full", className)}>
      <div className="relative" onPointerMove={onMove} onPointerLeave={() => setActive(null)} role="img" aria-label={label}>
        <motion.svg
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="block h-[200px] w-full md:h-[240px]"
          aria-hidden="true"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          whileInView={{ clipPath: "inset(0 0% 0 0)" }}
          viewport={{ once: true }}
          transition={{ duration: 1.3, ease: ease.out }}
        >
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="var(--ink)" stopOpacity="0.16" />
              <stop offset="100%" stopColor="var(--ink)" stopOpacity="0" />
            </linearGradient>
          </defs>
          {grid.map((g) => (
            <line key={g} x1="0" x2={W} y1={y(max * g)} y2={y(max * g)} stroke="var(--subtle)" strokeWidth="1" strokeDasharray={g === 0 ? undefined : "3 5"} vectorEffect="non-scaling-stroke" />
          ))}
          <path d={area} fill={`url(#${gradientId})`} />
          <path d={line} fill="none" stroke="var(--ink)" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </motion.svg>
        {/* Marker and tooltip are HTML, so they never stretch with the SVG. */}
        <div className="pointer-events-none absolute inset-y-0" style={{ left: `${(x(shown) / W) * 100}%` }}>
          <div className="absolute inset-y-3 w-px -translate-x-1/2 bg-ink/15" />
          <span
            className="absolute size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-[3px] border-primary bg-ink shadow-float transition-[top] duration-200"
            style={{ top: `${(y(data[shown].value) / H) * 100}%` }}
          />
          <div
            className="on-dark absolute top-0 w-max -translate-x-1/2 whitespace-nowrap rounded-2xl bg-ink px-3 py-2 text-on-dark shadow-float"
            style={{ transform: `translateX(${shown === 0 ? "-12%" : shown === data.length - 1 ? "-88%" : "-50%"})` }}
          >
            <p className="text-xs text-on-dark-muted">{data[shown].label}</p>
            <p className="text-sm font-bold">{fmt(data[shown].value)}</p>
          </div>
        </div>
      </div>
      <div className="mt-3 flex justify-between text-xs text-muted" aria-hidden="true">
        {data.map((d, i) => (
          <span key={d.label} className={cn("transition-colors", i === shown && "font-semibold text-foreground")}>{d.label}</span>
        ))}
      </div>
      <figcaption className="sr-only">
        {data.map((d) => `${d.label}: ${fmt(d.value)}`).join(", ")}
      </figcaption>
    </figure>
  );
}
