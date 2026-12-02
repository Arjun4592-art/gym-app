"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useT } from "@/lib/i18n/locale-provider";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  body: string;
  /** Extra warning shown under the body, for example how many members are affected. */
  warning?: string;
  confirmLabel: string;
  onConfirm: () => void;
};

/** Asks before something that cannot be undone. The destructive button is last, so it is not the one under a quick tap. */
export function ConfirmDialog({ open, onOpenChange, title, body, warning, confirmLabel, onConfirm }: Props) {
  const t = useT();
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent closeLabel={t("common.close")}>
        <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{title}</DialogTitle>
        <DialogDescription className="mt-2 text-sm text-muted">{body}</DialogDescription>
        {warning && <p className="mt-4 rounded-control bg-warning-bg p-4 text-sm text-warning">{warning}</p>}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <DialogClose asChild><Button type="button" variant="ghost">{t("common.cancel")}</Button></DialogClose>
          <Button
            type="button"
            variant="destructive"
            onClick={() => {
              onConfirm();
              onOpenChange(false);
            }}
          >
            {confirmLabel}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
