import { getSampleMember, lastMonths, members, plans, statusOf } from "@/data/sample-db";
import type { MemberProfile, MemberQuickViewData, MemberRow, PlanOption } from "./types";

const planOf = (id: string) => plans.find((p) => p.id === id)!;

export async function getMemberRows(): Promise<MemberRow[]> {
  return members.map((m) => ({
    id: m.id,
    name: m.name,
    phone: m.phone,
    planName: planOf(m.planId).name,
    endDate: m.endDate,
    feesDue: m.feesDue,
    ...statusOf(m),
  }));
}

export async function getMemberProfile(id: string): Promise<MemberProfile | null> {
  const m = getSampleMember(id);
  if (!m) return null;
  const plan = planOf(m.planId);
  const { status, daysLeft } = statusOf(m);
  return {
    id: m.id,
    name: m.name,
    phone: m.phone,
    age: m.age,
    heightCm: m.heightCm,
    weightKg: m.weightKg,
    goal: m.goal,
    planName: plan.name,
    planPrice: plan.price,
    joinedDate: m.joinedDate,
    startDate: m.startDate,
    endDate: m.endDate,
    status,
    daysLeft,
    feesDue: m.feesDue,
    trainer: m.trainer,
    workoutPlan: m.workoutPlan,
    dietPlan: m.dietPlan,
    healthNote: m.healthNote,
    guardian: m.guardian,
    payments: [...m.payments].sort((a, b) => b.date.localeCompare(a.date)),
    visits: m.visits,
  };
}

export async function getPlanOptions(): Promise<PlanOption[]> {
  return plans.map(({ id, name, months, price }) => ({ id, name, months, price }));
}

/** Used by generateStaticParams so member pages can be prerendered. */
export function getMemberIds() {
  return members.map((m) => m.id);
}

/** Smallest possible list for the command search: id, name and phone only. */
export async function getMemberSearchIndex() {
  return members.map((m) => ({ id: m.id, name: m.name, phone: m.phone }));
}

export type MemberInsights = {
  status: { active: number; expiring: number; expired: number; paused: number };
  joined: { label: string; value: number; highlight: boolean }[];
};

export async function getMemberInsights(): Promise<MemberInsights> {
  const rows = members.map((m) => statusOf(m).status);
  const count = (s: string) => rows.filter((r) => r === s).length;
  const months = lastMonths(6);
  return {
    status: { active: count("active"), expiring: count("expiring"), expired: count("expired"), paused: count("paused") },
    joined: months.map(({ key, label }, i) => ({
      label,
      value: members.filter((m) => m.joinedDate.startsWith(key)).length,
      highlight: i === months.length - 1,
    })),
  };
}

export async function getMemberQuickView(id: string): Promise<MemberQuickViewData | null> {
  const profile = await getMemberProfile(id);
  if (!profile) return null;
  // The panel is for a quick look, so private fields never leave the server.
  const view: Partial<MemberProfile> = { ...profile };
  delete view.healthNote;
  delete view.guardian;
  return view as MemberQuickViewData;
}
