"use client";

import { Badge } from "@/components/ui/badge";
import { AlertCircleIcon, CheckCircleIcon, ClockIcon, PauseCircleIcon, WarningIcon, XCircleIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { MessageKey } from "@/lib/i18n/messages";

export type Status = "active" | "expiring" | "expired" | "paused" | "paid" | "pending" | "voided";

const config: Record<Status, { tone: React.ComponentProps<typeof Badge>["tone"]; icon: typeof ClockIcon; key: MessageKey }> = {
  active: { tone: "success", icon: CheckCircleIcon, key: "status.active" },
  expiring: { tone: "warning", icon: WarningIcon, key: "status.expiring" },
  expired: { tone: "danger", icon: AlertCircleIcon, key: "status.expired" },
  paused: { tone: "neutral", icon: PauseCircleIcon, key: "status.paused" },
  paid: { tone: "success", icon: CheckCircleIcon, key: "status.paid" },
  pending: { tone: "warning", icon: ClockIcon, key: "status.pending" },
  voided: { tone: "neutral", icon: XCircleIcon, key: "status.voided" },
};

/** Status is always an icon plus a label, never colour alone. */
export function StatusBadge({ status }: { status: Status }) {
  const t = useT();
  const { tone, icon: Icon, key } = config[status];
  return (
    <Badge tone={tone}>
      <Icon size={14} strokeWidth={2} />
      {t(key)}
    </Badge>
  );
}
