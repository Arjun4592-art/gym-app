"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/common/status-badge";
import { ChevronRightIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { MemberRow } from "../types";
import { MemberExpiryText } from "./member-expiry-text";
import { MemberFeesCell } from "./member-fees-cell";

/** Desktop view of the member list. Phones get MemberCard instead. */
export function MemberTable({ rows, onOpen }: { rows: MemberRow[]; onOpen: (id: string) => void }) {
  const t = useT();
  const head = "px-4 py-3 text-left text-xs font-semibold text-muted";
  return (
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[720px] border-separate border-spacing-0">
        <thead>
          <tr>
            <th className={head}>{t("members.col.member")}</th>
            <th className={head}>{t("members.col.plan")}</th>
            <th className={head}>{t("members.col.expires")}</th>
            <th className={head}>{t("members.col.fees")}</th>
            <th className={head}>{t("members.col.status")}</th>
            <th className="w-12" />
          </tr>
        </thead>
        <tbody>
          {rows.map((m, i) => (
            <tr key={m.id} style={riseStyle(i)} onClick={() => onOpen(m.id)} className="rise group cursor-pointer transition-colors hover:bg-subtle/50">
              <td className="rounded-l-2xl px-4 py-3">
                <button type="button" onClick={(e) => { e.stopPropagation(); onOpen(m.id); }} className="flex items-center gap-3 text-left" aria-label={t("members.viewMember", { name: m.name })}>
                  <Avatar name={m.name} size="md" />
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-semibold">{m.name}</span>
                    <span className="block text-xs text-muted">{m.phone}</span>
                  </span>
                </button>
              </td>
              <td className="px-4 py-3 text-sm">{m.planName}</td>
              <td className="px-4 py-3 text-sm text-muted"><MemberExpiryText endDate={m.endDate} daysLeft={m.daysLeft} /></td>
              <td className="px-4 py-3"><MemberFeesCell feesDue={m.feesDue} /></td>
              <td className="px-4 py-3"><StatusBadge status={m.status} /></td>
              <td className="rounded-r-2xl pr-4">
                <Link
                  href={`/owner/members/${m.id}`}
                  onClick={(e) => e.stopPropagation()}
                  aria-label={t("members.openFull", { name: m.name })}
                  className="inline-flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:bg-ink hover:text-primary"
                >
                  <ChevronRightIcon size={20} />
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
