"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { ChevronRightIcon, PauseCircleIcon, PhoneIcon, UsersIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { formatShortDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { StaffRow } from "../types";
import { RoleBadge } from "./role-badge";

export function StaffCard({ member, index, today }: { member: StaffRow; index: number; today: string }) {
  const t = useT();
  return (
    <Link
      href={`/owner/staff/${member.id}`}
      aria-label={t("staff.viewMember", { name: member.name })}
      style={riseStyle(index)}
      className={cn("rise lift group relative flex flex-col gap-5 overflow-hidden rounded-panel bg-card p-5 ring-1 ring-ink/[0.04]", !member.active && "saturate-[0.3] brightness-[0.97]")}
    >
      <div className="flex items-start gap-4">
        <Avatar name={member.name} size="lg" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-lg font-bold leading-tight">{member.name}</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted">
            <PhoneIcon size={13} />
            {member.phone}
          </p>
        </div>
        <span className="inline-flex size-9 items-center justify-center rounded-full bg-subtle/70 text-muted transition-[transform,background-color,color] duration-300 group-hover:translate-x-0.5 group-hover:bg-ink group-hover:text-primary">
          <ChevronRightIcon size={18} />
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <RoleBadge role={member.role} />
        {!member.active && (
          <Badge tone="neutral">
            <PauseCircleIcon size={13} strokeWidth={2} />
            {t("staff.deactivated")}
          </Badge>
        )}
        {member.role === "trainer" && member.active && (
          <Badge tone="neutral">
            <UsersIcon size={13} strokeWidth={2} />
            {t("staff.assigned", { count: member.assignedCount })}
          </Badge>
        )}
      </div>
      <p className="border-t border-subtle pt-3 text-xs text-muted">
        {member.lastActive === today ? t("staff.activeToday") : t("staff.lastActive", { date: formatShortDate(member.lastActive) })}
      </p>
    </Link>
  );
}
