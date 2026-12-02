"use client";

import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/common/status-badge";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { MemberRow } from "../types";
import { MemberExpiryText } from "./member-expiry-text";
import { MemberFeesCell } from "./member-fees-cell";

/** Phone view of one member. The whole card is the link. */
export function MemberCard({ member, index, onOpen }: { member: MemberRow; index: number; onOpen: (id: string) => void }) {
  const t = useT();
  return (
    <button
      type="button"
      onClick={() => onOpen(member.id)}
      aria-label={t("members.viewMember", { name: member.name })}
      style={riseStyle(index)}
      className="rise flex w-full flex-col gap-3 rounded-panel bg-subtle/40 p-4 text-left transition-transform active:scale-[0.98]"
    >
      <div className="flex items-center gap-3">
        <Avatar name={member.name} size="md" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-semibold">{member.name}</p>
          <p className="text-xs text-muted">{member.phone}</p>
        </div>
        <StatusBadge status={member.status} />
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted">
        <span>{member.planName}, <MemberExpiryText endDate={member.endDate} daysLeft={member.daysLeft} /></span>
        <MemberFeesCell feesDue={member.feesDue} />
      </div>
    </button>
  );
}
