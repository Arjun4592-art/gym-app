import type { DietPlan, L, Meal } from "@/types/content";

// Starter diet templates from 06-content-and-roles.md, Part D. Calories are examples, adjusted per member.

const m = (id: string, slot: Meal["slot"], en: string, hi: string, kcal: number): Meal => ({ id, slot, items: { en, hi }, kcal });
const t = (en: string, hi: string): L => ({ en, hi });

export const dietPlans: DietPlan[] = [
  {
    id: "weight-loss",
    name: t("Weight loss, about 1,600 kcal", "Weight loss, lagbhag 1,600 kcal"),
    goal: "loseWeight", kcalRange: "1,500 to 1,700", waterLitres: "3 to 4",
    meals: [
      m("wl1", "early", "Warm water with lemon, 5 soaked almonds.", "Garam paani mein nimbu, 5 bhige hue badam.", 45),
      m("wl2", "breakfast", "Vegetable poha or oats with milk. Or 2 egg whites, 1 whole egg and 1 multigrain roti.", "Vegetable poha ya doodh ke saath oats. Ya 2 egg white, 1 poora ande aur 1 multigrain roti.", 330),
      m("wl3", "midMorning", "One fruit.", "Ek phal.", 80),
      m("wl4", "lunch", "2 rotis or a small bowl of rice, dal, a large serving of sabzi, salad and curd. Non-veg option: grilled chicken or fish in place of dal.", "2 roti ya chhoti katori chawal, dal, bahut saari sabzi, salad aur dahi. Non-veg: dal ki jagah grilled chicken ya machhli.", 520),
      m("wl5", "evening", "Roasted chana or a protein shake, and green tea.", "Bhuna chana ya protein shake, aur green tea.", 150),
      m("wl6", "dinner", "1 or 2 rotis, sabzi and paneer or dal. Non-veg option: chicken or eggs with vegetables.", "1 ya 2 roti, sabzi aur paneer ya dal. Non-veg: sabzi ke saath chicken ya ande.", 460),
    ],
    note: t("Not offered for members under 18.", "18 saal se kam ke members ke liye nahi."),
  },
  {
    id: "weight-gain",
    name: t("Weight gain, about 3,000 kcal", "Weight gain, lagbhag 3,000 kcal"),
    goal: "gainWeight", kcalRange: "2,800 to 3,200", waterLitres: "3 to 4",
    meals: [
      m("wg1", "early", "A banana and a handful of nuts.", "Ek kela aur ek mutthi meve.", 250),
      m("wg2", "breakfast", "Paratha or sandwich with paneer or eggs, and a glass of milk.", "Paneer ya ande ka paratha ya sandwich, aur ek glass doodh.", 650),
      m("wg3", "midMorning", "Peanut butter sandwich or a banana shake.", "Peanut butter sandwich ya banana shake.", 350),
      m("wg4", "lunch", "Rice, 3 rotis, dal, sabzi and curd. Non-veg option: chicken curry or fish.", "Chawal, 3 roti, dal, sabzi aur dahi. Non-veg: chicken curry ya machhli.", 800),
      m("wg5", "evening", "Sprouts with fruit, or a protein shake with milk.", "Fruit ke saath ankurit anaaj, ya doodh mein protein shake.", 300),
      m("wg6", "dinner", "Rice or rotis, paneer or chicken, dal and sabzi.", "Chawal ya roti, paneer ya chicken, dal aur sabzi.", 600),
      m("wg7", "bedtime", "A glass of milk with a few nuts.", "Ek glass doodh aur thode meve.", 200),
    ],
  },
  {
    id: "muscle-build",
    name: t("Muscle build, about 2,400 kcal", "Muscle build, lagbhag 2,400 kcal"),
    goal: "buildMuscle", kcalRange: "2,200 to 2,600", waterLitres: "3 to 4",
    meals: [
      m("mb1", "breakfast", "Eggs or paneer bhurji with 2 rotis, and fruit.", "Ande ya paneer bhurji, 2 roti aur phal.", 520),
      m("mb2", "midMorning", "Curd with nuts.", "Dahi aur meve.", 220),
      m("mb3", "lunch", "Rice or rotis, dal, sabzi and a protein source: paneer, soya chunks, chicken or fish.", "Chawal ya roti, dal, sabzi aur protein: paneer, soya chunks, chicken ya machhli.", 650),
      m("mb4", "preWorkout", "A banana with black coffee, or a handful of dates.", "Kela aur black coffee, ya ek mutthi khajoor.", 150),
      m("mb5", "postWorkout", "Protein shake or boiled eggs.", "Protein shake ya ubale ande.", 180),
      m("mb6", "dinner", "A protein source, vegetables and 1 or 2 rotis.", "Protein, sabziyan aur 1 ya 2 roti.", 580),
    ],
  },
  {
    id: "maintenance",
    name: t("Maintenance, about 2,000 kcal", "Maintenance, lagbhag 2,000 kcal"),
    goal: "stayFit", kcalRange: "about 2,000", waterLitres: "3",
    meals: [
      m("mt1", "breakfast", "Balanced plate: half vegetables, a quarter protein, a quarter carbohydrates.", "Santulit thali: aadhi sabzi, chauthai protein, chauthai carbohydrate.", 450),
      m("mt2", "midMorning", "A light snack: fruit or a handful of nuts.", "Halka snack: phal ya ek mutthi meve.", 150),
      m("mt3", "lunch", "Balanced plate with dal or protein, rotis or rice, sabzi and salad.", "Dal ya protein, roti ya chawal, sabzi aur salad ki santulit thali.", 600),
      m("mt4", "evening", "A light snack: roasted chana or sprouts.", "Halka snack: bhuna chana ya ankurit anaaj.", 200),
      m("mt5", "dinner", "Balanced plate, lighter on carbohydrates.", "Santulit thali, carbohydrate thoda kam.", 600),
    ],
  },
];

export const getDietPlan = (id: string) => dietPlans.find((p) => p.id === id);
export const dietTotal = (plan: DietPlan) => plan.meals.reduce((sum, meal) => sum + meal.kcal, 0);
