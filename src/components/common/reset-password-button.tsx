"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { ConfirmDialog } from "@/components/common/confirm-dialog";
import { CheckIcon, CopyIcon, KeyIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import { makeTempPassword } from "@/lib/temp-password";

type Props = { name: string; /** Dark profile cards need light text on the button. */ onDark?: boolean; className?: string };

/**
 * Owner or desk resets a member's or trainer's password. A new temporary password is made, the old one stops working,
 * and the person must choose their own at next login. Sample mode only shows the password: the server will save it.
 */
export function ResetPasswordButton({ name, onDark = false, className }: Props) {
  const t = useT();
  const [asking, setAsking] = useState(false);
  const [password, setPassword] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  async function copy() {
    if (!password) return;
    try {
      await navigator.clipboard.writeText(password);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast(t("resetPassword.copyFailed"));
    }
  }

  return (
    <>
      <Button
        type="button"
        variant="outline"
        className={cn(onDark && "border-on-dark-muted/40 bg-transparent text-on-dark hover:bg-ink-raised", className)}
        onClick={() => setAsking(true)}
      >
        <KeyIcon size={18} />
        {t("resetPassword.button")}
      </Button>
      <ConfirmDialog
        open={asking}
        onOpenChange={setAsking}
        title={t("resetPassword.title", { name })}
        body={t("resetPassword.body", { name })}
        confirmLabel={t("resetPassword.confirm")}
        onConfirm={() => {
          setPassword(makeTempPassword());
          setCopied(false);
        }}
      />
      <Dialog open={password !== null} onOpenChange={(open) => !open && setPassword(null)}>
        <DialogContent closeLabel={t("common.close")}>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("resetPassword.doneTitle", { name })}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("resetPassword.doneBody", { name })}</DialogDescription>
          <div className="on-dark mt-5 flex items-center justify-between gap-3 rounded-control bg-ink p-4 text-on-dark">
            <p className="select-all font-mono text-2xl font-bold tracking-widest text-primary" aria-label={t("memberForm.tempPassword")}>{password}</p>
            <Button type="button" variant="outline" size="pill" className="border-on-dark-muted/40 bg-transparent text-on-dark hover:bg-ink-raised" onClick={copy}>
              {copied ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
              {copied ? t("resetPassword.copied") : t("resetPassword.copy")}
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted">{t("resetPassword.once")}</p>
          <div className="mt-6 flex justify-end"><DialogClose asChild><Button type="button">{t("resetPassword.done")}</Button></DialogClose></div>
        </DialogContent>
      </Dialog>
    </>
  );
}
