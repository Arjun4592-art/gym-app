"use client";

import { useId } from "react";
import { Switch } from "@/components/ui/switch";
import { ActivityIcon, AppleIcon, CalendarCheckIcon, ChartIcon, ClockIcon, DumbbellIcon, LockIcon, MegaphoneIcon, SlidersIcon, StaffIcon, TrendUpIcon, UsersIcon, WalletIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import type { MessageKey } from "@/lib/i18n/messages";
import { riseStyle } from "@/lib/motion";
import { permissionGroups, permissionKey, sensitiveKeys, type PermissionGroupId } from "../permissions";
import type { PermissionMap } from "../types";

const groupIcons: Record<PermissionGroupId, typeof UsersIcon> = {
  members: UsersIcon, fees: WalletIcon, attendance: CalendarCheckIcon, workouts: DumbbellIcon, exercises: ActivityIcon, diet: AppleIcon,
  progress: TrendUpIcon, announcements: MegaphoneIcon, reports: ChartIcon, staff: StaffIcon, activity: ClockIcon, settings: SlidersIcon,
};

type Props = { value: PermissionMap; onChange: (next: PermissionMap) => void; disabled?: boolean };

function PermissionRow({ id, label, sensitive, checked, disabled, onToggle }: { id: string; label: string; sensitive: boolean; checked: boolean; disabled?: boolean; onToggle: (v: boolean) => void }) {
  const t = useT();
  return (
    <li className="flex items-center justify-between gap-4 py-2.5">
      <span id={id} className="flex min-w-0 items-center gap-2 text-sm">
        <span className="truncate">{label}</span>
        {sensitive && <LockIcon size={13} className="shrink-0 text-muted" aria-label={t("staffForm.sensitive")} />}
      </span>
      <Switch checked={checked} onCheckedChange={onToggle} aria-labelledby={id} disabled={disabled} />
    </li>
  );
}

/** Every toggle from the spec, grouped. Sensitive items carry a lock. */
export function PermissionEditor({ value, onChange, disabled }: Props) {
  const t = useT();
  const uid = useId();
  const setGroup = (group: PermissionGroupId, keys: readonly string[], on: boolean) =>
    onChange({ ...value, ...Object.fromEntries(keys.map((k) => [permissionKey(group, k), on])) });

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {permissionGroups.map((group, gi) => {
        const Icon = groupIcons[group.id];
        const onCount = group.keys.filter((k) => value[permissionKey(group.id, k)]).length;
        const allOn = onCount === group.keys.length;
        return (
          <section key={group.id} style={riseStyle(gi)} className="rise rounded-panel bg-subtle/40 p-4 md:p-5" aria-labelledby={`${uid}-${group.id}`}>
            <header className="mb-1 flex items-center gap-3">
              <span className={cn("inline-flex size-10 items-center justify-center rounded-full transition-colors", onCount > 0 ? "bg-ink text-primary" : "bg-card text-muted")}>
                <Icon size={20} />
              </span>
              <div className="min-w-0 flex-1">
                <h3 id={`${uid}-${group.id}`} className="text-base font-bold leading-tight">{t(`permGroup.${group.id}` as MessageKey)}</h3>
                <p className="text-xs text-muted">{t("staffForm.countOn", { on: onCount, total: group.keys.length })}</p>
              </div>
              {!disabled && (
                <button type="button" onClick={() => setGroup(group.id, group.keys, !allOn)} className="rounded-full px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:bg-card hover:text-foreground">
                  {allOn ? t("staffForm.allOff") : t("staffForm.allOn")}
                </button>
              )}
            </header>
            <ul className="divide-y divide-subtle/80">
              {group.keys.map((key) => {
                const full = permissionKey(group.id, key);
                return (
                  <PermissionRow
                    key={full}
                    id={`${uid}-${full}`}
                    label={t(`perm.${group.id}.${key}` as MessageKey)}
                    sensitive={sensitiveKeys.has(full)}
                    checked={Boolean(value[full])}
                    disabled={disabled}
                    onToggle={(v) => onChange({ ...value, [full]: v })}
                  />
                );
              })}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
