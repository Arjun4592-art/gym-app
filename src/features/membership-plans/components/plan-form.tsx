"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/common/form-field";
import { useT } from "@/lib/i18n/locale-provider";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (plan: { name: string; months: number; price: number }) => void;
};

export function PlanForm({ open, onOpenChange, onSave }: Props) {
  const t = useT();
  const [name, setName] = useState("");
  const [months, setMonths] = useState("1");
  const [price, setPrice] = useState("");
  const [errors, setErrors] = useState<{ name?: string; price?: string }>({});

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = {
      name: name.trim() ? undefined : t("plans.nameRequired"),
      price: Number(price) > 0 ? undefined : t("plans.priceRequired"),
    };
    setErrors(next);
    if (next.name || next.price) return;
    onSave({ name: name.trim(), months: Math.max(1, Math.round(Number(months) || 1)), price: Math.round(Number(price)) });
    setName("");
    setMonths("1");
    setPrice("");
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("plans.formTitle")}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("plans.formHint")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-4">
            <FormField label={t("plans.name")} error={errors.name}>
              {(a) => <Input {...a} value={name} placeholder={t("plans.namePlaceholder")} onChange={(e) => setName(e.target.value)} autoComplete="off" />}
            </FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label={t("plans.months")}>
                {(a) => <Input {...a} type="number" inputMode="numeric" min={1} max={36} value={months} onChange={(e) => setMonths(e.target.value)} />}
              </FormField>
              <FormField label={t("plans.price")} error={errors.price}>
                {(a) => <Input {...a} type="number" inputMode="numeric" min={1} value={price} onChange={(e) => setPrice(e.target.value)} />}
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
