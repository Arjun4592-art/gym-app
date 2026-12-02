import { addDays, addMonths, daysBetween } from "@/lib/dates";
import type { Goal, Member, MembershipPlan, MemberStatus, Payment, PaymentMode, StaffMember } from "@/types/gym";

/** The sample "today". Fixed so pages can be prerendered and numbers stay stable. */
export const SAMPLE_TODAY = "2026-11-28";
export const SAMPLE_MONTH = "2026-11";

export const plans: MembershipPlan[] = [
  { id: "plan-monthly", name: "Monthly", months: 1, price: 1500 },
  { id: "plan-quarterly", name: "Quarterly", months: 3, price: 4000 },
  { id: "plan-half", name: "Half-yearly", months: 6, price: 7200 },
  { id: "plan-yearly", name: "Yearly", months: 12, price: 12000 },
];

const firstNames = ["Aarav", "Vivaan", "Aditya", "Arjun", "Ishaan", "Kabir", "Rohan", "Yash", "Dev", "Priya", "Ananya", "Diya", "Isha", "Kavya", "Meera", "Neha", "Pooja", "Riya", "Sneha", "Tanvi", "Zoya", "Fatima", "Imran", "Harsh", "Karan", "Vikram", "Siddharth", "Manish", "Gaurav", "Nikhil", "Rahul", "Sanjay", "Amit", "Deepak", "Naveen", "Ritu", "Shreya", "Aditi", "Nisha", "Mohit"];
const lastNames = ["Sharma", "Verma", "Gupta", "Singh", "Patel", "Nair", "Iyer", "Reddy", "Khan", "Joshi", "Mehta", "Desai", "Kulkarni", "Rao", "Das", "Bansal", "Malhotra", "Menon", "Shah", "Kapoor", "Chauhan", "Bose", "Pillai", "Ahuja"];
const goals: Goal[] = ["loseWeight", "gainWeight", "buildMuscle", "stayFit"];
const trainers = ["Sanjay Yadav", "Pooja Rawat", "Dev Malik"];
const workoutPlans = ["Push Pull Legs", "Upper Lower Split", "Full Body 3 Day", "Fat Loss Circuit"];
const dietPlans = ["Lean Cut 1,800 kcal", "Lean Gain 2,800 kcal", "Muscle Build 2,400 kcal", "Maintenance 2,200 kcal"];
const healthNotes = ["Old knee injury. Avoid deep squats.", "Lower back pain on heavy deadlifts.", "Mild shoulder strain, left side.", "Recovering from a wrist sprain."];
const modes: PaymentMode[] = ["cash", "upi", "card"];

/** Small seeded generator, so the sample data is identical on every render. */
function seeded(seed: number) {
  let state = seed >>> 0;
  return () => (state = (Math.imul(state, 1664525) + 1013904223) >>> 0) / 2 ** 32;
}

const pick = <T,>(r: () => number, list: T[]) => list[Math.floor(r() * list.length)];

function pickPlan(r: () => number) {
  const roll = r();
  return roll < 0.3 ? plans[0] : roll < 0.65 ? plans[1] : roll < 0.85 ? plans[2] : plans[3];
}

export function statusOf(member: Pick<Member, "paused" | "endDate">): { status: MemberStatus; daysLeft: number } {
  const daysLeft = daysBetween(SAMPLE_TODAY, member.endDate);
  if (member.paused) return { status: "paused", daysLeft };
  if (daysLeft < 0) return { status: "expired", daysLeft };
  return { status: daysLeft <= 7 ? "expiring" : "active", daysLeft };
}

let receiptNo = 1000;
function payment(r: () => number, amount: number, date: string): Payment {
  receiptNo += 1;
  return { id: `pay-${receiptNo}`, receipt: `R-${receiptNo}`, amount, mode: pick(r, modes), date };
}

function buildMember(index: number): Member {
  const r = seeded(index * 7919 + 13);
  const plan = pickPlan(r);
  const ageDays = Math.floor(r() * plan.months * 31 * 1.12);
  const startDate = addDays(SAMPLE_TODAY, -ageDays);
  const endDate = addMonths(startDate, plan.months);
  const paused = r() < 0.04;
  const feesDue = r() < 0.12 ? Math.round((plan.price * (0.3 + r() * 0.3)) / 100) * 100 : 0;
  const joinedDate = r() < 0.5 ? startDate : addDays(startDate, -Math.floor(40 + r() * 360));
  const visits: number[] = [];
  for (let day = 1; day <= 28; day++) {
    const date = `2026-11-${String(day).padStart(2, "0")}`;
    const inPeriod = date >= startDate && date <= endDate;
    // Nov 1 2026 is a Sunday. Weekends are quieter, Monday and Wednesday are busiest.
    const weekdayWeight = [0.55, 1.2, 0.95, 1.1, 0.9, 0.85, 0.7][(day - 1) % 7];
    if (inPeriod && !(paused && day > 18) && r() < 0.52 * weekdayWeight) visits.push(day);
  }
  const payments = [payment(r, plan.price - feesDue, startDate)];
  if (joinedDate !== startDate) payments.push(payment(r, plan.price, addMonths(startDate, -plan.months)));
  const assigned = r() < 0.65;
  return {
    id: `m-${index + 1}`,
    name: `${pick(r, firstNames)} ${pick(r, lastNames)}`,
    phone: `+91 90000 ${10001 + index}`,
    age: 18 + Math.floor(r() * 33),
    heightCm: 152 + Math.floor(r() * 36),
    weightKg: 52 + Math.floor(r() * 42),
    goal: pick(r, goals),
    planId: plan.id,
    joinedDate,
    startDate,
    endDate,
    paused,
    feesDue,
    trainer: r() < 0.55 ? pick(r, trainers) : undefined,
    workoutPlan: assigned ? pick(r, workoutPlans) : undefined,
    dietPlan: assigned ? pick(r, dietPlans) : undefined,
    healthNote: r() < 0.14 ? pick(r, healthNotes) : undefined,
    visits,
    payments,
  };
}

