"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { RingGauge } from "@/components/common/ring-gauge";
import { QrIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { useCheckIns } from "@/lib/stores/checkins";
import type { MemberHomeData } from "../queries";

const clamp = (n: number) => Math.max(0, Math.min(100, n));

export function MembershipHero({ data }: { data: MemberHomeData }) {
  const t = useT();
  const ended = data.status === "expired";
  // A check-in made from the phone today, with its selfie and location, replaces the sample "already checked in" flag.
  const mine = useCheckIns().find((c) => c.memberId === data.memberId && new Date(c.at).toDateString() === new Date().toDateString());
  const checkedAt = mine ? new Date(mine.at).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }) : null;
  const done = data.checkedInToday || checkedAt !== null;

  return (
    <Card tone="dark" className="relative flex flex-col gap-6 overflow-hidden p-6 md:p-8">
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-24 -top-28 size-[340px] rounded-full bg-primary/25 blur-[90px]" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-on-dark-muted">{t("memberHome.membership")}</p>
          <h2 className="mt-1 text-2xl font-bold md:text-3xl">{data.planName}</h2>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Badge tone={ended ? "danger" : data.status === "expiring" ? "warning" : "lime"}>{t(`status.${data.status}`)}</Badge>
            <span className="text-sm text-on-dark-muted">{ended ? t("memberHome.expiredTitle") : t("memberHome.endsOn", { date: formatDate(data.endDate) })}</span>
          </div>
        </div>
        <RingGauge value={clamp(Math.round((data.daysLeft / 90) * 100))} label={t("memberHome.daysLeft", { count: Math.max(0, data.daysLeft) })} strokeClassName="stroke-primary" />
      </div>
      {ended ? (
        <p className="relative text-sm text-on-dark-muted">{t("memberHome.expiredHint")}</p>
      ) : (
        <div className="relative flex flex-wrap items-center gap-3">
          {done ? (
            <span className={buttonVariants({ size: "lg", className: "pointer-events-none opacity-60" })} aria-disabled="true">
              <QrIcon size={20} />
              {checkedAt ? t("memberHome.checkedIn", { time: checkedAt }) : t("memberHome.checkedInToday")}
            </span>
          ) : (
            <Link href="/member/checkin" className={buttonVariants({ size: "lg" })}>
              <QrIcon size={20} />
              {t("memberHome.checkIn")}
            </Link>
          )}
          {data.status === "expiring" && <Link href="/member/membership" className={buttonVariants({ variant: "outline", size: "lg" })}>{t("memberHome.renew")}</Link>}
        </div>
      )}
    </Card>
  );
}
