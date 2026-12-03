"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { FormField } from "@/components/common/form-field";
import { PageHeader } from "@/components/common/page-header";
import { CheckCircleIcon, InfoIcon, MapPinIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { isValidCode } from "@/lib/checkin-code";
import { distanceMetres, getPosition, isInsideArea, type PositionResult } from "@/lib/geo";
import { useT } from "@/lib/i18n/locale-provider";
import { checkInActions, useCheckIns } from "@/lib/stores/checkins";
import { useGymSettings } from "@/lib/stores/gym-settings";
import { SelfieCapture } from "./selfie-capture";

type Props = { memberId: string; name: string; expired: boolean };
type Where = { distanceM: number; inside: boolean } | { failed: "denied" | "unavailable" | "timeout" } | null;

const timeOf = (iso: string) => new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
const sameDay = (iso: string) => new Date(iso).toDateString() === new Date().toDateString();

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <Card className="flex flex-col gap-4 ring-1 ring-ink/[0.04]">
      <h2 className="flex items-center gap-3 text-lg font-bold">
        <span aria-hidden="true" className="inline-flex size-8 items-center justify-center rounded-full bg-ink text-sm text-on-dark">{n}</span>
        {title}
      </h2>
      {children}
    </Card>
  );
}

/** Member check-in on the phone: the code on the front-desk screen, the member's location, and a selfie. */
export function CheckinFlow({ memberId, name, expired }: Props) {
  const t = useT();
  const settings = useGymSettings();
  const checkIns = useCheckIns();
  const [code, setCode] = useState("");
  const [where, setWhere] = useState<Where>(null);
  const [locating, setLocating] = useState(false);
  const [selfie, setSelfie] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const today = checkIns.find((c) => c.memberId === memberId && sameDay(c.at));
  const hasPoint = settings.latitude !== null && settings.longitude !== null;

  async function locate() {
    setLocating(true);
    const result: PositionResult = await getPosition();
    setLocating(false);
    if (!result.ok) return setWhere({ failed: result.reason });
    if (!hasPoint) return setWhere({ distanceM: 0, inside: true });
    const distanceM = distanceMetres({ lat: result.position.lat, lng: result.position.lng }, { lat: settings.latitude!, lng: settings.longitude! });
    setWhere({ distanceM, inside: isInsideArea(distanceM, settings.radiusM, result.position.accuracyM) });
  }

  function submit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    if (!isValidCode(code)) return setError(t("checkin.errCode"));
    const located = where !== null && "distanceM" in where;
    if (settings.requireLocation && hasPoint && !located) return setError(t("checkin.errNeedLocation"));
    if (settings.requireLocation && hasPoint && located && !where.inside) return setError(t("checkin.errOutside", { metres: where.distanceM }));
    if (settings.requireSelfie && !selfie) return setError(t("checkin.errNeedSelfie"));
    checkInActions.add({
      id: `ci-${Date.now().toString(36)}`,
      memberId,
      name,
      at: new Date().toISOString(),
      distanceM: located && hasPoint ? where.distanceM : null,
      insideArea: located && hasPoint ? where.inside : null,
      selfie,
    });
    toast(t("checkin.done"));
  }

  if (expired) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title={t("checkin.title")} />
        <p className="flex items-start gap-3 rounded-control bg-warning-bg p-4 text-sm text-warning"><InfoIcon size={20} className="mt-0.5 shrink-0" />{t("checkin.expired")}</p>
      </div>
    );
  }

  if (today) {
    return (
      <div className="flex flex-col gap-6">
        <PageHeader title={t("checkin.title")} />
        <Card tone="lime" className="flex flex-col gap-4 p-6 md:p-8" role="status">
          <CheckCircleIcon size={36} />
          <h2 className="text-2xl font-bold">{t("checkin.doneTitle")}</h2>
          <p className="text-base font-semibold">{t("checkin.doneAt", { time: timeOf(today.at) })}</p>
          <Link href="/member/workout" className={buttonVariants({ variant: "secondary", size: "lg", className: "w-full sm:w-fit" })}>{t("checkin.toWorkout")}</Link>
        </Card>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-6">
      <PageHeader title={t("checkin.title")} subtitle={t("checkin.subtitle")} />
      <Step n={1} title={t("checkin.stepCode")}>
        <FormField label={t("checkin.codeLabel")} hint={t("checkin.codeHint")}>
          {(a) => <Input {...a} inputMode="numeric" autoComplete="one-time-code" maxLength={6} placeholder="000000" value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} className="max-w-48 text-center font-mono text-2xl tracking-[0.3em]" />}
        </FormField>
      </Step>
      <Step n={2} title={t("checkin.stepLocation")}>
        <div className="flex flex-col items-start gap-3">
          <Button type="button" variant="outline" loading={locating} onClick={locate}><MapPinIcon size={18} />{t("checkin.shareLocation")}</Button>
          {where && "distanceM" in where && (
            <p role="status" className={cn("rounded-control px-4 py-3 text-sm font-semibold", where.inside ? "bg-success-bg text-success" : "bg-warning-bg text-warning")}>
              {!hasPoint ? t("checkin.locationShared") : where.inside ? t("checkin.insideArea", { metres: where.distanceM }) : t("checkin.outsideArea", { metres: where.distanceM })}
            </p>
          )}
          {where && "failed" in where && <p role="alert" className="rounded-control bg-warning-bg px-4 py-3 text-sm text-warning">{t(`checkin.locFail.${where.failed}`)}</p>}
        </div>
      </Step>
      <Step n={3} title={t("checkin.stepSelfie")}>
        <SelfieCapture value={selfie} onChange={setSelfie} />
      </Step>
      {error && <p role="alert" className="rounded-control bg-danger-bg p-4 text-sm font-semibold text-danger">{error}</p>}
      <p className="flex items-start gap-3 text-xs text-muted"><InfoIcon size={16} className="mt-0.5 shrink-0" />{t("checkin.privacy")}</p>
      <Button type="submit" size="lg" disabled={code.length !== 6}>{t("checkin.submit")}</Button>
    </form>
  );
}
