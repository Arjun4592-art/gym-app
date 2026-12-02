"use client";

import { SectionCard } from "@/components/common/section-card";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { Guardian } from "@/types/gym";
import { InfoRow } from "./info-row";

export function GuardianCard({ guardian }: { guardian: Guardian }) {
  const t = useT();
  return (
    <SectionCard title={t("member.guardian.title")}>
      <dl className="divide-y divide-subtle">
        <InfoRow label={t("member.guardian.name")} value={guardian.name} />
        <InfoRow label={t("member.guardian.phone")} value={guardian.phone} />
      </dl>
      <p className="mt-4 text-xs font-medium text-success">{t("member.guardian.consent", { date: formatDate(guardian.consentDate) })}</p>
    </SectionCard>
  );
}
