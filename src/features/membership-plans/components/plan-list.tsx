"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { PageHeader } from "@/components/common/page-header";
import { PlusIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { PlanSummary } from "../queries";
import { PlanCard } from "./plan-card";
import { PlanForm } from "./plan-form";
import { PlanInsights } from "./plan-insights";

export function PlanList({ initial }: { initial: PlanSummary[] }) {
  const t = useT();
  const [plans, setPlans] = useState(initial);
  const [adding, setAdding] = useState(false);

  function add(plan: { name: string; months: number; price: number }) {
    setPlans((list) => [...list, { id: `plan-${list.length + 1}`, ...plan, memberCount: 0, popular: false, revenue: 0 }]);
    toast(t("plans.created"));
  }

  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t("plans.title")}
        subtitle={t("plans.subtitle")}
        actions={<Button onClick={() => setAdding(true)}><PlusIcon size={18} />{t("plans.add")}</Button>}
      />
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-4">
        {plans.map((plan, i) => <li key={plan.id}><PlanCard plan={plan} index={i} /></li>)}
      </ul>
      <PlanInsights plans={plans} />
      <PlanForm open={adding} onOpenChange={setAdding} onSave={add} />
    </div>
  );
}
