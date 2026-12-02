import { statusOf, getSampleMember, plans, SAMPLE_TODAY } from "./sample-db";
import { gymSettings, sampleMemberId, sampleMemberPlanIds, sampleProgress, sampleWorkoutLogs } from "./sample-gym-extras";
import { getDietPlan } from "./sample-diets";
import { getWorkoutPlan } from "./sample-workouts";

/** Everything the member app needs about the signed-in member. Replace with a Supabase session query later. */
export function getMemberContext() {
  const member = getSampleMember(sampleMemberId);
  if (!member) throw new Error("Sample member missing");
  const { status, daysLeft } = statusOf(member);
  return {
    member,
    firstName: member.name.split(" ")[0],
    status,
    daysLeft,
    plan: plans.find((p) => p.id === member.planId),
    workoutPlan: getWorkoutPlan(sampleMemberPlanIds.workout),
    dietPlan: getDietPlan(sampleMemberPlanIds.diet),
    logs: sampleWorkoutLogs,
    progress: sampleProgress,
    gym: gymSettings,
    today: SAMPLE_TODAY,
    todayDay: Number(SAMPLE_TODAY.slice(8)),
    /** Exercises the owner marked "avoid" for this member. Applied before showing the day. */
    avoidIds: [] as string[],
  };
}
export type MemberContext = ReturnType<typeof getMemberContext>;
