"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FormField } from "@/components/common/form-field";
import { PasswordInput } from "@/components/common/password-input";
import { useT } from "@/lib/i18n/locale-provider";

type Kind = "member" | "staff";

function LoginFields({ kind }: { kind: Kind }) {
  const t = useT();
  const router = useRouter();
  const [identity, setIdentity] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ identity?: string; password?: string }>({});

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const validIdentity = kind === "member" ? identity.replace(/\D/g, "").length >= 10 : /^\S+@\S+\.\S+$/.test(identity.trim());
    const next = {
      identity: validIdentity ? undefined : t(kind === "member" ? "auth.errPhone" : "auth.errEmail"),
      password: password ? undefined : t("auth.errPassword"),
    };
    setErrors(next);
    if (next.identity || next.password) return;
    // Sample mode: no server check yet. Owners go on to two-step login, members go straight in.
    router.push(kind === "member" ? "/member" : "/mfa/verify");
  }

  return (
    <form onSubmit={submit} noValidate className="mt-6 flex flex-col gap-4">
      <FormField label={t(kind === "member" ? "auth.phone" : "auth.email")} hint={kind === "member" ? t("auth.phoneHint") : undefined} error={errors.identity}>
        {(a) => (
          <Input
            {...a}
            type={kind === "member" ? "tel" : "email"}
            inputMode={kind === "member" ? "tel" : "email"}
            autoComplete={kind === "member" ? "tel" : "email"}
            value={identity}
            onChange={(e) => setIdentity(e.target.value)}
          />
        )}
      </FormField>
      <FormField label={t("auth.password")} error={errors.password}>
        {(a) => <PasswordInput {...a} autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} />}
      </FormField>
      <Button type="submit" size="lg" className="mt-2 w-full">{t("auth.submit")}</Button>
    </form>
  );
}

export function LoginForm() {
  const t = useT();
  return (
    <div>
      <h1 className="text-[32px] font-bold leading-tight tracking-tight md:text-[40px]">{t("auth.title")}</h1>
      <p className="mt-2 text-base text-muted">{t("auth.subtitle")}</p>
      <Tabs defaultValue="member" className="mt-8">
        <TabsList aria-label={t("auth.tabsLabel")} className="w-full">
          <TabsTrigger value="member" className="flex-1">{t("auth.tabMember")}</TabsTrigger>
          <TabsTrigger value="staff" className="flex-1">{t("auth.tabStaff")}</TabsTrigger>
        </TabsList>
        <TabsContent value="member" className="mt-0"><LoginFields kind="member" /></TabsContent>
        <TabsContent value="staff" className="mt-0"><LoginFields kind="staff" /></TabsContent>
      </Tabs>
      <p className="mt-6 text-sm text-muted">{t("auth.forgot")}</p>
      <p className="mt-2 text-sm">
        <span className="text-muted">{t("auth.firstTime")} </span>
        <Link href="/change-password" className="font-semibold underline underline-offset-4">{t("auth.setPassword")}</Link>
      </p>
      <p className="mt-8 rounded-control bg-subtle/60 px-4 py-3 text-xs text-muted">{t("auth.demoHint")}</p>
    </div>
  );
}
