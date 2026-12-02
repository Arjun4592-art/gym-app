"use client";

import Link from "next/link";
import { ArrowLeftIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";

export function BackToMembers() {
  const t = useT();
  return (
    <Link href="/owner/members" className="inline-flex h-11 w-fit items-center gap-2 rounded-full pr-4 text-sm font-semibold text-muted transition-colors hover:text-foreground">
      <span className="inline-flex size-9 items-center justify-center rounded-full bg-card"><ArrowLeftIcon size={18} /></span>
      {t("member.back")}
    </Link>
  );
}
