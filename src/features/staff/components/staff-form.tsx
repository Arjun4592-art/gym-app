"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { FormField } from "@/components/common/form-field";
import { InfoIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { PermissionScope } from "@/types/gym";
import { defaultPermissions, defaultScope, type AssignableRole } from "../permissions";
import { validateStaffDetails, type StaffFormDetails, type StaffFormErrors } from "../schemas";
import type { PermissionMap } from "../types";
import { PermissionEditor } from "./permission-editor";
import { RolePicker } from "./role-picker";
import { ScopeSwitch } from "./scope-switch";
import { StaffFormSuccess } from "./staff-form-success";

const empty: StaffFormDetails = { name: "", phone: "", email: "", role: "trainer" };

function makeTempPassword() {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  return Array.from(crypto.getRandomValues(new Uint8Array(8)), (b) => alphabet[b % alphabet.length]).join("");
}

function Section({ title, hint, children, index }: { title: string; hint?: string; children: React.ReactNode; index: number }) {
  return (
    <Card className="rise flex flex-col gap-5 ring-1 ring-ink/[0.04] md:p-8" style={{ "--i": index } as React.CSSProperties}>
      <div>
        <h2 className="text-lg font-semibold md:text-[22px]">{title}</h2>
        {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
      </div>
      {children}
    </Card>
  );
}

export function StaffForm() {
  const t = useT();
  const [details, setDetails] = useState<StaffFormDetails>(empty);
  const [permissions, setPermissions] = useState<PermissionMap>(() => defaultPermissions("trainer"));
  const [scope, setScope] = useState<PermissionScope>("assigned");
  const [errors, setErrors] = useState<StaffFormErrors>({});
  const [added, setAdded] = useState<{ name: string; password: string } | null>(null);

  const set = <K extends keyof StaffFormDetails>(key: K, value: StaffFormDetails[K]) => {
    setDetails((d) => ({ ...d, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const err = (key: keyof StaffFormDetails) => (errors[key] ? t(`staffForm.${errors[key]!}`) : undefined);

  function pickRole(role: AssignableRole) {
    set("role", role);
    setPermissions(defaultPermissions(role));
    setScope(defaultScope(role));
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const found = validateStaffDetails(details);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById("staff-form")?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setAdded({ name: details.name.trim(), password: makeTempPassword() });
  }

  function reset() {
    setAdded(null);
    setDetails(empty);
    setErrors({});
    pickRole("trainer");
  }

  return (
    <form id="staff-form" onSubmit={submit} noValidate className="flex flex-col gap-6">
      <Section index={0} title={t("staffForm.details")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t("memberForm.fullName")} error={err("name")} className="sm:col-span-2">
            {(a) => <Input {...a} value={details.name} autoComplete="off" onChange={(e) => set("name", e.target.value)} />}
          </FormField>
          <FormField label={t("memberForm.phone")} hint={t("memberForm.phoneHint")} error={err("phone")}>
            {(a) => <Input {...a} inputMode="numeric" maxLength={10} value={details.phone} onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))} />}
          </FormField>
          <FormField label={t("staffForm.email")} error={err("email")}>
            {(a) => <Input {...a} type="email" autoComplete="off" value={details.email} onChange={(e) => set("email", e.target.value)} />}
          </FormField>
        </div>
      </Section>

      <Section index={1} title={t("staffForm.role")} hint={t("staffForm.roleSubtitle")}>
        <RolePicker value={details.role} onChange={pickRole} />
      </Section>

      <Section index={2} title={t("staffForm.access")} hint={t("staffForm.accessSubtitle")}>
        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold">{t("staffForm.scope")}</p>
          <ScopeSwitch value={scope} onChange={setScope} />
          <p className="flex items-start gap-2 text-xs text-muted">
            <InfoIcon size={15} className="mt-px shrink-0" />
            {scope === "assigned" ? t("staffForm.scopeAssignedHint") : t("staffForm.scopeAllHint")}
          </p>
        </div>
        <PermissionEditor value={permissions} onChange={setPermissions} />
      </Section>

      <div className="flex justify-end">
        <Button type="submit" size="lg" className="w-full sm:w-auto">{t("staff.add")}</Button>
      </div>
      <StaffFormSuccess name={added?.name ?? null} tempPassword={added?.password ?? ""} onAddAnother={reset} />
    </form>
  );
}
