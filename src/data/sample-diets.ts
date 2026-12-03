import type { DietPlan, FoodList, L, Macros, Meal } from "@/types/content";

// Starter diet templates from 06-content-and-roles.md, Part D.
// Calories and macros are estimates, adjusted per member. Fat is worked out so that 4P + 4C + 9F is close to the kcal.

const f = (en: string[], hi: string[]): FoodList => ({ en, hi });
const m = (id: string, slot: Meal["slot"], foods: FoodList, kcal: number, protein: number, carbs: number, fat: number): Meal => ({ id, slot, foods, kcal, protein, carbs, fat });
const t = (en: string, hi: string): L => ({ en, hi });

export const dietPlans: DietPlan[] = [
  {
    id: "weight-loss",
    name: t("Weight loss, about 1,600 kcal", "Weight loss, lagbhag 1,600 kcal"),
    goal: "loseWeight", kcalRange: "1,500 to 1,700", waterLitres: "3 to 4",
    meals: [
      m("wl1", "early", f(["Warm water with lemon", "5 soaked almonds"], ["Garam paani mein nimbu", "5 bhige hue badam"]), 45, 2, 3, 3),
      m("wl2", "breakfast", f(["Vegetable poha or oats with milk", "Or: 2 egg whites, 1 whole egg and 1 multigrain roti"], ["Vegetable poha ya doodh ke saath oats", "Ya: 2 egg white, 1 poora ande aur 1 multigrain roti"]), 330, 18, 40, 11),
      m("wl3", "midMorning", f(["One fruit"], ["Ek phal"]), 80, 1, 18, 0),
      m("wl4", "lunch", f(["2 rotis or a small bowl of rice", "Dal, a large serving of sabzi", "Salad and curd", "Non-veg: grilled chicken or fish in place of dal"], ["2 roti ya chhoti katori chawal", "Dal, bahut saari sabzi", "Salad aur dahi", "Non-veg: dal ki jagah grilled chicken ya machhli"]), 520, 32, 65, 15),
      m("wl5", "evening", f(["Roasted chana or a protein shake", "Green tea"], ["Bhuna chana ya protein shake", "Green tea"]), 150, 10, 18, 4),
      m("wl6", "dinner", f(["1 or 2 rotis", "Sabzi and paneer or dal", "Non-veg: chicken or eggs with vegetables"], ["1 ya 2 roti", "Sabzi aur paneer ya dal", "Non-veg: sabzi ke saath chicken ya ande"]), 460, 30, 40, 20),
    ],
    note: t("Not offered for members under 18.", "18 saal se kam ke members ke liye nahi."),
  },
  {
    id: "weight-gain",
    name: t("Weight gain, about 3,000 kcal", "Weight gain, lagbhag 3,000 kcal"),
    goal: "gainWeight", kcalRange: "2,800 to 3,200", waterLitres: "3 to 4",
    meals: [
      m("wg1", "early", f(["A banana", "A handful of nuts"], ["Ek kela", "Ek mutthi meve"]), 250, 6, 32, 11),
      m("wg2", "breakfast", f(["Paratha or sandwich with paneer or eggs", "A glass of milk"], ["Paneer ya ande ka paratha ya sandwich", "Ek glass doodh"]), 650, 28, 75, 26),
      m("wg3", "midMorning", f(["Peanut butter sandwich or a banana shake"], ["Peanut butter sandwich ya banana shake"]), 350, 12, 40, 16),
      m("wg4", "lunch", f(["Rice and 3 rotis", "Dal, sabzi and curd", "Non-veg: chicken curry or fish"], ["Chawal aur 3 roti", "Dal, sabzi aur dahi", "Non-veg: chicken curry ya machhli"]), 800, 38, 100, 28),
      m("wg5", "evening", f(["Sprouts with fruit", "Or a protein shake with milk"], ["Fruit ke saath ankurit anaaj", "Ya doodh mein protein shake"]), 300, 20, 32, 10),
      m("wg6", "dinner", f(["Rice or rotis", "Paneer or chicken", "Dal and sabzi"], ["Chawal ya roti", "Paneer ya chicken", "Dal aur sabzi"]), 600, 35, 65, 22),
      m("wg7", "bedtime", f(["A glass of milk", "A few nuts"], ["Ek glass doodh", "Thode meve"]), 200, 8, 16, 12),
    ],
  },
  {
    id: "muscle-build",
    name: t("Muscle build, about 2,400 kcal", "Muscle build, lagbhag 2,400 kcal"),
    goal: "buildMuscle", kcalRange: "2,200 to 2,600", waterLitres: "3 to 4",
    meals: [
      m("mb1", "breakfast", f(["Eggs or paneer bhurji", "2 rotis", "Fruit"], ["Ande ya paneer bhurji", "2 roti", "Phal"]), 520, 32, 50, 21),
      m("mb2", "midMorning", f(["Curd with nuts"], ["Dahi aur meve"]), 220, 14, 20, 9),
      m("mb3", "lunch", f(["Rice or rotis, dal and sabzi", "A protein source: paneer, soya chunks, chicken or fish"], ["Chawal ya roti, dal aur sabzi", "Protein: paneer, soya chunks, chicken ya machhli"]), 650, 42, 70, 22),
      m("mb4", "preWorkout", f(["A banana with black coffee", "Or a handful of dates"], ["Kela aur black coffee", "Ya ek mutthi khajoor"]), 150, 2, 34, 1),
      m("mb5", "postWorkout", f(["Protein shake or boiled eggs"], ["Protein shake ya ubale ande"]), 180, 22, 4, 8),
      m("mb6", "dinner", f(["A protein source", "Vegetables", "1 or 2 rotis"], ["Protein", "Sabziyan", "1 ya 2 roti"]), 580, 40, 45, 27),
    ],
  },
  {
    id: "maintenance",
    name: t("Maintenance, about 2,000 kcal", "Maintenance, lagbhag 2,000 kcal"),
    goal: "stayFit", kcalRange: "about 2,000", waterLitres: "3",
    meals: [
      m("mt1", "breakfast", f(["Balanced plate", "Half vegetables, a quarter protein, a quarter carbohydrates"], ["Santulit thali", "Aadhi sabzi, chauthai protein, chauthai carbohydrate"]), 450, 25, 50, 17),
      m("mt2", "midMorning", f(["A light snack: fruit or a handful of nuts"], ["Halka snack: phal ya ek mutthi meve"]), 150, 4, 20, 6),
      m("mt3", "lunch", f(["Dal or protein", "Rotis or rice", "Sabzi and salad"], ["Dal ya protein", "Roti ya chawal", "Sabzi aur salad"]), 600, 30, 75, 20),
      m("mt4", "evening", f(["A light snack: roasted chana or sprouts"], ["Halka snack: bhuna chana ya ankurit anaaj"]), 200, 10, 25, 7),
      m("mt5", "dinner", f(["Balanced plate", "Lighter on carbohydrates"], ["Santulit thali", "Carbohydrate thoda kam"]), 600, 35, 60, 24),
    ],
  },
];

export const getDietPlan = (id: string) => dietPlans.find((p) => p.id === id);
export const dietTotal = (plan: DietPlan) => plan.meals.reduce((sum, meal) => sum + meal.kcal, 0);
/** Protein, carbs and fat for the whole day, in grams. */
export const dietMacros = (plan: DietPlan): Macros =>
  plan.meals.reduce((sum, meal) => ({ protein: sum.protein + meal.protein, carbs: sum.carbs + meal.carbs, fat: sum.fat + meal.fat }), { protein: 0, carbs: 0, fat: 0 });
