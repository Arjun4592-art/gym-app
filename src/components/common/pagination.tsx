"use client";

import { Button } from "@/components/ui/button";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

type PaginationProps = {
  page: number;
  pageSize: number;
  total: number;
  onPageChange: (page: number) => void;
};

export function Pagination({ page, pageSize, total, onPageChange }: PaginationProps) {
  const t = useT();
  const pages = Math.max(1, Math.ceil(total / pageSize));
  if (total <= pageSize) return null;
  const from = (page - 1) * pageSize + 1;
  const to = Math.min(page * pageSize, total);
  return (
    <nav className="flex items-center justify-between gap-4 pt-4" aria-label={t("common.pagination")}>
      <p className="text-sm text-muted" aria-live="polite">
        {t("common.pageOf", { from, to, total })}
      </p>
      <div className="flex gap-2">
        <Button variant="outline" size="icon" aria-label={t("common.previous")} disabled={page <= 1} onClick={() => onPageChange(page - 1)}>
          <ChevronLeftIcon size={20} />
        </Button>
        <Button variant="outline" size="icon" aria-label={t("common.next")} disabled={page >= pages} onClick={() => onPageChange(page + 1)}>
          <ChevronRightIcon size={20} />
        </Button>
      </div>
    </nav>
  );
}
