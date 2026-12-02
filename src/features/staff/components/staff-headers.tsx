"use client";

import Link from "next/link";
import { PageHeader } from "@/components/common/page-header";
import { ArrowLeftIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

export function BackToStaff() {
  const t = useT();
  return (
    <Link href="/owner/staff" className="inline-flex h-11 w-fit items-center gap-2 rounded-full pr-4 text-sm font-semibold text-muted transition-colors hover:text-foreground">
      <span className="inline-flex size-9 items-center justify-center rounded-full bg-card"><ArrowLeftIcon size={18} /></span>
      {t("staff.back")}
    </Link>
  );
}

export function StaffFormHeader() {
  const t = useT();
  return (
    <div className="flex flex-col gap-4">
      <BackToStaff />
      <PageHeader title={t("staff.add")} subtitle={t("staffForm.subtitle")} />
    </div>
  );
}
