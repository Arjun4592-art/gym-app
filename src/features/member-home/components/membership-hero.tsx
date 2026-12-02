"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { toast } from "@/components/ui/toast";
import { Card } from "@/components/ui/card";
import { RingGauge } from "@/components/common/ring-gauge";
import { QrIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberHomeData } from "../queries";

const clamp = (n: number) => Math.max(0, Math.min(100, n));

export function MembershipHero({ data }: { data: MemberHomeData }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const [checkedAt, setCheckedAt] = useState<string | null>(null);
  const ended = data.status === "expired";
  const done = data.checkedInToday || checkedAt !== null;

  function scan() {
    const now = new Date();
    setCheckedAt(now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true }));
    setOpen(false);
    toast(t("memberHome.checkedInToast", { name: data.firstName }));
  }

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
          <Button size="lg" disabled={done} onClick={() => setOpen(true)}>
            <QrIcon size={20} />
            {checkedAt ? t("memberHome.checkedIn", { time: checkedAt }) : data.checkedInToday ? t("memberHome.checkedInToday") : t("memberHome.checkIn")}
          </Button>
          {data.status === "expiring" && <Link href="/member/membership" className={buttonVariants({ variant: "outline", size: "lg" })}>{t("memberHome.renew")}</Link>}
        </div>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent closeLabel={t("common.close")}>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("memberHome.scanTitle")}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("memberHome.scanHint")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-3">
            <Button size="lg" onClick={scan}><QrIcon size={20} />{t("memberHome.scanAction")}</Button>
            <p className="text-center text-xs text-muted">{t("memberHome.scanSample")}</p>
            <DialogClose asChild><Button variant="ghost">{t("common.cancel")}</Button></DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  );
}
