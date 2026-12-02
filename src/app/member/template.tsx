"use client";

import { motion } from "motion/react";
import { ease } from "@/lib/motion";

/** Re-mounts on every navigation, so each page eases in instead of snapping. */
export default function MemberTemplate({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: ease.out }}>
      {children}
    </motion.div>
  );
}
