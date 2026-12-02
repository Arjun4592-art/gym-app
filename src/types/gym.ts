// Domain types shared by the sample data layer and the feature queries.
// Mirrors the tables in gym-app-docs/03-database-structure.md at the level the owner screens need.

export type Goal = "loseWeight" | "gainWeight" | "buildMuscle" | "stayFit";
export type MemberStatus = "active" | "expiring" | "expired" | "paused";
export type PaymentMode = "cash" | "upi" | "card";

export type MembershipPlan = {
  id: string;
  name: string;
  months: number;
  price: number;
};

export type Payment = {
  id: string;
  receipt: string;
  amount: number;
  mode: PaymentMode;
  /** YYYY-MM-DD */
  date: string;
  /** Present only when the payment was voided. Payments are never edited or deleted. */
  voidReason?: string;
};

export type Guardian = { name: string; phone: string; consentDate: string };

export type Member = {
  id: string;
  name: string;
  phone: string;
  age: number;
  heightCm: number;
  weightKg: number;
  goal: Goal;
  planId: string;
  joinedDate: string;
  startDate: string;
  endDate: string;
  paused: boolean;
  feesDue: number;
  trainer?: string;
  workoutPlan?: string;
  dietPlan?: string;
  healthNote?: string;
  guardian?: Guardian;
  /** Days of the sample month this member checked in. */
  visits: number[];
  payments: Payment[];
};

export type StaffRole = "owner" | "manager" | "trainer" | "frontDesk";
export type PermissionScope = "all" | "assigned";

export type StaffMember = {
  id: string;
  name: string;
  phone: string;
  email: string;
  role: StaffRole;
  active: boolean;
  /** YYYY-MM-DD of the last sign-in */
  lastActive: string;
  scope: PermissionScope;
  /** Toggles that differ from the role defaults, keyed like "members.viewHealth". */
  overrides: Record<string, boolean>;
};
