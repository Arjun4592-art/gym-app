"use client";

import { formatInr, formatShortDate } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { DashboardData } from "../queries";
import { PanelSection } from "./panel-section";
import { PersonRow } from "./person-row";

export function PendingFeesList({ pending }: { pending: DashboardData["pending"] }) {
  const t = useT();
  return (
    <PanelSection
      title={t("dashboard.panel.pendingTitle")}
      seeAllHref="/owner/members"
      seeAllLabel={t("common.seeAll")}
      isEmpty={pending.length === 0}
      empty={t("dashboard.panel.pendingEmpty")}
    >
      {pending.map((m) => (
        <li key={m.id}>
          <PersonRow
            href={`/owner/members/${m.id}`}
            name={m.name}
            subtitle={t("dashboard.panel.due", { date: formatShortDate(m.dueDate) })}
            trailing={<span className="text-sm font-bold">{formatInr(m.amount)}</span>}
          />
        </li>
      ))}
    </PanelSection>
  );
}
