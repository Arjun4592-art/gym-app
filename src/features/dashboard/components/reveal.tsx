"use client";

import { motion } from "motion/react";
import { rise, stagger } from "@/lib/motion";

/** The one orchestrated moment on the dashboard: blocks rise in with a short stagger on first load. */
export function RevealGroup({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={stagger} initial="hidden" animate="show" className={className}>
      {children}
    </motion.div>
  );
}

export function RevealItem({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <motion.div variants={rise} className={className}>
      {children}
    </motion.div>
  );
}
