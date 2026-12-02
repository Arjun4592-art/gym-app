import type { BodyPart, L, PlanDay, PlanExercise, Weekday, WorkoutPlan } from "@/types/content";
import { slug } from "./sample-exercises";

// Starter workout templates from 06-content-and-roles.md, Part C.
// Sets 2 to 3 for beginners and 3 to 4 for intermediate, 60 to 90 s rest, 2 to 3 min on heavy compounds.

const e = (name: string, sets: number, reps: string, restSec = 75): PlanExercise => ({ exerciseId: slug(name), sets, reps, restSec });
const day = (en: string, hi: string, bodyParts: BodyPart[], exercises: PlanExercise[], weekday?: Weekday): PlanDay => ({ name: { en, hi }, bodyParts, exercises, weekday });
const restDay = (weekday?: Weekday): PlanDay => ({ name: { en: "Rest day", hi: "Rest day" }, bodyParts: [], exercises: [], rest: true, weekday });
const t = (en: string, hi: string): L => ({ en, hi });

const fullBodyA = [e("Goblet squat", 3, "10-12"), e("Machine chest press", 3, "10-12"), e("Lat pulldown", 3, "10-12"), e("Seated dumbbell shoulder press", 3, "10-12"), e("Leg curl", 3, "10-12"), e("Plank", 3, "30-45 sec", 60)];
const push = [e("Barbell bench press", 4, "8-10", 150), e("Incline dumbbell press", 3, "8-12"), e("Seated dumbbell shoulder press", 3, "8-12"), e("Lateral raise", 3, "12-15", 60), e("Triceps pushdown", 3, "10-12", 60), e("Overhead dumbbell extension", 3, "10-12", 60)];
const pull = [e("Lat pulldown", 4, "8-12"), e("Barbell bent-over row", 4, "8-10", 120), e("Seated cable row", 3, "10-12"), e("Face pull", 3, "12-15", 60), e("Barbell curl", 3, "8-12", 60), e("Hammer curl", 3, "10-12", 60)];
const legs = [e("Barbell back squat", 4, "8-10", 150), e("Leg press", 3, "10-12", 90), e("Romanian deadlift", 3, "8-10", 120), e("Leg extension", 3, "12-15", 60), e("Leg curl", 3, "12-15", 60), e("Standing calf raise", 4, "12-15", 60)];

