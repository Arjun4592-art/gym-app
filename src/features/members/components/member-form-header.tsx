"use client";

import { PageHeader } from "@/components/common/page-header";
import { useT } from "@/lib/i18n/locale-provider";
import { BackToMembers } from "./back-to-members";

export function MemberFormHeader() {
  const t = useT();
  return (
    <div className="flex flex-col gap-4">
      <BackToMembers />
      <PageHeader title={t("memberForm.title")} subtitle={t("memberForm.subtitle")} />
    </div>
  );
}
