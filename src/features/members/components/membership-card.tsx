"use client";

import { SectionCard } from "@/components/common/section-card";
import { MemberFeesCell } from "./member-fees-cell";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberProfile } from "../types";
import { InfoRow } from "./info-row";

type Props = Pick<MemberProfile, "planName" | "startDate" | "endDate" | "feesDue">;

export function MembershipCard({ planName, startDate, endDate, feesDue }: Props) {
  const t = useT();
  return (
    <SectionCard title={t("member.membership.title")}>
      <dl className="divide-y divide-subtle">
        <InfoRow label={t("member.membership.plan")} value={planName} />
        <InfoRow label={t("member.membership.start")} value={formatDate(startDate)} />
        <InfoRow label={t("member.membership.end")} value={formatDate(endDate)} />
        <InfoRow label={t("member.membership.fees")} value={<MemberFeesCell feesDue={feesDue} />} />
      </dl>
    </SectionCard>
  );
}
