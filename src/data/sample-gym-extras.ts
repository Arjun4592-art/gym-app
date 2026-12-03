import { addDays } from "@/lib/dates";
import type { ActivityEntry, Announcement, DataRequest, GymSettings, ProgressEntry, WorkoutLog } from "@/types/content";
import { SAMPLE_TODAY } from "./sample-db";

export const gymSettings: GymSettings = {
  name: "Iron Temple Gym",
  address: "Shop 12, Sector 18 Market, Noida, Uttar Pradesh",
  phone: "+91 90000 10000",
  email: "hello@irontemple.example",
  opens: "05:30",
  closes: "22:00",
  timeZone: "Asia/Kolkata",
  defaultLanguage: "en",
  calorieFloor: 1200,
  latitude: 28.5708,
  longitude: 77.3261,
  radiusM: 150,
  requireLocation: true,
  requireSelfie: true,
};

export const announcements: Announcement[] = [
  { id: "an-1", pinned: true, date: addDays(SAMPLE_TODAY, -1), title: { en: "Diwali week timings", hi: "Diwali hafte ke timings" }, body: { en: "The gym opens at 7 am and closes at 8 pm from Monday to Thursday.", hi: "Somvar se guruvar gym subah 7 baje khulega aur raat 8 baje band hoga." } },
  { id: "an-2", pinned: false, date: addDays(SAMPLE_TODAY, -4), title: { en: "New cable machine is here", hi: "Naya cable machine aa gaya hai" }, body: { en: "Ask any trainer for a short walkthrough before you use it.", hi: "Use karne se pehle kisi bhi trainer se chhota sa demo le lein." } },
  { id: "an-3", pinned: false, date: addDays(SAMPLE_TODAY, -9), title: { en: "Monthly body check camp", hi: "Mahine ka body check camp" }, body: { en: "Free weight and BMI check on the first Saturday of every month.", hi: "Har mahine ke pehle shanivar ko free weight aur BMI check." } },
];

export const activityLog: ActivityEntry[] = [
  { id: "al-1", actor: "Neha Kapoor", role: "manager", action: "Recorded payment", target: "Aarav Sharma, Rs 4,000", at: `${SAMPLE_TODAY} 09:12` },
  { id: "al-2", actor: "Kavita Joshi", role: "frontDesk", action: "Added member", target: "Tanvi Menon", at: `${SAMPLE_TODAY} 08:40` },
  { id: "al-3", actor: "Sanjay Yadav", role: "trainer", action: "Assigned workout plan", target: "Push Pull Legs to Yash Gupta", at: `${addDays(SAMPLE_TODAY, -1)} 18:05` },
  { id: "al-4", actor: "Neha Kapoor", role: "manager", action: "Voided payment", target: "R-0999, wrong amount entered", at: `${addDays(SAMPLE_TODAY, -1)} 11:30` },
  { id: "al-5", actor: "Rohit Mehra", role: "owner", action: "Changed permissions", target: "Pooja Rawat, can view progress photos", at: `${addDays(SAMPLE_TODAY, -2)} 20:15` },
  { id: "al-6", actor: "Kavita Joshi", role: "frontDesk", action: "Reset member password", target: "Rohan Das", at: `${addDays(SAMPLE_TODAY, -2)} 10:02` },
  { id: "al-7", actor: "Rohit Mehra", role: "owner", action: "Deactivated staff", target: "Imran Ali", at: `${addDays(SAMPLE_TODAY, -4)} 19:48` },
  { id: "al-8", actor: "Dev Malik", role: "trainer", action: "Assigned diet plan", target: "Lean Gain 2,800 kcal to Kabir Patel", at: `${addDays(SAMPLE_TODAY, -5)} 17:22` },
  { id: "al-9", actor: "Rohit Mehra", role: "owner", action: "Created announcement", target: "Diwali week timings", at: `${addDays(SAMPLE_TODAY, -6)} 12:10` },
  { id: "al-10", actor: "Neha Kapoor", role: "manager", action: "Paused membership", target: "Meera Nair", at: `${addDays(SAMPLE_TODAY, -7)} 15:36` },
];

