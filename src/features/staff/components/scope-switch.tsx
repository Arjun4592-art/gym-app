"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import { spring } from "@/lib/motion";
import type { PermissionScope } from "@/types/gym";

export function ScopeSwitch({ value, onChange, disabled }: { value: PermissionScope; onChange: (scope: PermissionScope) => void; disabled?: boolean }) {
  const t = useT();
  const options: PermissionScope[] = ["all", "assigned"];
  return (
    <div role="radiogroup" aria-label={t("staffForm.scope")} className={cn("inline-flex rounded-full bg-subtle/70 p-1", disabled && "opacity-50")}>
      {options.map((option) => {
        const selected = option === value;
        return (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={selected}
            disabled={disabled}
            onClick={() => onChange(option)}
            className={cn("relative h-11 rounded-full px-5 text-sm font-semibold transition-colors md:h-10", selected ? "text-on-dark" : "text-muted hover:text-foreground")}
          >
            {selected && <motion.span layoutId="scope-pill" transition={spring} className="absolute inset-0 rounded-full bg-ink" />}
            <span className="relative">{t(option === "all" ? "staffForm.scopeAll" : "staffForm.scopeAssigned")}</span>
          </button>
        );
      })}
    </div>
  );
}
