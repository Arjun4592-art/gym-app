"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { EmptyState } from "@/components/common/empty-state";
import { SectionCard } from "@/components/common/section-card";
import { PlusIcon, RupeeIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { PaymentMode } from "@/types/gym";
import type { PaymentItem } from "../types";
import { PaymentForm } from "./payment-form";
import { PaymentRow } from "./payment-row";
import { VoidPaymentDialog } from "./void-payment-dialog";

type Props = { initial: PaymentItem[]; today: string; defaultAmount: number };

export function PaymentHistory({ initial, today, defaultAmount }: Props) {
  const t = useT();
  const [payments, setPayments] = useState(initial);
  const [recording, setRecording] = useState(false);
  const [voidingId, setVoidingId] = useState<string | null>(null);

  function add(p: { amount: number; mode: PaymentMode; date: string }) {
    const receipt = `R-${String(Date.now()).slice(-4)}`;
    setPayments((list) => [{ id: `pay-${receipt}`, receipt, ...p }, ...list]);
    toast(t("payments.saved"));
  }

  function voidPayment(reason: string) {
    setPayments((list) => list.map((p) => (p.id === voidingId ? { ...p, voidReason: reason } : p)));
  }

  return (
    <SectionCard
      title={t("payments.title")}
      action={
        <Button onClick={() => setRecording(true)}>
          <PlusIcon size={18} />
          {t("payments.record")}
        </Button>
      }
    >
      {payments.length === 0 ? (
        <EmptyState icon={<RupeeIcon size={32} />} title={t("payments.empty")} />
      ) : (
        <ul className="divide-y divide-subtle">
          {payments.map((p) => (
            <PaymentRow key={p.id} payment={p} onVoid={setVoidingId} />
          ))}
        </ul>
      )}
      <PaymentForm open={recording} onOpenChange={setRecording} today={today} defaultAmount={defaultAmount} onSave={add} />
      <VoidPaymentDialog open={voidingId !== null} onOpenChange={(open) => !open && setVoidingId(null)} onConfirm={voidPayment} />
    </SectionCard>
  );
}
