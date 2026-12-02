"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { PasswordInput } from "@/components/common/password-input";
import { useT } from "@/lib/i18n/locale-provider";

const strongEnough = (value: string) => value.length >= 8 && /[A-Za-z]/.test(value) && /\d/.test(value);

export function ChangePasswordForm() {
  const t = useT();
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [errors, setErrors] = useState<{ password?: string; confirm?: string; accept?: string }>({});

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const next = {
      password: strongEnough(password) ? undefined : t("password.weak"),
      confirm: confirm === password ? undefined : t("password.mismatch"),
      accept: accepted ? undefined : t("password.acceptRequired"),
    };
    setErrors(next);
    if (next.password || next.confirm || next.accept) return;
    toast(t("password.saved"));
    router.push("/member");
  }

  return (
    <form onSubmit={submit} noValidate>
      <h1 className="text-[32px] font-bold leading-tight tracking-tight md:text-[40px]">{t("password.title")}</h1>
      <p className="mt-2 text-base text-muted">{t("password.hint")}</p>
      <div className="mt-8 flex flex-col gap-4">
        <FormField label={t("password.new")} hint={t("password.rule")} error={errors.password}>
          {(a) => <PasswordInput {...a} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />}
        </FormField>
        <FormField label={t("password.confirm")} error={errors.confirm}>
          {(a) => <PasswordInput {...a} autoComplete="new-password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />}
        </FormField>
        <div className="flex flex-col gap-2">
          <label className="flex items-start gap-3 text-sm">
            <Checkbox checked={accepted} onChange={(e) => setAccepted(e.target.checked)} aria-invalid={errors.accept ? true : undefined} />
            <span className="pt-0.5">
              {t("password.accept")}{" "}
              <Link href="/privacy-policy" className="font-semibold underline underline-offset-4">{t("legal.privacyTitle")}</Link> {t("auth.and")}{" "}
              <Link href="/terms" className="font-semibold underline underline-offset-4">{t("legal.termsTitle")}</Link>.
            </span>
          </label>
          {errors.accept && <p role="alert" className="text-xs font-medium text-danger">{errors.accept}</p>}
        </div>
        <Button type="submit" size="lg" className="mt-2 w-full">{t("password.save")}</Button>
      </div>
    </form>
  );
}
