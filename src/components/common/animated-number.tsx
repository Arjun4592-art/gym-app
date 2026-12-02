"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { ease } from "@/lib/motion";
import { formatInr, formatNumber } from "@/lib/format";

type AnimatedNumberProps = {
  value: number;
  format?: "number" | "inr";
  suffix?: string;
  className?: string;
};

const formatters = { number: formatNumber, inr: formatInr };
const subscribeNoop = () => () => {};

/**
 * Counts up from zero the first time it scrolls into view.
 * The server renders the final value, so nothing is wrong without JavaScript or with reduced motion.
 */
export function AnimatedNumber({ value, format = "number", suffix = "", className }: AnimatedNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });
  const reduce = useReducedMotion();
  const hydrated = useSyncExternalStore(subscribeNoop, () => true, () => false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, 1, { duration: 1, ease: ease.out, onUpdate: setProgress });
    return () => controls.stop();
  }, [inView, reduce]);

  const shown = !hydrated || reduce ? value : Math.round(value * progress);
  return (
    <span ref={ref} className={className}>
      {formatters[format](shown)}
      {suffix}
    </span>
  );
}
