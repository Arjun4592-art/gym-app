import type { Metadata } from "next";
import { getGymSettings, SettingsForm } from "@/features/settings";

export const metadata: Metadata = { title: "Gym settings" };

export default async function SettingsPage() {
  return <SettingsForm initial={await getGymSettings()} />;
}
