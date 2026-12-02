import { getMemberContext } from "@/data/sample-member";
import type { Goal, MemberStatus, Payment } from "@/types/gym";

export type MemberAccountData = {
  name: string;
  phone: string;
  age: number;
  goal: Goal;
  trainer: string | null;
  gymName: string;
  gymPhone: string;
  planName: string;
  startDate: string;
  endDate: string;
  status: MemberStatus;
  daysLeft: number;
  feesDue: number;
  payments: Payment[];
};

export async function getMemberAccount(): Promise<MemberAccountData> {
  const { member, plan, status, daysLeft, gym } = getMemberContext();
  return {
    name: member.name,
    phone: member.phone,
    age: member.age,
    goal: member.goal,
    trainer: member.trainer ?? null,
    gymName: gym.name,
    gymPhone: gym.phone,
    planName: plan?.name ?? "",
    startDate: member.startDate,
    endDate: member.endDate,
    status,
    daysLeft,
    feesDue: member.feesDue,
    payments: [...member.payments].sort((a, b) => b.date.localeCompare(a.date)),
  };
}
