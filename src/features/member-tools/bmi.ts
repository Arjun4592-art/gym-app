export type BmiCategory = "under" | "healthy" | "over" | "obese";

export const bmiOf = (heightCm: number, weightKg: number) => Math.round((weightKg / (heightCm / 100) ** 2) * 10) / 10;

/** Adult categories. Members under 18 get no category, because these cut-offs do not fit growing bodies. */
export function bmiCategory(bmi: number): BmiCategory {
  if (bmi < 18.5) return "under";
  if (bmi < 25) return "healthy";
  if (bmi < 30) return "over";
  return "obese";
}
