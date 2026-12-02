import { announcements } from "@/data/sample-gym-extras";
import { dietTotal } from "@/data/sample-diets";
import { getMemberContext } from "@/data/sample-member";
import { currentStreak } from "@/lib/streak";
import { resolveToday } from "@/lib/workout-today";
import type { Announcement, BodyPart } from "@/types/content";
import type { MemberStatus } from "@/types/gym";

export type MemberHomeData = {
  name: string;
  firstName: string;
  status: MemberStatus;
  daysLeft: number;
  endDate: string;
  planName: string;
  canCheckIn: boolean;
  checkedInToday: boolean;
  streak: number;
  visitsThisMonth: number;
  workout: { hasPlan: boolean; isRest: boolean; dayName: { en: string; hi: string }; bodyParts: BodyPart[]; exerciseCount: number } | null;
  diet: { kcal: number; planName: { en: string; hi: string } } | null;
  announcements: Announcement[];
  opens: string;
  closes: string;
};

export async function getMemberHome(): Promise<MemberHomeData> {
  const ctx = getMemberContext();
  const { member, workoutPlan, dietPlan } = ctx;
  const today = workoutPlan ? resolveToday(workoutPlan, ctx.logs, ctx.today) : null;
  return {
    name: member.name,
    firstName: ctx.firstName,
    status: ctx.status,
    daysLeft: ctx.daysLeft,
    endDate: member.endDate,
    planName: ctx.plan?.name ?? "",
    canCheckIn: ctx.status === "active" || ctx.status === "expiring",
    checkedInToday: member.visits.includes(ctx.todayDay),
    streak: currentStreak(member.visits, ctx.todayDay),
    visitsThisMonth: member.visits.filter((d) => d <= ctx.todayDay).length,
    workout: workoutPlan && today ? { hasPlan: true, isRest: today.isRest, dayName: today.day.name, bodyParts: today.day.bodyParts, exerciseCount: today.day.exercises.length } : null,
    diet: dietPlan ? { kcal: dietTotal(dietPlan), planName: dietPlan.name } : null,
    announcements: announcements.slice(0, 2),
    opens: ctx.gym.opens,
    closes: ctx.gym.closes,
  };
}
