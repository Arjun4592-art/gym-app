import type { Metadata } from "next";
import { getMachinePlan, MachinePlanner } from "@/features/machines";

export const metadata: Metadata = { title: "Machines and timing" };

export default async function MachinesPage() {
  return <MachinePlanner {...await getMachinePlan()} />;
}
