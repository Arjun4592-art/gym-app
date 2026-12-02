import type { Goal, Guardian, MemberStatus, PaymentMode } from "@/types/gym";

/** What the list screen needs, and nothing more. */
export type MemberRow = {
  id: string;
  name: string;
  phone: string;
  planName: string;
  endDate: string;
  daysLeft: number;
  status: MemberStatus;
  feesDue: number;
};

export type MemberPayment = {
  id: string;
  receipt: string;
  amount: number;
  mode: PaymentMode;
  date: string;
  voidReason?: string;
};

export type MemberProfile = {
  id: string;
  name: string;
  phone: string;
  age: number;
  heightCm: number;
  weightKg: number;
  goal: Goal;
  planName: string;
  planPrice: number;
  joinedDate: string;
  startDate: string;
  endDate: string;
  status: MemberStatus;
  daysLeft: number;
  feesDue: number;
  trainer?: string;
  workoutPlan?: string;
  dietPlan?: string;
  /** Sensitive. Shown only by HealthDeclarationCard. */
  healthNote?: string;
  guardian?: Guardian;
  payments: MemberPayment[];
  visits: number[];
};

export type PlanOption = { id: string; name: string; months: number; price: number };

/** What the side panel receives. Health notes and guardian details are left out on purpose. */
export type MemberQuickViewData = Omit<MemberProfile, "healthNote" | "guardian">;
