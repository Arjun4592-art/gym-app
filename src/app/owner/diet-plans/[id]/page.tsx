import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DietPlanDetail, getDietAssignOptions, getDietPlanDetail, getDietPlanIds } from "@/features/diet-plans";

export async function generateStaticParams() {
  return getDietPlanIds().map((id) => ({ id }));
}

export async function generateMetadata(props: PageProps<"/owner/diet-plans/[id]">): Promise<Metadata> {
  const detail = await getDietPlanDetail((await props.params).id);
  return { title: detail?.plan.name.en ?? "Diet plan" };
}

export default async function DietPlanPage(props: PageProps<"/owner/diet-plans/[id]">) {
  const detail = await getDietPlanDetail((await props.params).id);
  if (!detail) notFound();
  return <DietPlanDetail plan={detail.plan} floor={detail.floor} options={await getDietAssignOptions()} />;
}
