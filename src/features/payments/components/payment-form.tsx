"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/common/form-field";
import { useT } from "@/lib/i18n/locale-provider";
import type { PaymentMode } from "@/types/gym";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  today: string;
  defaultAmount: number;
  onSave: (payment: { amount: number; mode: PaymentMode; date: string }) => void;
};

export function PaymentForm({ open, onOpenChange, today, defaultAmount, onSave }: Props) {
  const t = useT();
  const [amount, setAmount] = useState(String(defaultAmount));
  const [mode, setMode] = useState<PaymentMode>("upi");
  const [date, setDate] = useState(today);
  const [error, setError] = useState<string>();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const value = Number(amount);
    if (!Number.isFinite(value) || value <= 0) return setError(t("payments.amountRequired"));
    onSave({ amount: Math.round(value), mode, date });
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("payments.recordTitle")}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("payments.recordHint")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-4">
            <FormField label={t("payments.amount")} error={error}>
              {(a) => (
                <Input {...a} type="number" inputMode="numeric" min={1} value={amount} onChange={(e) => { setAmount(e.target.value); setError(undefined); }} />
              )}
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label={t("payments.mode")}>
                {(a) => (
                  <Select {...a} value={mode} onChange={(e) => setMode(e.target.value as PaymentMode)}>
                    <option value="cash">{t("payments.modeCash")}</option>
                    <option value="upi">{t("payments.modeUpi")}</option>
                    <option value="card">{t("payments.modeCard")}</option>
                  </Select>
                )}
              </FormField>
              <FormField label={t("payments.date")}>
                {(a) => <Input {...a} type="date" max={today} value={date} onChange={(e) => setDate(e.target.value)} />}
              </FormField>
            </div>
          </div>
          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <DialogClose asChild><Button type="button" variant="ghost">{t("common.cancel")}</Button></DialogClose>
            <Button type="submit">{t("common.save")}</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
