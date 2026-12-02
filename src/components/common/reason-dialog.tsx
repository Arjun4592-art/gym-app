"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/lib/i18n/locale-provider";
import { FormField } from "./form-field";

type ReasonDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: string;
  reasonLabel: string;
  reasonHint?: string;
  requiredMessage: string;
  confirmLabel: string;
  onConfirm: (reason: string) => void;
};

/** Asks for a written reason before a sensitive action, such as voiding a payment. */
export function ReasonDialog(props: ReasonDialogProps) {
  const { open, onOpenChange, title, description, reasonLabel, reasonHint, requiredMessage, confirmLabel, onConfirm } = props;
  const t = useT();
  const [reason, setReason] = useState("");
  const [error, setError] = useState<string>();

  function handleOpenChange(next: boolean) {
    if (!next) {
      setReason("");
      setError(undefined);
    }
    onOpenChange(next);
  }

  function submit() {
    const trimmed = reason.trim();
    if (!trimmed) return setError(requiredMessage);
    onConfirm(trimmed);
    handleOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{title}</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted">{description}</DialogDescription>
        <FormField label={reasonLabel} hint={reasonHint} error={error} className="mt-6">
          {(a11y) => <Textarea {...a11y} value={reason} onChange={(e) => { setReason(e.target.value); setError(undefined); }} />}
        </FormField>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <DialogClose asChild>
            <Button variant="ghost">{t("common.cancel")}</Button>
          </DialogClose>
          <Button variant="destructive" onClick={submit}>{confirmLabel}</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
