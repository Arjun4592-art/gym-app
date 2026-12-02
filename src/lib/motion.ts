// Shared motion presets. Durations and easing come from 05-design-system.md section 7.
import type { Transition, Variants } from "motion/react";

export const ease = {
  out: [0.22, 1, 0.36, 1] as const,
  in: [0.4, 0, 1, 1] as const,
};

export const duration = { micro: 0.18, small: 0.22, medium: 0.35, large: 0.7 };

export const spring: Transition = { type: "spring", stiffness: 300, damping: 25 };

export const fade: Transition = { duration: duration.small, ease: ease.out };

/** One orchestrated page-load moment: children rise in with a short stagger. */
export const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
};

export const rise: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: duration.medium, ease: ease.out } },
};

export const press = { scale: 0.97 };

/** Style for the CSS `.rise` entrance: siblings animate one after another, capped so long lists stay snappy. */
export const riseStyle = (index: number) => ({ "--i": Math.min(index, 14) }) as React.CSSProperties;
