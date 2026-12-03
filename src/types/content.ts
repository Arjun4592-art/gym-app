// Content types for exercises, workout plans, diet plans and gym communication.
// Mirrors 03-database-structure.md (exercises, workout_plans, diet_plans, announcements, activity_log).

/** Text stored in two languages. Hinglish falls back to English when missing. */
export type L = { en: string; hi: string };

export type BodyPart = "chest" | "back" | "shoulders" | "biceps" | "triceps" | "legs" | "core" | "cardio" | "fullBody";
export type Equipment = "barbell" | "dumbbell" | "cable" | "machine" | "bodyweight" | "other";
export type Level = "beginner" | "intermediate" | "advanced";

/** The six-part entry format from 06-content-and-roles.md, section B.9. */
export type ExerciseGuide = {
  setup: L;
  movement: { en: string[]; hi: string[] };
  breathing: L;
  mistakes: { en: string[]; hi: string[] };
  tip: L;
  beginner: L;
};

export type Exercise = {
  id: string;
  name: string;
  bodyPart: BodyPart;
  equipment: Equipment;
  level: Level;
  /** Members only see "reviewed" exercises. */
  status: "reviewed" | "draft";
  guide?: ExerciseGuide;
};

export type PlanExercise = { exerciseId: string; sets: number; reps: string; restSec: number };

export type Weekday = 1 | 2 | 3 | 4 | 5 | 6 | 7;

export type PlanDay = {
  name: L;
  bodyParts: BodyPart[];
  /** 1 (Monday) to 7 (Sunday). Used by weekday plans only. */
  weekday?: Weekday;
  rest?: boolean;
  exercises: PlanExercise[];
};

export type WorkoutPlan = {
  id: string;
  name: L;
  description: L;
  mode: "rotation" | "weekday";
  level: Level;
  goal: "general" | "loseWeight" | "buildMuscle" | "home";
  daysPerWeek: number;
  /** Heavy maximum-effort work is left to a trainer for under-18 members. */
  heavy: boolean;
  days: PlanDay[];
};

/** Foods listed one per line, in two languages. */
export type FoodList = { en: string[]; hi: string[] };

/** Grams of each macronutrient. Starter values are estimates until a dietitian signs them off. */
export type Macros = { protein: number; carbs: number; fat: number };

export type Meal = {
  id: string;
  slot: "early" | "breakfast" | "midMorning" | "lunch" | "preWorkout" | "evening" | "postWorkout" | "dinner" | "bedtime";
  foods: FoodList;
  kcal: number;
} & Macros;

export type DietPlan = {
  id: string;
  name: L;
  goal: "loseWeight" | "gainWeight" | "buildMuscle" | "stayFit";
  kcalRange: string;
  waterLitres: string;
  meals: Meal[];
  note?: L;
};

export type Announcement = { id: string; title: L; body: L; date: string; pinned: boolean };

export type ActivityEntry = { id: string; actor: string; role: "owner" | "manager" | "trainer" | "frontDesk"; action: string; target: string; at: string };

export type DataRequest = {
  id: string;
  memberId: string;
  memberName: string;
  kind: "access" | "correction" | "deletion";
  note: string;
  date: string;
  status: "open" | "done";
};

export type GymSettings = {
  name: string;
  address: string;
  phone: string;
  email: string;
  opens: string;
  closes: string;
  timeZone: string;
  defaultLanguage: "en" | "hi-Latn";
  calorieFloor: number;
  /** Where the gym is. Check-ins from the app are compared with this point. Empty until the owner sets it. */
  latitude: number | null;
  longitude: number | null;
  /** How far from the gym point still counts as being at the gym, in metres. */
  radiusM: number;
  /** When on, a check-in from outside the gym area is refused. When off, it is saved and flagged for the owner. */
  requireLocation: boolean;
  /** When on, a check-in needs a selfie. When off, it is saved and flagged for the owner. */
  requireSelfie: boolean;
};

/** A machine or station in the gym floor. `count` is how many of it the gym has. */
export type Machine = { id: string; name: string; count: number; bodyParts: BodyPart[] };

/** A check-in made from the member's phone, with the proof the owner can review. */
export type AppCheckIn = {
  id: string;
  memberId: string;
  name: string;
  /** ISO date and time of the check-in. */
  at: string;
  /** Metres from the gym point, or null when no location was shared. */
  distanceM: number | null;
  insideArea: boolean | null;
  /** Small JPEG as a data address, or null when no photo was taken. */
  selfie: string | null;
};

export type WorkoutLogStatus = "completed" | "partial" | "skipped";
export type WorkoutLog = { id: string; date: string; dayName: L; bodyParts: BodyPart[]; status: WorkoutLogStatus; sets: number; exercises: { exerciseId: string; sets: { kg: number; reps: number }[] }[] };

export type ProgressEntry = { date: string; weightKg: number; waistCm?: number; chestCm?: number; armCm?: number; hipsCm?: number };
