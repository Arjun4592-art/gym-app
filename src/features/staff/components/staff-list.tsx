"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { PlusIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { StaffRow } from "../types";
import { StaffCard } from "./staff-card";
import { StaffStats } from "./staff-stats";

export function StaffList({ staff, today }: { staff: StaffRow[]; today: string }) {
  const t = useT();
  return (
    <div className="flex flex-col gap-8">
      <PageHeader
        title={t("staff.title")}
        subtitle={t("staff.subtitle")}
        actions={
          <Link href="/owner/staff/new" className={buttonVariants({ size: "lg" })}>
            <PlusIcon size={20} />
            {t("staff.add")}
          </Link>
        }
      />
      <StaffStats staff={staff} />
      <ul className="grid gap-4 sm:grid-cols-2 md:gap-6 xl:grid-cols-3">
        {staff.map((member, i) => (
          <li key={member.id}>
            <StaffCard member={member} index={i + 4} today={today} />
          </li>
        ))}
      </ul>
    </div>
  );
}
