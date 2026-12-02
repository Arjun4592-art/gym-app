"use client";

import { Progress } from "@/components/ui/progress";
import { SectionCard } from "@/components/common/section-card";
import { CheckCircleIcon, RupeeIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { formatDate, formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberPayment } from "../types";

type Props = {
  planPrice: number;
  startDate: string;
  feesDue: number;
  payments: MemberPayment[];
  /** Narrower layout for the side panel */
  compact?: boolean;
};

const modeKey = { cash: "payments.modeCash", upi: "payments.modeUpi", card: "payments.modeCard" } as const;

/** Where the member stands on fees: how much of the plan is paid, what is due, and the latest payments. */
export function MemberFeesCard({ planPrice, startDate, feesDue, payments, compact }: Props) {
  const t = useT();
  const paid = payments.filter((p) => p.voidReason === undefined && p.date >= startDate).reduce((sum, p) => sum + p.amount, 0);
  const percent = planPrice > 0 ? Math.round((Math.min(paid, planPrice) / planPrice) * 100) : 0;
  const recent = payments.slice(0, compact ? 3 : 4);
  return (
    <SectionCard title={t("member.fees.title")} className="ring-1 ring-ink/[0.04]">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[34px] font-bold leading-none tracking-tight">{formatInr(paid)}</p>
          <p className="mt-2 text-sm text-muted">{t("member.fees.paidOf", { paid: formatInr(paid), price: formatInr(planPrice) })}</p>
        </div>
        <span
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold",
            feesDue > 0 ? "bg-danger-bg text-danger" : "bg-success-bg text-success",
          )}
        >
          {feesDue > 0 ? <RupeeIcon size={15} strokeWidth={2.2} /> : <CheckCircleIcon size={16} strokeWidth={2.2} />}
          {feesDue > 0 ? `${t("member.fees.due")}: ${formatInr(feesDue)}` : t("member.fees.clear")}
        </span>
      </div>
      <Progress value={percent} label={t("member.fees.progress", { percent })} className="mt-5" barClassName={feesDue > 0 ? "bg-chart-orange" : "bg-ink"} />
      <p className="mt-2 text-xs text-muted">{t("member.fees.progress", { percent })}</p>

      <h3 className="mb-2 mt-6 text-sm font-semibold">{t("member.fees.recent")}</h3>
      {recent.length === 0 ? (
        <p className="rounded-2xl bg-subtle/50 px-4 py-5 text-center text-sm text-muted">{t("member.fees.none")}</p>
      ) : (
        <ul className="divide-y divide-subtle">
          {recent.map((p) => {
            const voided = p.voidReason !== undefined;
            return (
              <li key={p.id} className="flex items-center justify-between gap-3 py-2.5 first:pt-0 last:pb-0">
                <div className="min-w-0">
                  <p className={cn("text-sm font-semibold", voided && "text-muted line-through")}>{formatInr(p.amount)}</p>
                  <p className="text-xs text-muted">{formatDate(p.date)}, {t(modeKey[p.mode])}</p>
                </div>
                <span className={cn("rounded-full px-2.5 py-1 text-xs font-bold", voided ? "bg-subtle text-muted" : "bg-success-bg text-success")}>
                  {voided ? t("status.voided") : t("status.paid")}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </SectionCard>
  );
}
