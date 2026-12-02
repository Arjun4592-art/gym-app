"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { formatNumber } from "@/lib/format";

export type DonutSegment = {
  key: string;
  label: string;
  value: number;
  /** Tailwind stroke class, for example "stroke-ink" */
  stroke: string;
  /** Matching Tailwind background class for the legend dot */
  dot: string;
};

type DonutChartProps = {
  segments: DonutSegment[];
  centerValue: string;
  centerLabel: string;
  label: string;
  className?: string;
};

const R = 38;
const C = 2 * Math.PI * R;

/** Donut with a legend that is linked to it: hovering either one highlights the matching slice. */
export function DonutChart({ segments, centerValue, centerLabel, label, className }: DonutChartProps) {
  const [active, setActive] = useState<string | null>(null);
  const total = segments.reduce((sum, s) => sum + s.value, 0) || 1;
  const gap = segments.filter((s) => s.value > 0).length > 1 ? 1.4 : 0;
  const starts = segments.map((_, i) => segments.slice(0, i).reduce((sum, s) => sum + (s.value / total) * C, 0));

  return (
    <div className={cn("flex flex-col items-center gap-6 sm:flex-row", className)}>
      <div className="relative size-[168px] shrink-0" role="img" aria-label={label}>
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r={R} fill="none" strokeWidth="11" className="stroke-subtle/70" />
          {segments.map((s, i) => {
            const length = Math.max((s.value / total) * C - gap, 0);
            const start = starts[i];
            return (
              <motion.circle
                key={s.key}
                cx="50"
                cy="50"
                r={R}
                fill="none"
                strokeWidth={active === s.key ? 13 : 11}
                strokeLinecap="butt"
                className={cn(s.stroke, "transition-[opacity,stroke-width] duration-200", active && active !== s.key && "opacity-30")}
                strokeDashoffset={-start}
                initial={{ strokeDasharray: `0 ${C}` }}
                whileInView={{ strokeDasharray: `${length} ${C - length}` }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.15 + i * 0.12, ease: ease.out }}
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-[28px] font-bold leading-none tracking-tight">{centerValue}</span>
          <span className="mt-1 text-xs text-muted">{centerLabel}</span>
        </div>
      </div>
      <ul className="w-full min-w-0 flex-1 space-y-1">
        {segments.map((s) => (
          <li
            key={s.key}
            onPointerEnter={() => setActive(s.key)}
            onPointerLeave={() => setActive(null)}
            className={cn("flex items-center gap-3 rounded-xl px-3 py-2 transition-colors", active === s.key && "bg-subtle/60")}
          >
            <span className={cn("size-3 shrink-0 rounded-full", s.dot)} />
            <span className="flex-1 truncate text-sm">{s.label}</span>
            <span className="text-sm font-bold">{formatNumber(s.value)}</span>
            <span className="w-10 text-right text-xs text-muted">{Math.round((s.value / total) * 100)}%</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
