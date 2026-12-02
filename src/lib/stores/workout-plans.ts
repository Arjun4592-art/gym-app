import { workoutPlans as seed } from "@/data/sample-workouts";
import { slug } from "@/data/sample-exercises";
import { createLocalStore } from "@/lib/local-store";
import type { L, PlanDay, PlanExercise, Weekday, WorkoutPlan } from "@/types/content";

const store = createLocalStore<WorkoutPlan[]>("gym-sample.workout-plans.v1", seed);

export const useWorkoutPlans = store.use;

export type NewPlan = Pick<WorkoutPlan, "mode" | "level" | "goal"> & { name: L; description: L };

const withDayCount = (plan: WorkoutPlan): WorkoutPlan => ({ ...plan, daysPerWeek: plan.days.filter((d) => !d.rest).length });
const change = (id: string, edit: (plan: WorkoutPlan) => WorkoutPlan) =>
  store.set(store.getSnapshot().map((p) => (p.id === id ? withDayCount(edit(p)) : p)));

export const planActions = {
  /** Creates a plan with one empty training day and returns its id. */
  create(input: NewPlan): string {
    const id = `${slug(input.name.en)}-${Date.now().toString(36)}`;
    const firstDay: PlanDay = { name: { en: "Day 1", hi: "Din 1" }, bodyParts: [], exercises: [], weekday: input.mode === "weekday" ? 1 : undefined };
    store.set([...store.getSnapshot(), withDayCount({ id, ...input, daysPerWeek: 0, heavy: false, days: [firstDay] })]);
    return id;
  },
  remove(id: string) {
    store.set(store.getSnapshot().filter((p) => p.id !== id));
  },
  addExercise(id: string, dayIndex: number, item: PlanExercise, bodyPart: PlanDay["bodyParts"][number]) {
    change(id, (p) => ({
      ...p,
      days: p.days.map((d, i) => (i === dayIndex ? { ...d, exercises: [...d.exercises, item], bodyParts: d.bodyParts.includes(bodyPart) ? d.bodyParts : [...d.bodyParts, bodyPart] } : d)),
    }));
  },
  removeExercise(id: string, dayIndex: number, exerciseIndex: number) {
    change(id, (p) => ({ ...p, days: p.days.map((d, i) => (i === dayIndex ? { ...d, exercises: d.exercises.filter((_, n) => n !== exerciseIndex) } : d)) }));
  },
  addDay(id: string, day: { name: L; rest: boolean; weekday?: Weekday }) {
    change(id, (p) => ({ ...p, days: [...p.days, { name: day.name, bodyParts: [], exercises: [], rest: day.rest || undefined, weekday: day.weekday }] }));
  },
  removeDay(id: string, dayIndex: number) {
    change(id, (p) => ({ ...p, days: p.days.filter((_, i) => i !== dayIndex) }));
  },
};
