"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Select } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { useT } from "@/lib/i18n/locale-provider";

export type AssignOption = { id: string; name: string; under18: boolean };

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  hint: string;
  options: AssignOption[];
  /** True for plans that must not go to members under 18 (weight-loss diets). */
  blockMinors?: boolean;
  successMessage: (name: string) => string;
};

/** Pick a member and assign a plan. The save is a sample: it only confirms. */
export function AssignMemberDialog({ open, onOpenChange, title, hint, options, blockMinors, successMessage }: Props) {
  const t = useT();
  const [memberId, setMemberId] = useState("");
  const [error, setError] = useState<string>();
  const chosen = options.find((o) => o.id === memberId);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!chosen) return setError(t("assign.required"));
    if (blockMinors && chosen.under18) return setError(t("assign.minorBlocked", { name: chosen.name }));
    toast(successMessage(chosen.name));
    setMemberId("");
    setError(undefined);
    onOpenChange(false);
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <form onSubmit={submit} noValidate>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{title}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{hint}</DialogDescription>
          <div className="mt-6">
            <FormField label={t("assign.member")} error={error}>
              {(a) => (
                <Select {...a} value={memberId} onChange={(e) => { setMemberId(e.target.value); setError(undefined); }}>
                  <option value="">{t("assign.choose")}</option>
                  {options.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
                </Select>
              )}
            </FormField>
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
