"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { duration, ease } from "@/lib/motion";
import { AnimatedNumber } from "./animated-number";

type RingGaugeProps = {
  /** 0 to 100 */
  value: number;
  label: string;
  /** Tailwind stroke colour token, for example "stroke-primary" */
  strokeClassName: string;
  /** "light" is for white cards, "dark" for the dark hero surface */
  tone?: "dark" | "light";
  className?: string;
};

/** One ring for use on a dark surface. The label is real text under the ring, so colour is never the only signal. */
export function RingGauge({ value, label, strokeClassName, tone = "dark", className }: RingGaugeProps) {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <div className="relative size-[76px] md:size-[88px]">
        <svg viewBox="0 0 100 100" className="size-full -rotate-90" aria-hidden="true">
          <circle cx="50" cy="50" r="42" fill="none" strokeWidth="9" className={tone === "dark" ? "stroke-ink-raised" : "stroke-subtle"} />
          <motion.circle
            cx="50"
            cy="50"
            r="42"
            fill="none"
            strokeWidth="9"
            strokeLinecap="round"
            className={strokeClassName}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: value / 100 }}
            viewport={{ once: true }}
            transition={{ duration: duration.large + 0.3, ease: ease.out, delay: 0.2 }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center text-sm font-semibold md:text-base">
          <AnimatedNumber value={value} suffix="%" />
        </span>
      </div>
      <p className={cn("text-xs font-medium", tone === "dark" ? "text-on-dark-muted" : "text-muted")}>{label}</p>
    </div>
  );
}
