"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { QrCode } from "@/components/common/qr-code";
import { useT } from "@/lib/i18n/locale-provider";

// Sample key. The real one is generated on the server for each owner and never shown twice.
const SAMPLE_KEY = "JBSW Y3DP EHPK 3PXP";

export function MfaSetupForm() {
  const t = useT();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) return setError(t("mfa.codeInvalid"));
    router.push("/owner");
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(SAMPLE_KEY.replace(/ /g, ""));
      toast(t("mfa.copied"));
    } catch {
      /* Clipboard can be blocked. The key stays visible to type by hand. */
    }
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="text-[32px] font-bold leading-tight tracking-tight md:text-[40px]">{t("mfa.setupTitle")}</h1>
      <p className="mt-2 text-base text-muted">{t("mfa.setupHint")}</p>
      <ol className="mt-6 flex flex-col gap-2 text-sm">
        {(["mfa.step1", "mfa.step2", "mfa.step3"] as const).map((key, i) => (
          <li key={key} className="flex gap-3">
            <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-primary">{i + 1}</span>
            <span className="pt-0.5">{t(key)}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-col items-center gap-4 rounded-panel bg-card p-6 ring-1 ring-ink/[0.05]">
        <QrCode value={`otpauth://totp/Gym:owner?secret=${SAMPLE_KEY.replace(/ /g, "")}&issuer=Gym`} label={t("mfa.qrAria")} className="size-44" />
        <div className="text-center">
          <p className="text-xs font-semibold text-muted">{t("mfa.key")}</p>
          <p className="mt-1 font-mono text-base font-bold tracking-wider">{SAMPLE_KEY}</p>
        </div>
        <Button type="button" variant="outline" onClick={copy}>{t("mfa.copy")}</Button>
      </div>
      <div className="mt-6 flex flex-col gap-4">
        <FormField label={t("mfa.code")} error={error}>
          {(a) => (
            <Input {...a} inputMode="numeric" autoComplete="one-time-code" maxLength={6} value={code} onChange={(e) => { setCode(e.target.value.replace(/\D/g, "")); setError(undefined); }} className="text-center text-2xl font-bold tracking-[0.5em]" />
          )}
        </FormField>
        <Button type="submit" size="lg" className="w-full">{t("mfa.finish")}</Button>
      </div>
    </form>
  );
}
