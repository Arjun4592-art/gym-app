"use client";

import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Switch } from "@/components/ui/switch";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { MapPinIcon } from "@/components/icons";
import { getPosition } from "@/lib/geo";
import { useT } from "@/lib/i18n/locale-provider";
import { saveGymSettings, useGymSettings } from "@/lib/stores/gym-settings";
import { useMounted } from "@/lib/use-mounted";
import type { GymSettings } from "@/types/content";

const zones = ["Asia/Kolkata", "Asia/Dubai", "Asia/Singapore", "Europe/London"];

/** Waits for the browser so the form starts with what the owner saved last, not the sample values. */
export function SettingsForm({ initial }: { initial: GymSettings }) {
  const mounted = useMounted();
  const saved = useGymSettings();
  if (!mounted) return <Skeleton className="h-[640px] w-full rounded-panel" />;
  return <SettingsFields initial={saved ?? initial} />;
}

const num = (text: string) => (text.trim() === "" || Number.isNaN(Number(text)) ? null : Number(text));

function SettingsFields({ initial }: { initial: GymSettings }) {
  const t = useT();
  const [v, setV] = useState({ ...initial, calorieFloor: String(initial.calorieFloor), latitude: initial.latitude === null ? "" : String(initial.latitude), longitude: initial.longitude === null ? "" : String(initial.longitude), radiusM: String(initial.radiusM) });
  const [errors, setErrors] = useState<{ name?: string; floor?: string; place?: string; radius?: string }>({});
  const [locating, setLocating] = useState(false);
  const set = <K extends keyof typeof v>(key: K) => (e: { target: { value: string } }) => setV((cur) => ({ ...cur, [key]: e.target.value }));

  function submit(event: React.FormEvent) {
    event.preventDefault();
    const floor = Number(v.calorieFloor);
    const lat = num(v.latitude);
    const lng = num(v.longitude);
    const radius = Number(v.radiusM);
    const next = {
      name: v.name.trim() ? undefined : t("settings.nameRequired"),
      floor: floor >= 800 && floor <= 3000 ? undefined : t("settings.floorInvalid"),
      place: (lat === null) !== (lng === null) || (lat !== null && (lat < -90 || lat > 90)) || (lng !== null && (lng < -180 || lng > 180)) ? t("settings.placeInvalid") : undefined,
      radius: radius >= 30 && radius <= 1000 ? undefined : t("settings.radiusInvalid"),
    };
    setErrors(next);
    if (next.name || next.floor || next.place || next.radius) return;
    saveGymSettings({ ...v, calorieFloor: floor, latitude: lat, longitude: lng, radiusM: radius });
    toast(t("settings.saved"));
  }

  async function useHere() {
    setLocating(true);
    const result = await getPosition();
    setLocating(false);
    if (!result.ok) return toast(t(`checkin.locFail.${result.reason}`));
    setV((cur) => ({ ...cur, latitude: result.position.lat.toFixed(6), longitude: result.position.lng.toFixed(6) }));
    toast(t("settings.placeFilled", { metres: result.position.accuracyM }));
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
          <SectionCard title={t("settings.checkinSection")} className="ring-1 ring-ink/[0.04]">
            <div className="flex flex-col gap-4">
              <p className="-mt-2 text-sm text-muted">{t("settings.checkinHint")}</p>
              <Button type="button" variant="outline" loading={locating} onClick={useHere} className="w-fit"><MapPinIcon size={18} />{t("settings.useHere")}</Button>
              <div className="grid gap-4 sm:grid-cols-2">
                <FormField label={t("settings.latitude")} error={errors.place}>{(a) => <Input {...a} inputMode="decimal" value={v.latitude} onChange={set("latitude")} />}</FormField>
                <FormField label={t("settings.longitude")}>{(a) => <Input {...a} inputMode="decimal" value={v.longitude} onChange={set("longitude")} />}</FormField>
              </div>
              <FormField label={t("settings.radius")} hint={t("settings.radiusHint")} error={errors.radius}>{(a) => <Input {...a} type="number" inputMode="numeric" value={v.radiusM} onChange={set("radiusM")} />}</FormField>
              <div className="flex items-start justify-between gap-4">
                <div><p id="req-loc" className="text-sm font-semibold">{t("settings.requireLocation")}</p><p className="text-xs text-muted">{t("settings.requireLocationHint")}</p></div>
                <Switch aria-labelledby="req-loc" checked={v.requireLocation} onCheckedChange={(on) => setV((cur) => ({ ...cur, requireLocation: on }))} />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div><p id="req-selfie" className="text-sm font-semibold">{t("settings.requireSelfie")}</p><p className="text-xs text-muted">{t("settings.requireSelfieHint")}</p></div>
                <Switch aria-labelledby="req-selfie" checked={v.requireSelfie} onCheckedChange={(on) => setV((cur) => ({ ...cur, requireSelfie: on }))} />
              </div>
            </div>
          </SectionCard>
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
