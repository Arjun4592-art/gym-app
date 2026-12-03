"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeftIcon } from "@/components/icons";
import { LogoMark } from "@/components/icons/logo-mark";
import { LanguageSwitch } from "@/components/common/language-switch";
import { QrCode } from "@/components/common/qr-code";
import { CODE_WINDOW_SECONDS as WINDOW_SECONDS, codeFor, minuteOf } from "@/lib/checkin-code";
import { useT } from "@/lib/i18n/locale-provider";

/** Front-desk screen: a QR code that changes every minute, so a photo of it is useless from home. */
export function CheckinScreen({ gymName }: { gymName: string }) {
  const t = useT();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    const tick = () => setNow(Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const minute = now === null ? null : minuteOf(now);
  const seconds = now === null ? WINDOW_SECONDS : WINDOW_SECONDS - Math.floor((now / 1000) % WINDOW_SECONDS);

  return (
    <div className="on-dark relative flex min-h-dvh flex-col items-center justify-center gap-8 overflow-hidden bg-ink px-6 py-10 text-center text-on-dark">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-24 -top-28 size-[420px] rounded-full bg-primary/25 blur-[100px]" />
      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-4 sm:p-6">
        <Link href="/owner/attendance" className="inline-flex items-center gap-2 rounded-full bg-ink-raised px-4 py-2.5 text-sm font-semibold text-on-dark-muted transition-colors hover:text-on-dark">
          <ArrowLeftIcon size={18} />{t("qrScreen.back")}
        </Link>
        <LanguageSwitch tone="dark" />
      </div>
      <div className="relative flex flex-col items-center gap-3">
        <LogoMark size={36} className="text-primary" />
        <p className="text-sm font-semibold text-on-dark-muted">{gymName}</p>
        <h1 className="text-3xl font-bold tracking-tight md:text-5xl">{t("qrScreen.heading")}</h1>
        <p className="max-w-md text-base text-on-dark-muted">{t("qrScreen.hint")}</p>
      </div>
      <div className="relative rounded-shell bg-card p-5 shadow-float">
        {minute !== null ? <QrCode value={`GYM-CHECKIN-${codeFor(minute)}`} label={t("qrScreen.qrAria")} className="size-[min(70vw,320px)]" /> : <div className="size-[min(70vw,320px)]" aria-hidden="true" />}
      </div>
      {minute !== null && (
        <div className="relative flex flex-col items-center gap-1">
          <p className="text-sm text-on-dark-muted">{t("qrScreen.typeCode")}</p>
          <p className="font-mono text-5xl font-bold tracking-[0.25em] text-primary" aria-label={t("qrScreen.codeAria")}>{codeFor(minute)}</p>
        </div>
      )}
      <div className="relative flex flex-col items-center gap-2">
        <p className="rounded-full bg-primary px-5 py-2 text-sm font-bold text-on-primary" aria-live="off">{t("qrScreen.changes", { seconds })}</p>
        <p className="max-w-md text-sm text-on-dark-muted">{t("qrScreen.why")}</p>
      </div>
    </div>
  );
}