export const dataRequests: DataRequest[] = [
  { id: "dr-1", memberId: "m-3", memberName: "Aditya Gupta", kind: "access", note: "Wants a copy of all stored data.", date: addDays(SAMPLE_TODAY, -2), status: "open" },
  { id: "dr-2", memberId: "m-8", memberName: "Yash Verma", kind: "correction", note: "Phone number changed to +91 90000 55512.", date: addDays(SAMPLE_TODAY, -3), status: "open" },
  { id: "dr-3", memberId: "m-14", memberName: "Meera Nair", kind: "deletion", note: "Leaving the city. Asks to delete the account.", date: addDays(SAMPLE_TODAY, -6), status: "open" },
  { id: "dr-4", memberId: "m-21", memberName: "Fatima Khan", kind: "access", note: "Sent a copy of the data by email.", date: addDays(SAMPLE_TODAY, -20), status: "done" },
];

/** The signed-in member in the sample. Replace with the real session once auth is connected. */
export const sampleMemberId = "m-1";

export const sampleMemberPlanIds = { workout: "push-pull-legs", diet: "maintenance" } as const;

const log = (id: string, daysAgo: number, dayName: string, hi: string, bodyParts: WorkoutLog["bodyParts"], status: WorkoutLog["status"], sets: number, exerciseId = "barbell-bench-press", kg = 40): WorkoutLog => ({
  id,
  date: addDays(SAMPLE_TODAY, -daysAgo),
  dayName: { en: dayName, hi },
  bodyParts,
  status,
  sets,
  exercises: status === "skipped" ? [] : [{ exerciseId, sets: Array.from({ length: Math.min(sets, 4) }, (_, i) => ({ kg: kg + (i === 3 ? 0 : i * 2.5), reps: 10 - Math.min(i, 3) })) }],
});

/** Newest first. Three completed days then a partial day: the plan has moved through push, pull, legs, push. */
export const sampleWorkoutLogs: WorkoutLog[] = [
  log("wl-1", 2, "Push day", "Push day", ["chest", "shoulders", "triceps"], "completed", 17),
  log("wl-2", 4, "Leg day", "Leg day", ["legs"], "partial", 8, "leg-press", 100),
  log("wl-3", 5, "Pull day", "Pull day", ["back", "biceps"], "completed", 17, "lat-pulldown", 45),
  log("wl-4", 7, "Push day", "Push day", ["chest", "shoulders", "triceps"], "completed", 16),
  log("wl-5", 9, "Leg day", "Leg day", ["legs"], "skipped", 0),
  log("wl-6", 10, "Pull day", "Pull day", ["back", "biceps"], "completed", 16, "lat-pulldown", 42.5),
  log("wl-7", 12, "Push day", "Push day", ["chest", "shoulders", "triceps"], "completed", 17, "barbell-bench-press", 37.5),
];

const week = (n: number) => addDays(SAMPLE_TODAY, -7 * n);
export const sampleProgress: ProgressEntry[] = [
  { date: week(9), weightKg: 80.6, waistCm: 90, chestCm: 98, armCm: 33.5, hipsCm: 99 },
  { date: week(7), weightKg: 79.9, waistCm: 89, chestCm: 98.5, armCm: 33.8 },
  { date: week(5), weightKg: 79, waistCm: 88, chestCm: 99, armCm: 34, hipsCm: 98.5 },
  { date: week(3), weightKg: 78.1, waistCm: 87, chestCm: 99.5, armCm: 34.4 },
  { date: week(1), weightKg: 77, waistCm: 86, chestCm: 100, armCm: 34.6, hipsCm: 98 },
  { date: SAMPLE_TODAY, weightKg: 76, waistCm: 85.5, chestCm: 100, armCm: 34.8 },
];
