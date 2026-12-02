import type { Metadata } from "next";
import { DietDay, getMemberDiet } from "@/features/member-diet";

export const metadata: Metadata = { title: "Today's diet" };

export default async function MemberDietPage() {
  return <DietDay data={await getMemberDiet()} />;
}
