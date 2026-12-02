"use client";

import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ClockIcon, MegaphoneIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { useLocale } from "@/lib/i18n/locale-provider";
import { localized } from "@/lib/i18n/localized";
import { riseStyle } from "@/lib/motion";
import type { MemberHomeData } from "../queries";
import { Greeting } from "./greeting";
import { MembershipHero } from "./membership-hero";
import { DietCard, StreakCard, WorkoutCard } from "./today-cards";

export function MemberHome({ data }: { data: MemberHomeData }) {
  const { locale, t } = useLocale();
  return (
    <div className="flex flex-col gap-6">
      <Greeting name={data.firstName} />
      {data.status === "expiring" && (
        <Card tone="lime" className="rise flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between" style={riseStyle(0)}>
          <p className="text-base font-bold">{t("memberHome.expiringTitle", { count: data.daysLeft })}</p>
          <Link href="/member/membership" className={buttonVariants({ variant: "secondary" })}>{t("memberHome.renew")}</Link>
        </Card>
      )}
      <div className="rise" style={riseStyle(1)}><MembershipHero data={data} /></div>
      <div className="grid gap-4 md:grid-cols-2 md:gap-6">
        <div className="rise" style={riseStyle(2)}><WorkoutCard workout={data.workout} /></div>
        <div className="rise" style={riseStyle(3)}><DietCard diet={data.diet} /></div>
      </div>
      <div className="rise" style={riseStyle(4)}><StreakCard streak={data.streak} visits={data.visitsThisMonth} /></div>
      <section className="rise flex flex-col gap-3" style={riseStyle(5)}>
        <div className="flex items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-lg font-bold"><MegaphoneIcon size={20} />{t("memberHome.gymNews")}</h2>
          <Badge tone="neutral"><ClockIcon size={14} strokeWidth={2} />{t("memberHome.timings", { opens: data.opens, closes: data.closes })}</Badge>
        </div>
        <ul className="flex flex-col gap-3">
          {data.announcements.map((a) => (
            <li key={a.id}>
              <Card className="ring-1 ring-ink/[0.04]">
                <p className="text-xs text-muted">{formatDate(a.date)}</p>
                <p className="mt-1 text-base font-bold">{localized(a.title, locale)}</p>
                <p className="mt-1 text-sm text-muted">{localized(a.body, locale)}</p>
              </Card>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
