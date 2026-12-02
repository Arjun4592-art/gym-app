"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CheckCircleIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

type Props = { name: string | null; tempPassword: string; onAddAnother: () => void };

export function StaffFormSuccess({ name, tempPassword, onAddAnother }: Props) {
  const t = useT();
  return (
    <Dialog open={name !== null} onOpenChange={(open) => !open && onAddAnother()}>
      <DialogContent closeLabel={t("common.close")}>
        <span className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-primary text-on-primary">
          <CheckCircleIcon size={28} />
        </span>
        <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("staffForm.successTitle", { name: name ?? "" })}</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted">{t("staffForm.successBody")}</DialogDescription>
        <div className="on-dark mt-6 rounded-panel bg-ink px-5 py-4 text-on-dark">
          <p className="text-xs font-medium text-on-dark-muted">{t("memberForm.tempPassword")}</p>
          <p className="mt-1 select-all font-mono text-2xl font-bold tracking-widest text-primary">{tempPassword}</p>
        </div>
        <p className="mt-4 text-xs text-muted">{t("staffForm.successNote")}</p>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onAddAnother}>{t("staffForm.addAnother")}</Button>
          <Link href="/owner/staff" className={buttonVariants()}>{t("staffForm.viewStaff")}</Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
