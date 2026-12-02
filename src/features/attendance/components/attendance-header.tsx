"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { QrIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

export function AttendanceHeader() {
  const t = useT();
  return (
    <PageHeader
      title={t("attendance.title")}
      subtitle={t("attendance.subtitle")}
      actions={<Link href="/gym-screen" className={buttonVariants({ variant: "secondary", size: "lg" })}><QrIcon size={20} />{t("qrScreen.open")}</Link>}
    />
  );
}
