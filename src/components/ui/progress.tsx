"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { duration, ease } from "@/lib/motion";

type ProgressProps = {
  /** 0 to 100 */
  value: number;
  label: string;
  className?: string;
  barClassName?: string;
};

/** Slim animated bar. The percentage is also given to assistive tech, so it never relies on colour. */
export function Progress({ value, label, className, barClassName }: ProgressProps) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={Math.round(clamped)} aria-valuemin={0} aria-valuemax={100} className={cn("h-2.5 w-full overflow-hidden rounded-full bg-subtle", className)}>
      <motion.div
        className={cn("h-full origin-left rounded-full bg-ink", barClassName)}
        style={{ width: `${clamped}%` }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: duration.large, ease: ease.out, delay: 0.15 }}
      />
    </div>
  );
}
