"use client";

import { ReasonDialog } from "@/components/common/reason-dialog";
import { useT } from "@/lib/i18n/locale-provider";

type Props = { open: boolean; onOpenChange: (open: boolean) => void; onConfirm: (reason: string) => void };

export function VoidPaymentDialog({ open, onOpenChange, onConfirm }: Props) {
  const t = useT();
  return (
    <ReasonDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t("payments.voidTitle")}
      description={t("payments.voidNote")}
      reasonLabel={t("payments.voidReason")}
      reasonHint={t("payments.voidReasonHint")}
      requiredMessage={t("payments.reasonRequired")}
      confirmLabel={t("payments.voidConfirm")}
      onConfirm={onConfirm}
    />
  );
}
