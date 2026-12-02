"use client";

import { Badge } from "@/components/ui/badge";
import { SectionCard } from "@/components/common/section-card";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberWorkoutData } from "../queries";

export function RecentParts({ recent }: { recent: MemberWorkoutData["recent"] }) {
  const t = useT();
  return (
    <SectionCard title={t("memberWorkout.recentTitle")} className="ring-1 ring-ink/[0.04]">
      <ul className="flex flex-wrap gap-2">
        {recent.map(({ part, daysAgo }) => (
          <li key={part}>
            <Badge tone={daysAgo === null ? "neutral" : "success"} className="px-3 py-2 text-sm">
              {t(`bodyPart.${part}`)} · {daysAgo === null ? t("memberWorkout.notYet") : t("memberWorkout.trained")}
            </Badge>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
