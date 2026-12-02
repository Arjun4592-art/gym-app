"use client";

import { useSyncExternalStore } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CheckCircleIcon } from "@/components/icons";
import { ease } from "@/lib/motion";

type ToastItem = { id: number; message: string };

const NO_TOASTS: ToastItem[] = [];
let items: ToastItem[] = NO_TOASTS;
let nextId = 1;
const listeners = new Set<() => void>();

const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Shows a short confirmation. Call from any client component. */
export function toast(message: string) {
  const id = nextId++;
  items = [...items, { id, message }];
  emit();
  setTimeout(() => {
    items = items.filter((i) => i.id !== id);
    emit();
  }, 3500);
}

export function Toaster() {
  const current = useSyncExternalStore(subscribe, () => items, () => NO_TOASTS);
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-4 top-4 z-[60] flex flex-col items-center gap-2 md:inset-x-auto md:bottom-6 md:right-6 md:top-auto md:items-end"
    >
      <AnimatePresence>
        {current.map((item) => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, y: -16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.25, ease: ease.out }}
            className="on-dark pointer-events-auto flex items-center gap-3 rounded-full bg-ink py-3 pl-4 pr-6 text-sm font-semibold text-on-dark shadow-float"
          >
            <CheckCircleIcon size={20} className="text-primary" />
            {item.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
