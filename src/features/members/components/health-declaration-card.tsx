"use client";

import { SectionCard } from "@/components/common/section-card";
import { LockIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

/** Sensitive. Rendered only when the viewer is allowed to see progress data. */
export function HealthDeclarationCard({ note }: { note?: string }) {
  const t = useT();
  return (
    <SectionCard title={t("member.health.title")}>
      <p className="mb-3 flex items-start gap-2 text-xs text-muted">
        <LockIcon size={16} className="mt-px shrink-0" />
        {t("member.health.private")}
      </p>
      <p className={note ? "text-sm" : "text-sm text-muted"}>{note ?? t("member.health.none")}</p>
    </SectionCard>
  );
}
