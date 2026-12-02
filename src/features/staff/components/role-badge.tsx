"use client";

import { Badge } from "@/components/ui/badge";
import { DumbbellIcon, KeyIcon, ShieldIcon, SparklesIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { StaffRole } from "@/types/gym";

const config = {
  owner: { tone: "lime", icon: SparklesIcon, key: "staff.role.owner" },
  manager: { tone: "info", icon: ShieldIcon, key: "staff.role.manager" },
  trainer: { tone: "success", icon: DumbbellIcon, key: "staff.role.trainer" },
  frontDesk: { tone: "warning", icon: KeyIcon, key: "staff.role.frontDesk" },
} as const;

export function RoleBadge({ role }: { role: StaffRole }) {
  const t = useT();
  const { tone, icon: Icon, key } = config[role];
  return (
    <Badge tone={tone}>
      <Icon size={13} strokeWidth={2} />
      {t(key)}
    </Badge>
  );
}
