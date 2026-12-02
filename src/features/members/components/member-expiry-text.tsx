"use client";

import { formatDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { MemberRow } from "../types";

export function MemberExpiryText({ endDate, daysLeft }: Pick<MemberRow, "endDate" | "daysLeft">) {
  const t = useT();
  const date = formatDate(endDate);
  return <>{daysLeft < 0 ? t("members.endedOn", { date }) : t("members.expiresOn", { date })}</>;
}
