"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { FormField } from "@/components/common/form-field";
import { addMonths, ageFromDob } from "@/lib/dates";
import { formatDate, formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { emptyMemberForm, validateMemberForm, type MemberFormErrors, type MemberFormValues } from "../schemas";
import type { PlanOption } from "../types";
import { GuardianFields } from "./guardian-fields";
import { HealthDeclarationForm } from "./health-declaration-form";
import { MemberFormSuccess } from "./member-form-success";

const goals = ["loseWeight", "gainWeight", "buildMuscle", "stayFit"] as const;

function makeTempPassword() {
  const alphabet = "abcdefghjkmnpqrstuvwxyz23456789";
  const bytes = crypto.getRandomValues(new Uint8Array(8));
  return Array.from(bytes, (b) => alphabet[b % alphabet.length]).join("");
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Card className="flex flex-col gap-5 md:p-8">
      <h2 className="text-lg font-semibold md:text-[22px]">{title}</h2>
      {children}
    </Card>
  );
}

export function MemberForm({ plans, today }: { plans: PlanOption[]; today: string }) {
  const t = useT();
  const [values, setValues] = useState<MemberFormValues>(() => emptyMemberForm(today));
  const [errors, setErrors] = useState<MemberFormErrors>({});
  const [added, setAdded] = useState<{ name: string; password: string } | null>(null);

  const set = <K extends keyof MemberFormValues>(key: K, value: MemberFormValues[K]) => {
    setValues((v) => ({ ...v, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };
  const err = (key: keyof MemberFormValues) => (errors[key] ? t(`memberForm.${errors[key]!}`) : undefined);

  const plan = plans.find((p) => p.id === values.planId);
  const isMinor = values.dob !== "" && ageFromDob(values.dob, today) < 18;

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const found = validateMemberForm(values, today);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById("member-form")?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
      return;
    }
    setAdded({ name: values.name.trim(), password: makeTempPassword() });
  }

  function reset() {
    setAdded(null);
    setValues(emptyMemberForm(today));
    setErrors({});
  }

  return (
    <form id="member-form" onSubmit={submit} noValidate className="flex flex-col gap-6">
      <Section title={t("memberForm.personal")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t("memberForm.fullName")} error={err("name")} className="sm:col-span-2">
            {(a) => <Input {...a} value={values.name} autoComplete="off" onChange={(e) => set("name", e.target.value)} />}
          </FormField>
          <FormField label={t("memberForm.phone")} hint={t("memberForm.phoneHint")} error={err("phone")}>
            {(a) => <Input {...a} inputMode="numeric" maxLength={10} value={values.phone} onChange={(e) => set("phone", e.target.value.replace(/\D/g, ""))} />}
          </FormField>
          <FormField label={t("memberForm.dob")} error={err("dob")}>
            {(a) => <Input {...a} type="date" max={today} value={values.dob} onChange={(e) => set("dob", e.target.value)} />}
          </FormField>
          <FormField label={t("memberForm.height")} error={err("heightCm")}>
            {(a) => <Input {...a} type="number" inputMode="numeric" min={100} max={230} value={values.heightCm} onChange={(e) => set("heightCm", e.target.value)} />}
          </FormField>
          <FormField label={t("memberForm.weight")} error={err("weightKg")}>
            {(a) => <Input {...a} type="number" inputMode="decimal" min={30} max={250} value={values.weightKg} onChange={(e) => set("weightKg", e.target.value)} />}
          </FormField>
          <FormField label={t("memberForm.goal")} error={err("goal")} className="sm:col-span-2">
            {(a) => (
              <Select {...a} value={values.goal} onChange={(e) => set("goal", e.target.value)}>
                <option value="" disabled>{t("memberForm.goalPlaceholder")}</option>
                {goals.map((g) => <option key={g} value={g}>{t(`goal.${g}`)}</option>)}
              </Select>
            )}
          </FormField>
        </div>
        {isMinor && <GuardianFields values={values} errors={errors} onChange={set} />}
      </Section>

      <Section title={t("memberForm.membership")}>
        <div className="grid gap-4 sm:grid-cols-2">
          <FormField label={t("memberForm.plan")} error={err("planId")}>
            {(a) => (
              <Select {...a} value={values.planId} onChange={(e) => set("planId", e.target.value)}>
                <option value="" disabled>{t("memberForm.planPlaceholder")}</option>
                {plans.map((p) => <option key={p.id} value={p.id}>{p.name} ({formatInr(p.price)})</option>)}
              </Select>
            )}
          </FormField>
          <FormField label={t("memberForm.startDate")} error={err("startDate")}>
            {(a) => <Input {...a} type="date" value={values.startDate} onChange={(e) => set("startDate", e.target.value)} />}
          </FormField>
        </div>
        {plan && values.startDate && (
          <p className="rounded-2xl bg-subtle/60 px-4 py-3 text-sm font-semibold" aria-live="polite">
            {t("memberForm.expiryPreview", { date: formatDate(addMonths(values.startDate, plan.months)) })}
          </p>
        )}
      </Section>

      <Section title={t("memberForm.health")}>
        <HealthDeclarationForm value={values.health} onChange={(v) => set("health", v)} />
      </Section>

      <div className="flex justify-end">
        <Button type="submit" size="lg" className="w-full sm:w-auto">{t("memberForm.submit")}</Button>
      </div>
      <MemberFormSuccess name={added?.name ?? null} tempPassword={added?.password ?? ""} onAddAnother={reset} />
    </form>
  );
}
