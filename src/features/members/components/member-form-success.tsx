"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { CheckCircleIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

type Props = { name: string | null; tempPassword: string; onAddAnother: () => void };

/** Shown after a member is added. The owner reads the temporary password out to the member. */
export function MemberFormSuccess({ name, tempPassword, onAddAnother }: Props) {
  const t = useT();
  return (
    <Dialog open={name !== null} onOpenChange={(open) => !open && onAddAnother()}>
      <DialogContent closeLabel={t("common.close")}>
        <span className="mb-4 inline-flex size-14 items-center justify-center rounded-full bg-primary text-on-primary">
          <CheckCircleIcon size={28} />
        </span>
        <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("memberForm.successTitle", { name: name ?? "" })}</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted">{t("memberForm.successBody")}</DialogDescription>
        <div className="on-dark mt-6 rounded-panel bg-ink px-5 py-4 text-on-dark">
          <p className="text-xs font-medium text-on-dark-muted">{t("memberForm.tempPassword")}</p>
          <p className="mt-1 select-all font-mono text-2xl font-bold tracking-widest text-primary">{tempPassword}</p>
        </div>
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={onAddAnother}>{t("memberForm.addAnother")}</Button>
          <Link href="/owner/members" className={buttonVariants()}>{t("memberForm.viewMembers")}</Link>
        </div>
      </DialogContent>
    </Dialog>
  );
}