function withStory(members: Member[]): Member[] {
  // A few hand-shaped records so every state of the UI appears in the sample.
  const [first, , , , , , , , , tenth] = members;
  first.name = "Aarav Sharma";
  first.planId = "plan-quarterly";
  first.paused = false;
  first.startDate = addDays(SAMPLE_TODAY, -50);
  first.endDate = addMonths(first.startDate, 3);
  first.joinedDate = addDays(first.startDate, -120);
  first.visits = [2, 3, 5, 6, 9, 10, 12, 13, 16, 17, 19, 20, 23, 24, 26, 27, 28];
  first.payments = [
    { ...first.payments[0], amount: 4000, mode: "upi", date: first.startDate },
    { id: "pay-void", receipt: "R-0999", amount: 400, mode: "cash", date: addDays(first.startDate, -1), voidReason: "Wrong amount entered. Correct payment added." },
  ];
  first.feesDue = 0;
  tenth.name = "Rohan Das";
  tenth.age = 17;
  tenth.paused = false;
  tenth.guardian = { name: "Sunil Das", phone: "+91 90000 20017", consentDate: tenth.joinedDate };
  tenth.healthNote = undefined;
  return members;
}

export const members: Member[] = withStory(Array.from({ length: 132 }, (_, i) => buildMember(i)));

export function getSampleMember(id: string) {
  return members.find((m) => m.id === id);
}

/** Stable pseudo time for a sample check-in, between 05:30 and 10:45. */
export function sampleCheckInTime(id: string) {
  let hash = 0;
  for (const c of id) hash = (hash * 31 + c.charCodeAt(0)) >>> 0;
  const minutes = 330 + (hash % 316);
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
}

export const staff: StaffMember[] = [
  { id: "s-1", name: "Rohit Mehra", phone: "+91 90000 30001", email: "rohit@irontemple.example", role: "owner", active: true, lastActive: SAMPLE_TODAY, scope: "all", overrides: {} },
  { id: "s-2", name: "Neha Kapoor", phone: "+91 90000 30002", email: "neha@irontemple.example", role: "manager", active: true, lastActive: SAMPLE_TODAY, scope: "all", overrides: {} },
  { id: "s-3", name: "Sanjay Yadav", phone: "+91 90000 30003", email: "sanjay@irontemple.example", role: "trainer", active: true, lastActive: SAMPLE_TODAY, scope: "assigned", overrides: {} },
  { id: "s-4", name: "Pooja Rawat", phone: "+91 90000 30004", email: "pooja@irontemple.example", role: "trainer", active: true, lastActive: "2026-11-27", scope: "assigned", overrides: { "progress.viewPhotos": true } },
  { id: "s-5", name: "Dev Malik", phone: "+91 90000 30005", email: "dev@irontemple.example", role: "trainer", active: true, lastActive: "2026-11-26", scope: "assigned", overrides: {} },
  { id: "s-6", name: "Kavita Joshi", phone: "+91 90000 30006", email: "kavita@irontemple.example", role: "frontDesk", active: true, lastActive: SAMPLE_TODAY, scope: "all", overrides: {} },
  { id: "s-7", name: "Imran Ali", phone: "+91 90000 30007", email: "imran@irontemple.example", role: "trainer", active: false, lastActive: "2026-09-14", scope: "assigned", overrides: {} },
];

export function getSampleStaff(id: string) {
  return staff.find((s) => s.id === id);
}

const monthShort = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** The last N calendar months up to the sample month, oldest first. */
export function lastMonths(count: number) {
  const [year, month] = SAMPLE_MONTH.split("-").map(Number);
  return Array.from({ length: count }, (_, i) => {
    const total = year * 12 + (month - 1) - (count - 1 - i);
    const y = Math.floor(total / 12);
    const m = total % 12;
    return { key: `${y}-${String(m + 1).padStart(2, "0")}`, label: monthShort[m] };
  });
}

/** Typical check-ins per hour from 5 am to 9 pm: a morning rush and a bigger evening one. */
export function typicalDayByHour(dailyTotal: number) {
  const hours = Array.from({ length: 17 }, (_, i) => i + 5);
  const weight = (h: number) => 1.1 * Math.exp(-((h - 7) ** 2) / 4) + 1.6 * Math.exp(-((h - 18) ** 2) / 5) + 0.18;
  const noise = seeded(4242);
  const raw = hours.map((h) => weight(h) * (0.92 + noise() * 0.16));
  const sum = raw.reduce((a, b) => a + b, 0);
  return hours.map((h, i) => ({ hour: h, count: Math.max(1, Math.round((raw[i] / sum) * dailyTotal)) }));
}

/** A short deterministic series that ends exactly on `end`, for sparklines in the sample. */
export function sparkSeries(end: number, seed: number, drift: number, length = 8) {
  const r = seeded(seed);
  const values = [end];
  for (let i = 1; i < length; i++) values.unshift(Math.max(0, Math.round(values[0] - drift + (r() - 0.5) * Math.max(1.5, end * 0.035))));
  return values;
}
