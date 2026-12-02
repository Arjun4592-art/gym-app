"use client";

import { motion } from "motion/react";
import { DumbbellIcon, KeyIcon, ShieldIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import { spring } from "@/lib/motion";
import { assignableRoles, type AssignableRole } from "../permissions";

const icons = { manager: ShieldIcon, trainer: DumbbellIcon, frontDesk: KeyIcon };

/** Three large choices. The picked one is marked with a dark card and a check, not colour alone. */
export function RolePicker({ value, onChange }: { value: AssignableRole; onChange: (role: AssignableRole) => void }) {
  const t = useT();
  return (
    <div role="radiogroup" aria-label={t("staffForm.role")} className="grid gap-3 md:grid-cols-3">
      {assignableRoles.map((role) => {
        const Icon = icons[role];
        const selected = role === value;
        return (
          <button
            key={role}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(role)}
            className={cn(
              "relative flex flex-col items-start gap-3 overflow-hidden rounded-panel p-5 text-left transition-colors duration-200 active:scale-[0.98]",
              selected ? "on-dark text-on-dark" : "bg-subtle/50 hover:bg-subtle",
            )}
          >
            {selected && <motion.span layoutId="role-card" transition={spring} className="absolute inset-0 bg-ink" />}
            <span className={cn("relative inline-flex size-11 items-center justify-center rounded-full", selected ? "bg-primary text-on-primary" : "bg-card")}>
              <Icon size={22} filled={selected} />
            </span>
            <span className="relative">
              <span className="block text-base font-bold">{t(`staff.role.${role}`)}</span>
              <span className={cn("mt-1 block text-sm", selected ? "text-on-dark-muted" : "text-muted")}>{t(`staffForm.roleHint.${role}`)}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
