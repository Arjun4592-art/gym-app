"use client";

import { SectionCard } from "@/components/common/section-card";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberProfile } from "../types";
import { InfoRow } from "./info-row";

type Props = Pick<MemberProfile, "phone" | "age" | "heightCm" | "weightKg" | "goal" | "trainer">;

export function MemberDetailsCard({ phone, age, heightCm, weightKg, goal, trainer }: Props) {
  const t = useT();
  return (
    <SectionCard title={t("member.details.title")}>
      <dl className="divide-y divide-subtle">
        <InfoRow label={t("member.details.phone")} value={phone} />
        <InfoRow label={t("member.details.age")} value={age} />
        <InfoRow label={t("member.details.height")} value={`${heightCm} cm`} />
        <InfoRow label={t("member.details.weight")} value={`${weightKg} kg`} />
        <InfoRow label={t("member.details.goal")} value={t(`goal.${goal}`)} />
        <InfoRow label={t("member.details.trainer")} value={trainer ?? <span className="font-medium text-muted">{t("member.details.none")}</span>} />
      </dl>
    </SectionCard>
  );
}
