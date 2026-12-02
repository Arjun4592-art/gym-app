"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PageHeader } from "@/components/common/page-header";
import { SectionCard } from "@/components/common/section-card";
import { ArrowLeftIcon, PhoneIcon } from "@/components/icons";
import { formatDate, formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberAccountData } from "../queries";

const modeKey = { cash: "payments.modeCash", upi: "payments.modeUpi", card: "payments.modeCard" } as const;

export function MembershipView({ data }: { data: MemberAccountData }) {
  const t = useT();
  const [renewing, setRenewing] = useState(false);
  return (
    <div className="flex flex-col gap-6">
      <Link href="/member/profile" className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground">
        <ArrowLeftIcon size={18} />{t("memberMembership.back")}
      </Link>
      <PageHeader title={t("memberMembership.title")} />
      <Card tone="dark" className="relative flex flex-col gap-4 overflow-hidden p-6 md:p-8">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-20 -top-24 size-[300px] rounded-full bg-primary/25 blur-[90px]" />
        <p className="relative text-sm font-semibold text-on-dark-muted">{t("memberMembership.plan")}</p>
        <h2 className="relative text-3xl font-bold">{data.planName}</h2>
        <div className="relative flex flex-wrap items-center gap-2">
          <Badge tone={data.status === "expired" ? "danger" : data.status === "expiring" ? "warning" : "lime"}>{t(`status.${data.status}`)}</Badge>
          {data.status !== "expired" && <Badge tone="neutral">{t("memberHome.daysLeft", { count: data.daysLeft })}</Badge>}
        </div>
        <dl className="relative grid grid-cols-2 gap-4 text-sm">
          <div><dt className="text-on-dark-muted">{t("memberMembership.started")}</dt><dd className="mt-1 font-semibold">{formatDate(data.startDate)}</dd></div>
          <div><dt className="text-on-dark-muted">{t("memberMembership.ends")}</dt><dd className="mt-1 font-semibold">{formatDate(data.endDate)}</dd></div>
        </dl>
        {data.feesDue > 0 && <p className="relative text-sm font-semibold text-primary">{t("memberMembership.feesDue", { amount: formatInr(data.feesDue) })}</p>}
        <Button className="relative w-fit" onClick={() => setRenewing(true)}>{t("memberHome.renew")}</Button>
      </Card>
      <SectionCard title={t("memberMembership.paymentsTitle")} className="ring-1 ring-ink/[0.04]">
        {data.payments.length === 0 ? (
          <p className="text-sm text-muted">{t("memberMembership.noPayments")}</p>
        ) : (
          <ul className="divide-y divide-subtle">
            {data.payments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className={p.voidReason ? "text-sm font-semibold text-muted line-through" : "text-sm font-semibold"}>{formatInr(p.amount)}</p>
                  <p className="text-xs text-muted">{formatDate(p.date)} · {t(modeKey[p.mode])} · {t("memberMembership.receipt", { no: p.receipt })}</p>
                  {p.voidReason && <p className="text-xs text-danger">{t("memberMembership.voidedNote", { reason: p.voidReason })}</p>}
                </div>
              </li>
            ))}
          </ul>
        )}
      </SectionCard>
      <Dialog open={renewing} onOpenChange={setRenewing}>
        <DialogContent closeLabel={t("common.close")}>
          <DialogTitle className="pr-10 text-2xl font-bold leading-tight">{t("memberMembership.renewTitle")}</DialogTitle>
          <DialogDescription className="mt-2 text-sm text-muted">{t("memberMembership.renewHint")}</DialogDescription>
          <div className="mt-6 flex flex-col gap-3">
            <a href={`tel:${data.gymPhone.replace(/\s/g, "")}`} className="inline-flex h-12 items-center justify-center gap-2 rounded-control bg-primary text-base font-semibold text-on-primary"><PhoneIcon size={20} />{t("memberMembership.call", { phone: data.gymPhone })}</a>
            <DialogClose asChild><Button variant="ghost">{t("common.close")}</Button></DialogClose>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
