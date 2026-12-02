"use client";

import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { UsersIcon } from "@/components/icons";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { PlanSummary } from "../queries";

export function PlanCard({ plan, index }: { plan: PlanSummary; index: number }) {
  const t = useT();
  const duration = plan.months === 1 ? t("plans.durationOne") : t("plans.durationOther", { months: plan.months });
  const popular = plan.popular;
  return (
    <Card tone={popular ? "dark" : "default"} style={riseStyle(index)} className="rise lift relative flex flex-col gap-6 overflow-hidden p-6 ring-1 ring-ink/[0.04]">
      {popular && <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-16 -top-20 size-56 rounded-full bg-primary/25 blur-[70px]" />}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold">{plan.name}</h3>
          <p className={popular ? "text-sm text-on-dark-muted" : "text-sm text-muted"}>{duration}</p>
        </div>
        {popular && <Badge tone="lime">{t("plans.popular")}</Badge>}
      </div>
      <div>
        <p className="text-[40px] font-bold leading-none tracking-tight">{formatInr(plan.price)}</p>
        <p className={popular ? "mt-2 text-sm text-on-dark-muted" : "mt-2 text-sm text-muted"}>
          {t("plans.perMonth", { amount: formatInr(Math.round(plan.price / plan.months)) })}
        </p>
      </div>
      <p className={popular ? "flex items-center gap-2 text-sm font-semibold text-primary" : "flex items-center gap-2 text-sm font-semibold"}>
        <UsersIcon size={18} />
        {t("plans.members", { count: plan.memberCount })}
      </p>
    </Card>
  );
}
