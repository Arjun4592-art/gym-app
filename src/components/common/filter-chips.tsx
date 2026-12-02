"use client";

import { motion } from "motion/react";
import { useId } from "react";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";

type FilterChipsProps<T extends string> = {
  label: string;
  options: { value: T; label: string; count?: number }[];
  active: T;
  onChange: (value: T) => void;
};

/** Row of filter chips with a sliding dark pill. Used on its own and inside FilterBar. */
export function FilterChips<T extends string>({ label, options, active, onChange }: FilterChipsProps<T>) {
  const pillId = useId();
  return (
    <div role="group" aria-label={label} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:px-0">
      {options.map(({ value, label: text, count }) => {
        const selected = value === active;
        return (
          <button
            key={value}
            type="button"
            aria-pressed={selected}
            onClick={() => onChange(value)}
            className={cn(
              "relative inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-4 text-sm font-semibold transition-colors md:h-10",
              selected ? "text-on-dark" : "bg-card text-foreground hover:bg-subtle",
            )}
          >
            {selected && <motion.span layoutId={`chip-${pillId}`} transition={spring} className="absolute inset-0 rounded-full bg-ink" />}
            <span className="relative">{text}</span>
            {count !== undefined && (
              <span
                className={cn(
                  "relative rounded-full px-2 py-0.5 text-xs",
                  selected ? "bg-primary text-on-primary" : "bg-subtle text-muted",
                )}
              >
                {count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
