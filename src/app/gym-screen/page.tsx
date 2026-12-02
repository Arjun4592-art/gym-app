import type { Metadata } from "next";
import { sampleOwner } from "@/data/sample-gym";
import { CheckinScreen } from "@/features/attendance";

export const metadata: Metadata = { title: "Gym check-in screen" };

export default function GymScreenPage() {
  return <CheckinScreen gymName={sampleOwner.gymName} />;
}
