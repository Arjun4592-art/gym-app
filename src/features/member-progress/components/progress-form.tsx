"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { SectionCard } from "@/components/common/section-card";
import { useT } from "@/lib/i18n/locale-provider";
import type { ProgressEntry } from "@/types/content";

type Props = { today: string; onSave: (entry: ProgressEntry) => void };
type Fields = { weight: string; waist: string; chest: string; arm: string; hips: string };
const empty: Fields = { weight: "", waist: "", chest: "", arm: "", hips: "" };

const parse = (value: string) => (value.trim() === "" ? undefined : Number(value));
const valid = (n: number | undefined) => n === undefined || (Number.isFinite(n) && n > 0 && n < 400);

export function ProgressForm({ today, onSave }: Props) {
  const t = useT();
  const [v, setV] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const set = (key: keyof Fields) => (e: { target: { value: string } }) => setV((cur) => ({ ...cur, [key]: e.target.value.replace(/[^\d.]/g, "") }));

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const n = { weight: parse(v.weight), waist: parse(v.waist), chest: parse(v.chest), arm: parse(v.arm), hips: parse(v.hips) };
    const next: typeof errors = {};
    if (n.weight === undefined) next.weight = t("memberProgress.weightRequired");
    else if (!valid(n.weight)) next.weight = t("memberProgress.invalid");
    for (const key of ["waist", "chest", "arm", "hips"] as const) if (!valid(n[key])) next[key] = t("memberProgress.invalid");
    setErrors(next);
    if (Object.keys(next).length) return;
    onSave({ date: today, weightKg: n.weight as number, waistCm: n.waist, chestCm: n.chest, armCm: n.arm, hipsCm: n.hips });
    setV(empty);
    toast(t("memberProgress.saved"));
  }

  const field = (key: keyof Fields, label: string) => (
    <FormField label={label} error={errors[key]}>
      {(a) => <Input {...a} inputMode="decimal" value={v[key]} onChange={set(key)} />}
    </FormField>
  );

  return (
    <SectionCard title={t("memberProgress.logTitle")} className="ring-1 ring-ink/[0.04]">
      <form onSubmit={submit} noValidate className="flex flex-col gap-4">
        <p className="-mt-2 text-sm text-muted">{t("memberProgress.logHint")}</p>
        {field("weight", t("memberProgress.weight"))}
        <div className="grid grid-cols-2 gap-4">
          {field("waist", t("memberProgress.waist"))}
          {field("chest", t("memberProgress.chest"))}
          {field("arm", t("memberProgress.arm"))}
          {field("hips", t("memberProgress.hips"))}
        </div>
        <Button type="submit" size="lg">{t("memberProgress.save")}</Button>
      </form>
    </SectionCard>
  );
}
