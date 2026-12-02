"use client";

import { Badge } from "@/components/ui/badge";
import { CheckCircleIcon, RupeeIcon } from "@/components/icons";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";

export function MemberFeesCell({ feesDue }: { feesDue: number }) {
  const t = useT();
  return feesDue > 0 ? (
    <Badge tone="danger">
      <RupeeIcon size={14} strokeWidth={2} />
      {t("members.feesDue", { amount: formatInr(feesDue) })}
    </Badge>
  ) : (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted">
      <CheckCircleIcon size={16} />
      {t("members.feesClear")}
    </span>
  );
}
