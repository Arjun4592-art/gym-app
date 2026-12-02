"use client";

import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/common/status-badge";
import { CardIcon, RupeeIcon, QrIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { formatDate, formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { PaymentItem } from "../types";

const modeIcon = { cash: RupeeIcon, upi: QrIcon, card: CardIcon } as const;
const modeKey = { cash: "payments.modeCash", upi: "payments.modeUpi", card: "payments.modeCard" } as const;

/** One payment. A voided payment stays visible, struck through, with its reason. */
export function PaymentRow({ payment, onVoid }: { payment: PaymentItem; onVoid: (id: string) => void }) {
  const t = useT();
  const voided = payment.voidReason !== undefined;
  const Icon = modeIcon[payment.mode];
  return (
    <li className="rise flex flex-wrap items-center gap-x-4 gap-y-2 py-4 first:pt-0 last:pb-0">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-subtle/70">
        <Icon size={20} />
      </span>
      <div className="min-w-0 flex-1">
        <p className={cn("text-base font-bold", voided && "text-muted line-through")}>{formatInr(payment.amount)}</p>
        <p className="text-xs text-muted">
          {formatDate(payment.date)}, {t(modeKey[payment.mode])}, {t("payments.receipt", { number: payment.receipt })}
        </p>
        {voided && <p className="mt-1 text-xs font-medium text-danger">{t("payments.voidedBecause", { reason: payment.voidReason! })}</p>}
      </div>
      <StatusBadge status={voided ? "voided" : "paid"} />
      {!voided && (
        <Button variant="ghost" size="pill" className="text-danger hover:bg-danger-bg" onClick={() => onVoid(payment.id)}>
          {t("payments.void")}
        </Button>
      )}
    </li>
  );
}
