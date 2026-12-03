"use client";

import { Avatar } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { AnimatedNumber } from "@/components/common/animated-number";
import { ResetPasswordButton } from "@/components/common/reset-password-button";
import { StatusBadge } from "@/components/common/status-badge";
import { PhoneIcon } from "@/components/icons";
import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberProfile } from "../types";
import { MarkAttendanceButton } from "./mark-attendance-button";

type Props = Pick<MemberProfile, "id" | "name" | "phone" | "status" | "joinedDate" | "planName" | "daysLeft">;

/** Dark profile card: who the member is on the left, days left as the one big number on the right. */
export function MemberProfileHeader({ name, phone, status, joinedDate, planName, daysLeft }: Props) {
  const t = useT();
  const expired = daysLeft < 0;
  return (
    <Card tone="dark" className="flex flex-col gap-8 p-6 md:flex-row md:items-center md:justify-between md:p-8">
      <div className="flex items-center gap-4 md:gap-5">
        <Avatar name={name} size="xl" className="shrink-0" />
        <div className="min-w-0">
          <h1 className="text-2xl font-bold leading-tight tracking-tight md:text-[32px]">{name}</h1>
          <p className="mt-1 flex items-center gap-2 text-sm text-on-dark-muted">
            <PhoneIcon size={16} />
            {phone}
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <StatusBadge status={status} />
            <span className="text-xs text-on-dark-muted">{planName}, {t("member.since", { date: formatDate(joinedDate) })}</span>
          </div>
        </div>
      </div>
      <div className="flex items-end justify-between gap-6 md:flex-col md:items-end">
        <div className="md:text-right">
          <p className="text-sm text-on-dark-muted">{expired ? t("member.expiredLabel") : t("member.daysLeft")}</p>
          {!expired && (
            <p className="text-[48px] font-bold leading-none tracking-tight text-primary md:text-[56px]">
              <AnimatedNumber value={daysLeft} />
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-3 md:justify-end">
          <ResetPasswordButton name={name} onDark />
          <MarkAttendanceButton name={name} disabled={expired} />
        </div>
      </div>
    </Card>
  );
}
