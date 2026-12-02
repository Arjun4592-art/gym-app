"use client";

import { useId } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { ease } from "@/lib/motion";
import { smoothPath } from "./scale";

type SparklineProps = { values: number[]; className?: string; strokeClassName?: string };

/** Tiny trend line with a soft fill. Decorative: the number next to it carries the meaning. */
export function Sparkline({ values, className, strokeClassName = "stroke-ink" }: SparklineProps) {
  const id = useId();
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values.map((v, i) => ({ x: (i / (values.length - 1)) * 100, y: 30 - ((v - min) / span) * 24 }));
  const line = smoothPath(points);
  return (
    <motion.svg
      viewBox="0 0 100 36"
      preserveAspectRatio="none"
      className={cn("h-9 w-full", className)}
      aria-hidden="true"
      initial={{ clipPath: "inset(0 100% 0 0)" }}
      whileInView={{ clipPath: "inset(0 0% 0 0)" }}
      viewport={{ once: true }}
      transition={{ duration: 1, ease: ease.out }}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.18" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L100,36 L0,36 Z`} fill={`url(#${id})`} />
      <path d={line} fill="none" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className={strokeClassName} />
    </motion.svg>
  );
}
