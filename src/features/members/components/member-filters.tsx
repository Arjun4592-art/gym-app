"use client";

import { FilterBar } from "@/components/common/filter-bar";
import { useT } from "@/lib/i18n/locale-provider";

export type MemberFilter = "all" | "active" | "expiring" | "expired" | "pending" | "paused";

type MemberFiltersProps = {
  query: string;
  onQueryChange: (value: string) => void;
  active: MemberFilter;
  onFilterChange: (value: MemberFilter) => void;
  counts: Record<MemberFilter, number>;
};

export function MemberFilters({ query, onQueryChange, active, onFilterChange, counts }: MemberFiltersProps) {
  const t = useT();
  const order: MemberFilter[] = ["all", "active", "expiring", "expired", "pending", "paused"];
  return (
    <FilterBar
      query={query}
      onQueryChange={onQueryChange}
      searchLabel={t("members.searchLabel")}
      searchPlaceholder={t("members.searchPlaceholder")}
      filterLabel={t("members.filterLabel")}
      filters={order.map((value) => ({ value, label: t(`members.filter.${value}`), count: counts[value] }))}
      active={active}
      onFilterChange={onFilterChange}
    />
  );
}
