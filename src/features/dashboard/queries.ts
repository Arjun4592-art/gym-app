import type { NotificationAlert } from "@/types/notification";
import { lastMonths, members, plans, sampleCheckInTime, SAMPLE_MONTH, SAMPLE_TODAY, sparkSeries, statusOf } from "@/data/sample-db";
import { addDays } from "@/lib/dates";

export type DashboardData = {
  stats: { active: number; newThisMonth: number; expiring: number; pendingCount: number; pendingAmount: number; todayCount: number };
  hero: { collected: number; rings: { active: number; fees: number; present: number } };
  expiring: { id: string; name: string; planName: string; daysLeft: number }[];
  pending: { id: string; name: string; amount: number; dueDate: string }[];
  today: { id: string; name: string; time: string }[];
  trend: { label: string; count: number; isToday: boolean }[];
  revenue: { label: string; value: number }[];
  mix: { active: number; expiring: number; expired: number; paused: number };
  sparks: { active: number[]; expiring: number[]; pending: number[]; today: number[] };
};

const weekday = new Intl.DateTimeFormat("en-IN", { weekday: "short", timeZone: "UTC" });
const planName = (id: string) => plans.find((p) => p.id === id)?.name ?? "";

export async function getDashboardData(): Promise<DashboardData> {
  const rows = members.map((m) => ({ m, ...statusOf(m) }));
  const live = rows.filter((r) => r.status === "active" || r.status === "expiring");
  const owing = rows.filter((r) => r.m.feesDue > 0);
  const checkedInToday = rows.filter((r) => r.m.visits.includes(28));

  const collected = members
    .flatMap((m) => m.payments)
    .filter((p) => !p.voidReason && p.date.startsWith(SAMPLE_MONTH))
    .reduce((sum, p) => sum + p.amount, 0);

  const trend = Array.from({ length: 7 }, (_, i) => {
    const day = 22 + i;
    const label = weekday.format(new Date(`${addDays(SAMPLE_TODAY, i - 6)}T00:00:00Z`));
    return { label, count: members.filter((m) => m.visits.includes(day)).length, isToday: day === 28 };
  });

  const revenue = lastMonths(6).map(({ key, label }) => ({
    label,
    value: members.flatMap((m) => m.payments).filter((p) => !p.voidReason && p.date.startsWith(key)).reduce((sum, p) => sum + p.amount, 0),
  }));
  const countOf = (status: string) => rows.filter((r) => r.status === status).length;

  return {
    revenue,
    mix: { active: countOf("active"), expiring: countOf("expiring"), expired: countOf("expired"), paused: countOf("paused") },
    sparks: {
      active: sparkSeries(live.length, 21, 3),
      expiring: sparkSeries(countOf("expiring"), 22, 0),
      pending: sparkSeries(owing.length, 23, 0),
      today: trend.map((d) => d.count),
    },
    stats: {
      active: live.length,
      newThisMonth: members.filter((m) => m.joinedDate.startsWith(SAMPLE_MONTH)).length,
      expiring: rows.filter((r) => r.status === "expiring").length,
      pendingCount: owing.length,
      pendingAmount: owing.reduce((sum, r) => sum + r.m.feesDue, 0),
      todayCount: checkedInToday.length,
    },
    hero: {
      collected,
      rings: {
        active: Math.round((live.length / members.length) * 100),
        fees: Math.round(((live.length - owing.filter((r) => live.includes(r)).length) / live.length) * 100),
        present: Math.round((checkedInToday.length / live.length) * 100),
      },
    },
    expiring: rows
      .filter((r) => r.status === "expiring")
      .sort((a, b) => a.daysLeft - b.daysLeft)
      .slice(0, 5)
      .map((r) => ({ id: r.m.id, name: r.m.name, planName: planName(r.m.planId), daysLeft: r.daysLeft })),
    pending: [...owing]
      .sort((a, b) => b.m.feesDue - a.m.feesDue)
      .slice(0, 5)
      .map((r) => ({ id: r.m.id, name: r.m.name, amount: r.m.feesDue, dueDate: addDays(r.m.startDate, 7) })),
    today: checkedInToday
      .map((r) => ({ id: r.m.id, name: r.m.name, time: sampleCheckInTime(r.m.id) }))
      .sort((a, b) => b.time.localeCompare(a.time))
      .slice(0, 6),
    trend,
  };
}

/** What the bell shows: memberships ending soon, recently expired, and the largest unpaid fees. */
export async function getNotifications(): Promise<NotificationAlert[]> {
  const rows = members.map((m) => ({ m, ...statusOf(m) }));
  const ending = rows
    .filter((r) => r.status === "expiring" && r.daysLeft <= 1)
    .sort((a, b) => a.daysLeft - b.daysLeft)
    .map<NotificationAlert>((r) => ({ id: `end-${r.m.id}`, kind: r.daysLeft === 0 ? "endsToday" : "endsTomorrow", name: r.m.name, href: `/owner/members/${r.m.id}` }));
  const owing = rows
    .filter((r) => r.m.feesDue > 0)
    .sort((a, b) => b.m.feesDue - a.m.feesDue)
    .slice(0, 2)
    .map<NotificationAlert>((r) => ({ id: `fee-${r.m.id}`, kind: "feesDue", name: r.m.name, amount: r.m.feesDue, href: `/owner/members/${r.m.id}` }));
  const expired = rows
    .filter((r) => r.status === "expired" && r.daysLeft >= -5)
    .slice(0, 1)
    .map<NotificationAlert>((r) => ({ id: `exp-${r.m.id}`, kind: "expiredAgo", name: r.m.name, days: Math.abs(r.daysLeft), href: `/owner/members/${r.m.id}` }));
  return [...ending.slice(0, 3), ...owing, ...expired];
}
