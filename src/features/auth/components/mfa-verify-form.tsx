"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/common/form-field";
import { sampleOwner } from "@/data/sample-gym";
import { useT } from "@/lib/i18n/locale-provider";

export function MfaVerifyForm() {
  const t = useT();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string>();

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (!/^\d{6}$/.test(code)) return setError(t("mfa.codeInvalid"));
    router.push("/owner");
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="text-[32px] font-bold leading-tight tracking-tight md:text-[40px]">{t("mfa.verifyTitle")}</h1>
      <p className="mt-2 text-base text-muted">{t("mfa.verifyHint", { gym: sampleOwner.gymName })}</p>
      <div className="mt-8 flex flex-col gap-4">
        <FormField label={t("mfa.code")} error={error}>
          {(a) => (
            <Input
              {...a}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              value={code}
              onChange={(e) => { setCode(e.target.value.replace(/\D/g, "")); setError(undefined); }}
              className="text-center text-2xl font-bold tracking-[0.5em]"
            />
          )}
        </FormField>
        <Button type="submit" size="lg" className="w-full">{t("mfa.verify")}</Button>
      </div>
      <p className="mt-6 text-sm text-muted">{t("mfa.lost")}</p>
    </form>
  );
}
