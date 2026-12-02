"use client";

import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { PageHeader } from "@/components/common/page-header";
import { PlusIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

export function MembersHeader({ active, expiring }: { active: number; expiring: number }) {
  const t = useT();
  return (
    <PageHeader
      title={t("members.title")}
      subtitle={t("members.subtitle", { active, expiring })}
      actions={<Link href="/owner/members/new" className={buttonVariants({ size: "lg" })}><PlusIcon size={20} />{t("members.add")}</Link>}
    />
  );
}
