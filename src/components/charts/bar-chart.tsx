"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { duration, ease } from "@/lib/motion";

type Bar = { label: string; value: number; highlight?: boolean };

type BarChartProps = {
  data: Bar[];
  label: string;
  /** Show the label under every Nth bar (hours use 2 to stay readable). */
  labelEvery?: number;
  height?: number;
  className?: string;
};

/** Vertical bars that grow in. Hovering a bar shows its value and dims the others. */
export function BarChart({ data, label, labelEvery = 1, height = 176, className }: BarChartProps) {
  const [active, setActive] = useState<number | null>(null);
  const max = Math.max(...data.map((d) => d.value), 1);
  return (
    <ul className={cn("flex items-end justify-between gap-1.5 md:gap-3", className)} style={{ height }} aria-label={label}>
      {data.map((bar, i) => {
        const showValue = active === i || (active === null && bar.highlight);
        return (
          <li
            key={`${bar.label}-${i}`}
            onPointerEnter={() => setActive(i)}
            onPointerLeave={() => setActive(null)}
            className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2"
          >
            <span className={cn("text-xs font-semibold transition-opacity duration-150", showValue ? "opacity-100" : "opacity-0")}>{bar.value}</span>
            <motion.span
              className={cn(
                "block w-full max-w-12 origin-bottom rounded-t-xl rounded-b-md transition-[opacity,background-color] duration-200",
                bar.highlight ? "bg-primary" : "bg-ink",
                active !== null && active !== i && "opacity-25",
              )}
              style={{ height: `${Math.max((bar.value / max) * 100, 5)}%` }}
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true }}
              transition={{ duration: duration.large, ease: ease.out, delay: 0.05 + i * 0.04 }}
            />
            <span className={cn("h-4 text-xs", bar.highlight ? "font-bold" : "text-muted", i % labelEvery !== 0 && "invisible")}>{bar.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
