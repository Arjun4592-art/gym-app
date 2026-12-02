"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { EmptyState } from "@/components/common/empty-state";
import { Pagination } from "@/components/common/pagination";
import { PlusIcon, SearchIcon, UsersIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { CalendarConfig } from "@/data/sample-gym";
import type { MemberRow } from "../types";
import { MemberCard } from "./member-card";
import { MemberFilters, type MemberFilter } from "./member-filters";
import { MemberQuickView } from "./member-quick-view";
import { MemberTable } from "./member-table";

const PAGE_SIZE = 10;

const matchers: Record<MemberFilter, (m: MemberRow) => boolean> = {
  all: () => true,
  active: (m) => m.status === "active" || m.status === "expiring",
  expiring: (m) => m.status === "expiring",
  expired: (m) => m.status === "expired",
  pending: (m) => m.feesDue > 0,
  paused: (m) => m.status === "paused",
};

export function MemberList({ rows, calendar }: { rows: MemberRow[]; calendar: CalendarConfig }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<MemberFilter>("all");
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState<string | null>(null);

  const counts = useMemo(
    () => Object.fromEntries((Object.keys(matchers) as MemberFilter[]).map((k) => [k, rows.filter(matchers[k]).length])) as Record<MemberFilter, number>,
    [rows],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    return rows.filter(
      (m) => matchers[filter](m) && (!q || m.name.toLowerCase().includes(q) || (digits.length > 0 && m.phone.replace(/\D/g, "").includes(digits))),
    );
  }, [rows, query, filter]);

  const pageRows = visible.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const reset = () => { setQuery(""); setFilter("all"); setPage(1); };

  if (rows.length === 0) {
    return (
      <Card><EmptyState icon={<UsersIcon size={32} />} title={t("members.empty")} action={<Link href="/owner/members/new" className={buttonVariants()}><PlusIcon size={18} />{t("members.add")}</Link>} /></Card>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <MemberFilters
        query={query}
        onQueryChange={(v) => { setQuery(v); setPage(1); }}
        active={filter}
        onFilterChange={(v) => { setFilter(v); setPage(1); }}
        counts={counts}
      />
      <Card className="p-3 md:p-4">
        {visible.length === 0 ? (
          <EmptyState
            icon={<SearchIcon size={32} />}
            title={t("members.noMatch")}
            hint={t("members.noMatchHint")}
            action={<Button variant="outline" onClick={reset}>{t("common.clearFilters")}</Button>}
          />
        ) : (
          <>
            <MemberTable key={`${filter}-${page}`} rows={pageRows} onOpen={setOpenId} />
            <div className="flex flex-col gap-3 md:hidden">
              {pageRows.map((m, i) => <MemberCard key={`${filter}-${page}-${m.id}`} member={m} index={i} onOpen={setOpenId} />)}
            </div>
            <div className="px-2 pb-2 md:px-4"><Pagination page={page} pageSize={PAGE_SIZE} total={visible.length} onPageChange={setPage} /></div>
          </>
        )}
      </Card>
      <MemberQuickView memberId={openId} calendar={calendar} onClose={() => setOpenId(null)} />
    </div>
  );
}
