"use client";

import { SectionCard } from "@/components/common/section-card";
import { AppleIcon, DumbbellIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberProfile } from "../types";

type Props = Pick<MemberProfile, "workoutPlan" | "dietPlan">;

function PlanTile({ icon, label, value, empty }: { icon: React.ReactNode; label: string; value?: string; empty: string }) {
  return (
    <div className="flex items-center gap-4 rounded-2xl bg-subtle/50 p-4">
      <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-ink text-primary">{icon}</span>
      <div className="min-w-0">
        <p className="text-xs text-muted">{label}</p>
        <p className="text-sm font-semibold leading-snug">{value ?? <span className="font-medium text-muted">{empty}</span>}</p>
      </div>
    </div>
  );
}

export function AssignedPlansCard({ workoutPlan, dietPlan }: Props) {
  const t = useT();
  return (
    <SectionCard title={t("member.plans.title")}>
      <div className="grid gap-3 sm:grid-cols-2">
        <PlanTile icon={<DumbbellIcon size={20} />} label={t("member.plans.workout")} value={workoutPlan} empty={t("member.details.none")} />
        <PlanTile icon={<AppleIcon size={20} />} label={t("member.plans.diet")} value={dietPlan} empty={t("member.details.none")} />
      </div>
    </SectionCard>
  );
}
