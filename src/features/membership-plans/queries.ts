import { members, plans } from "@/data/sample-db";

export type PlanSummary = {
  id: string;
  name: string;
  months: number;
  price: number;
  memberCount: number;
  popular: boolean;
  /** Money collected from members on this plan (payments that were not voided) */
  revenue: number;
};

export async function getPlanSummaries(): Promise<PlanSummary[]> {
  const counts = plans.map((p) => members.filter((m) => m.planId === p.id).length);
  const top = Math.max(...counts);
  return plans.map((p, i) => ({
    ...p,
    memberCount: counts[i],
    popular: counts[i] === top,
    revenue: members
      .filter((m) => m.planId === p.id)
      .flatMap((m) => m.payments)
      .filter((pay) => !pay.voidReason)
      .reduce((sum, pay) => sum + pay.amount, 0),
  }));
}