export const workoutPlans: WorkoutPlan[] = [
  {
    id: "beginner-full-body",
    name: t("Beginner full body", "Beginner full body"),
    description: t("Three days a week, the same six exercises each time. A good first plan.", "Hafte mein teen din, har baar wahi chhe exercise. Pehle plan ke liye achha hai."),
    mode: "rotation", level: "beginner", goal: "general", daysPerWeek: 3, heavy: false,
    days: [day("Full body, day 1", "Full body, din 1", ["fullBody"], fullBodyA), day("Full body, day 2", "Full body, din 2", ["fullBody"], fullBodyA), day("Full body, day 3", "Full body, din 3", ["fullBody"], fullBodyA)],
  },
  {
    id: "push-pull-legs",
    name: t("Push Pull Legs", "Push Pull Legs"),
    description: t("Six days a week with one rest day. Each muscle group is trained twice.", "Hafte mein chhe din aur ek rest day. Har muscle group hafte mein do baar."),
    mode: "rotation", level: "intermediate", goal: "buildMuscle", daysPerWeek: 6, heavy: true,
    days: [
      day("Push day", "Push day", ["chest", "shoulders", "triceps"], push),
      day("Pull day", "Pull day", ["back", "biceps"], pull),
      day("Leg day", "Leg day", ["legs"], legs),
      restDay(),
    ],
  },
  {
    id: "upper-lower",
    name: t("Upper Lower split", "Upper Lower split"),
    description: t("Four days a week: two upper body days and two lower body days.", "Hafte mein chaar din: do upper body aur do lower body."),
    mode: "rotation", level: "intermediate", goal: "general", daysPerWeek: 4, heavy: false,
    days: [
      day("Upper day A", "Upper day A", ["chest", "back", "shoulders", "biceps", "triceps"], [e("Barbell bench press", 4, "8-10", 150), e("Barbell bent-over row", 4, "8-10", 120), e("Seated dumbbell shoulder press", 3, "8-12"), e("Lat pulldown", 3, "10-12"), e("Dumbbell curl", 3, "10-12", 60), e("Triceps pushdown", 3, "10-12", 60)]),
      day("Lower day A", "Lower day A", ["legs", "core"], [e("Barbell back squat", 4, "8-10", 150), e("Romanian deadlift", 3, "8-10", 120), e("Leg press", 3, "10-12", 90), e("Standing calf raise", 4, "12-15", 60), e("Crunch", 3, "15", 45)]),
      day("Upper day B", "Upper day B", ["chest", "back", "shoulders", "biceps", "triceps"], [e("Incline dumbbell press", 4, "8-12"), e("Assisted pull-up", 3, "6-10", 90), e("Lateral raise", 3, "12-15", 60), e("Seated cable row", 3, "10-12"), e("Hammer curl", 3, "10-12", 60), e("Skull crusher", 3, "10-12", 75)]),
      day("Lower day B", "Lower day B", ["legs", "core"], [e("Leg press", 4, "10-12", 90), e("Hip thrust", 3, "8-12", 90), e("Walking lunge", 3, "12 each leg", 75), e("Leg curl", 3, "12-15", 60), e("Plank", 3, "30-45 sec", 60)]),
      restDay(),
    ],
  },
  {
    id: "five-day-split",
    name: t("Five-day body part split", "Paanch din ka body part split"),
    description: t("One focus per day from Monday to Friday. Weekend is rest.", "Somvar se shukravar har din ek focus. Weekend rest."),
    mode: "weekday", level: "intermediate", goal: "buildMuscle", daysPerWeek: 5, heavy: false,
    days: [
      day("Chest and triceps", "Chest aur triceps", ["chest", "triceps"], [e("Barbell bench press", 4, "8-10", 150), e("Incline dumbbell press", 3, "10-12"), e("Chest fly with dumbbells", 3, "12-15", 60), e("Triceps pushdown", 3, "10-12", 60), e("Overhead dumbbell extension", 3, "10-12", 60)], 1),
      day("Back and biceps", "Back aur biceps", ["back", "biceps"], [e("Lat pulldown", 4, "8-12"), e("Barbell bent-over row", 3, "8-10", 120), e("Seated cable row", 3, "10-12"), e("Barbell curl", 3, "8-12", 60), e("Hammer curl", 3, "10-12", 60)], 2),
      day("Shoulders and core", "Shoulders aur core", ["shoulders", "core"], [e("Seated dumbbell shoulder press", 4, "8-12"), e("Lateral raise", 3, "12-15", 60), e("Rear delt fly", 3, "12-15", 60), e("Plank", 3, "30-45 sec", 60), e("Crunch", 3, "15", 45)], 3),
      day("Legs", "Legs", ["legs"], legs, 4),
      day("Arms and cardio", "Arms aur cardio", ["biceps", "triceps", "cardio"], [e("Dumbbell curl", 3, "10-12", 60), e("Triceps kickback", 3, "12", 60), e("Cable curl", 3, "12", 60), e("Bench dips", 3, "10-12", 60), e("Treadmill walk or run", 1, "20 min", 0)], 5),
      restDay(6),
      restDay(7),
    ],
  },
  {
    id: "weight-loss-5-day",
    name: t("Weight loss, 5 days", "Weight loss, 5 din"),
    description: t("Three short-rest strength days and two cardio days. Core work ends each strength day.", "Teen strength din kam rest ke saath aur do cardio din. Har strength din ke ant mein core."),
    mode: "rotation", level: "beginner", goal: "loseWeight", daysPerWeek: 5, heavy: false,
    days: [
      day("Strength, full body", "Strength, full body", ["fullBody", "core"], [...fullBodyA.slice(0, 5).map((x) => ({ ...x, restSec: 50 })), e("Crunch", 3, "15", 45)]),
      day("Cardio", "Cardio", ["cardio"], [e("Treadmill walk or run", 1, "30-40 min", 0)]),
      day("Strength, full body", "Strength, full body", ["fullBody", "core"], [e("Leg press", 3, "12-15", 50), e("Flat dumbbell press", 3, "12-15", 50), e("Seated cable row", 3, "12-15", 50), e("Lateral raise", 3, "12-15", 50), e("Bicycle crunch", 3, "20", 45)]),
      day("Cardio", "Cardio", ["cardio"], [e("Stationary cycle", 1, "30-40 min", 0)]),
      day("Strength, full body", "Strength, full body", ["fullBody", "core"], [e("Goblet squat", 3, "12-15", 50), e("Push-up", 3, "10-15", 50), e("Lat pulldown", 3, "12-15", 50), e("Walking lunge", 3, "12 each leg", 50), e("Plank", 3, "30-45 sec", 45)]),
      restDay(),
      restDay(),
    ],
  },
  {
    id: "muscle-build-heavy",
    name: t("Muscle build, heavy PPL", "Muscle build, heavy PPL"),
    description: t("Push, pull, legs with heavier weights, 8 to 10 reps on main lifts and limited cardio.", "Push, pull, legs, bhaari weight, main lifts par 8 se 10 reps aur kam cardio."),
    mode: "rotation", level: "intermediate", goal: "buildMuscle", daysPerWeek: 6, heavy: true,
    days: [
      day("Push day", "Push day", ["chest", "shoulders", "triceps"], push.map((x, i) => (i < 2 ? { ...x, reps: "8-10", restSec: 150 } : x))),
      day("Pull day", "Pull day", ["back", "biceps"], pull.map((x, i) => (i < 2 ? { ...x, reps: "8-10", restSec: 150 } : x))),
      day("Leg day", "Leg day", ["legs"], legs),
      restDay(),
    ],
  },
  {
    id: "home-minimal",
    name: t("Home or minimal equipment", "Ghar ya kam equipment"),
    description: t("For days the gym is closed. Bodyweight moves and a short skipping session.", "Jis din gym band ho. Bodyweight exercise aur thodi skipping."),
    mode: "rotation", level: "beginner", goal: "home", daysPerWeek: 3, heavy: false,
    days: [day("Home workout", "Ghar ka workout", ["fullBody", "core", "cardio"], [e("Push-up", 3, "8-12", 60), e("Bodyweight squat", 3, "15", 60), e("Walking lunge", 3, "10 each leg", 60), e("Plank", 3, "30 sec", 45), e("Glute bridge", 3, "15", 45), e("Mountain climber", 3, "30 sec", 45), e("Skipping rope", 1, "5 min", 0)])],
  },
];

export const getWorkoutPlan = (id: string) => workoutPlans.find((p) => p.id === id);
