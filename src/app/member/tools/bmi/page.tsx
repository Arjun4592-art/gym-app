import type { Metadata } from "next";
import { getMemberContext } from "@/data/sample-member";
import { BmiCalculator } from "@/features/member-tools";

export const metadata: Metadata = { title: "BMI calculator" };

export default function BmiPage() {
  const { member } = getMemberContext();
  return <BmiCalculator defaults={{ heightCm: member.heightCm, weightKg: member.weightKg, age: member.age }} />;
}
