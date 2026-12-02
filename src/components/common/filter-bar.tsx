"use client";

import { SearchIcon } from "@/components/icons";
import { Input } from "@/components/ui/input";
import { FilterChips } from "./filter-chips";

type FilterBarProps<T extends string> = {
  query: string;
  onQueryChange: (value: string) => void;
  searchLabel: string;
  searchPlaceholder: string;
  filterLabel: string;
  filters: { value: T; label: string; count?: number }[];
  active: T;
  onFilterChange: (value: T) => void;
};

/** Search box plus filter chips. Chips show counts so the owner sees the size of each group before tapping. */
export function FilterBar<T extends string>(props: FilterBarProps<T>) {
  const { query, onQueryChange, searchLabel, searchPlaceholder, filterLabel, filters, active, onFilterChange } = props;
  return (
    <div className="flex flex-col gap-4">
      <div className="relative max-w-md">
        <SearchIcon size={20} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
        <Input
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          aria-label={searchLabel}
          placeholder={searchPlaceholder}
          className="pl-12"
        />
      </div>
      <FilterChips label={filterLabel} options={filters} active={active} onChange={onFilterChange} />
    </div>
  );
}
