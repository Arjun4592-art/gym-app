"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Button, buttonVariants } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Skeleton } from "@/components/ui/skeleton";
import { AnimatedNumber } from "@/components/common/animated-number";
import { SectionCard } from "@/components/common/section-card";
import { StatusBadge } from "@/components/common/status-badge";
import { ArrowRightIcon, PhoneIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { CalendarConfig } from "@/data/sample-gym";
import type { MemberQuickViewData } from "../types";
import { AssignedPlansCard } from "./assigned-plans-card";
import { AttendanceSnapshot } from "./attendance-snapshot";
import { InfoRow } from "./info-row";
import { MemberFeesCard } from "./member-fees-card";

type Props = { memberId: string | null; calendar: CalendarConfig; onClose: () => void };
type Loaded = { key: string; data: MemberQuickViewData | null };

function PanelSkeleton() {
  return (
    <div className="flex flex-col gap-4 p-4" aria-busy="true">
      <Skeleton className="h-44 w-full rounded-panel" />
      <Skeleton className="h-64 w-full rounded-panel" />
      <Skeleton className="h-64 w-full rounded-panel" />
    </div>
  );
}

/**
 * Side panel opened from the member list. It loads the member when opened and shows
 * fees, attendance and details together, so the owner does not have to leave the list.
 */
export function MemberQuickView({ memberId, calendar, onClose }: Props) {
  const t = useT();
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const [attempt, setAttempt] = useState(0);
  const key = memberId ? `${memberId}:${attempt}` : null;

  useEffect(() => {
    if (!memberId || !key) return;
    const controller = new AbortController();
    fetch(`/api/owner/members/${memberId}`, { signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<MemberQuickViewData>) : null))
      .then((data) => setLoaded({ key, data }))
      .catch((error: unknown) => {
        if ((error as Error).name !== "AbortError") setLoaded({ key, data: null });
      });
    return () => controller.abort();
  }, [memberId, key]);

  const loading = key !== null && loaded?.key !== key;
  const member = loaded?.key === key ? loaded?.data : null;

  return (
    <Dialog open={memberId !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent variant="panel" closeLabel={t("common.close")} className="flex flex-col bg-background">
        <DialogTitle className="sr-only">{member?.name ?? t("member.quick.title")}</DialogTitle>
        <DialogDescription className="sr-only">{t("member.quick.title")}</DialogDescription>

        {loading && <PanelSkeleton />}

        {!loading && !member && (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="text-base font-semibold">{t("member.quick.loadError")}</p>
            <Button variant="outline" onClick={() => setAttempt((a) => a + 1)}>{t("common.tryAgain")}</Button>
          </div>
        )}

        {member && (
          <>
            <header className="on-dark relative shrink-0 overflow-hidden bg-ink p-6 pb-7 pt-8 text-on-dark">
              <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-16 -top-20 size-64 rounded-full bg-primary/25 blur-[70px]" />
              <div className="relative flex items-center gap-4 pr-12">
                <Avatar name={member.name} size="xl" className="shrink-0" />
                <div className="min-w-0">
                  <h2 className="text-2xl font-bold leading-tight tracking-tight">{member.name}</h2>
                  <p className="mt-1 flex items-center gap-2 text-sm text-on-dark-muted"><PhoneIcon size={14} />{member.phone}</p>
                  <div className="mt-3"><StatusBadge status={member.status} /></div>
                </div>
              </div>
              <div className="relative mt-6 flex items-end justify-between gap-4 border-t border-on-dark/10 pt-5">
                <div>
                  <p className="text-xs text-on-dark-muted">{member.planName}</p>
                  <p className="text-sm text-on-dark-muted">{t("members.expiresOn", { date: formatDate(member.endDate) })}</p>
                </div>
                {member.daysLeft >= 0 ? (
                  <div className="text-right">
                    <p className="text-xs text-on-dark-muted">{t("member.daysLeft")}</p>
                    <p className="text-[44px] font-bold leading-none tracking-tight text-primary"><AnimatedNumber value={member.daysLeft} /></p>
                  </div>
                ) : (
                  <p className="text-sm font-semibold text-on-dark-muted">{t("member.expiredLabel")}</p>
                )}
              </div>
            </header>

            <div className="flex shrink-0 flex-col gap-4 p-4">
              <MemberFeesCard planPrice={member.planPrice} startDate={member.startDate} feesDue={member.feesDue} payments={member.payments} compact />
              <AttendanceSnapshot calendar={calendar} visits={member.visits} />
              <SectionCard title={t("member.details.title")} className="ring-1 ring-ink/[0.04]">
                <dl className="divide-y divide-subtle">
                  <InfoRow label={t("member.details.age")} value={member.age} />
                  <InfoRow label={t("member.details.height")} value={`${member.heightCm} cm`} />
                  <InfoRow label={t("member.details.weight")} value={`${member.weightKg} kg`} />
                  <InfoRow label={t("member.details.goal")} value={t(`goal.${member.goal}`)} />
                  <InfoRow label={t("member.details.trainer")} value={member.trainer ?? <span className="font-medium text-muted">{t("member.details.none")}</span>} />
                </dl>
              </SectionCard>
              <AssignedPlansCard workoutPlan={member.workoutPlan} dietPlan={member.dietPlan} />
            </div>

            <footer className="sticky bottom-0 mt-auto shrink-0 border-t border-subtle bg-card/90 p-4 backdrop-blur-md">
              <Link href={`/owner/members/${member.id}`} className={buttonVariants({ size: "lg", className: "w-full" })}>
                {t("member.quick.openFull")}
                <ArrowRightIcon size={20} />
              </Link>
            </footer>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
