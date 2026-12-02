"use client";

import { cn } from "@/lib/cn";

type SwitchProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  id?: string;
  "aria-labelledby"?: string;
  disabled?: boolean;
};

export function Switch({ checked, onCheckedChange, ...props }: SwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-200 disabled:opacity-50",
        checked ? "bg-ink" : "bg-input/70",
      )}
      {...props}
    >
      <span
        className={cn(
          "absolute left-1 top-1 size-5 rounded-full transition-transform duration-200",
          checked ? "translate-x-5 bg-primary" : "bg-card",
        )}
      />
    </button>
  );
}
