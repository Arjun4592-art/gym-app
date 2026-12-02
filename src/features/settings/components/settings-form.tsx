"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { useT } from "@/lib/i18n/locale-provider";
import type { GymSettings } from "@/types/content";

const zones = ["Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Europe/London"];

export function SettingsForm({ initial }: { initial: GymSettings }) {
  const t = useT();
  const [v, setV] = useState({ ...initial, calorieFloor: String(initial.calorieFloor) });
  const [errors, setErrors] = useState<{ name?: string; floor?: string }>({});
  const set = <K extends keyof typeof v>(key: K) => (e: { target: { value: string } }) => setV((cur) => ({ ...cur, [key]: e.target.value }));

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const floor = Number(v.calorieFloor);
    const next = {
      name: v.name.trim() ? undefined : t("settings.nameRequired"),
      floor: floor >= 800 && floor <= 3000 ? undefined : t("settings.floorInvalid"),
    };
    setErrors(next);
    if (!next.name && !next.floor) toast(t("settings.saved"));
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-8">
      <PageHeader title={t("settings.title")} subtitle={t("settings.subtitle")} actions={<Button type="submit" size="lg">{t("common.save")}</Button>} />
      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        <SectionCard title={t("settings.gymSection")} className="ring-1 ring-ink/[0.04]">
          <div className="flex flex-col gap-4">
            <FormField label={t("settings.name")} error={errors.name}>{(a) => <Input {...a} value={v.name} onChange={set("name")} />}</FormField>
            <FormField label={t("settings.address")}>{(a) => <Input {...a} value={v.address} onChange={set("address")} />}</FormField>
            <div className="grid gap-4 sm:grid-cols-2">
              <FormField label={t("settings.phone")}>{(a) => <Input {...a} type="tel" value={v.phone} onChange={set("phone")} />}</FormField>
              <FormField label={t("settings.email")}>{(a) => <Input {...a} type="email" value={v.email} onChange={set("email")} />}</FormField>
            </div>
          </div>
        </SectionCard>
        <div className="flex flex-col gap-4 md:gap-6">
          <SectionCard title={t("settings.timingsSection")} className="ring-1 ring-ink/[0.04]">
            <div className="flex flex-col gap-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label={t("settings.opens")}>{(a) => <Input {...a} type="time" value={v.opens} onChange={set("opens")} />}</FormField>
                <FormField label={t("settings.closes")}>{(a) => <Input {...a} type="time" value={v.closes} onChange={set("closes")} />}</FormField>
              </div>
              <FormField label={t("settings.timeZone")} hint={t("settings.timeZoneHint")}>
                {(a) => <Select {...a} value={v.timeZone} onChange={set("timeZone")}>{zones.map((z) => <option key={z} value={z}>{z}</option>)}</Select>}
              </FormField>
            </div>
          </SectionCard>
          <SectionCard title={t("settings.languageSection")} className="ring-1 ring-ink/[0.04]">
            <div className="flex flex-col gap-4">
              <FormField label={t("settings.defaultLanguage")}>
                {(a) => (
                  <Select {...a} value={v.defaultLanguage} onChange={set("defaultLanguage")}>
                    <option value="en">English</option>
                    <option value="hi-Latn">Hinglish</option>
                  </Select>
                )}
              </FormField>
              <FormField label={t("settings.calorieFloor")} hint={t("settings.calorieFloorHint")} error={errors.floor}>
                {(a) => <Input {...a} type="number" inputMode="numeric" value={v.calorieFloor} onChange={set("calorieFloor")} />}
              </FormField>
            </div>
          </SectionCard>
        </div>
      </div>
    </form>
  );
}
