"use client";

import { Badge } from "@/components/ui/badge";
import { ClockIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { DashboardData } from "../queries";
import { PanelSection } from "./panel-section";
import { PersonRow } from "./person-row";

export function ExpiringSoonList({ expiring }: { expiring: DashboardData["expiring"] }) {
  const t = useT();
  const label = (days: number) =>
    days === 0 ? t("dashboard.panel.endsToday") : days === 1 ? t("dashboard.panel.endsTomorrow") : t("dashboard.panel.daysLeft", { days });
  return (
    <PanelSection
      title={t("dashboard.panel.expiringTitle")}
      seeAllHref="/owner/members"
      seeAllLabel={t("common.seeAll")}
      isEmpty={expiring.length === 0}
      empty={t("dashboard.panel.expiringEmpty")}
    >
      {expiring.map((m) => (
        <li key={m.id}>
          <PersonRow
            href={`/owner/members/${m.id}`}
            name={m.name}
            subtitle={m.planName}
            trailing={
              <Badge tone="warning">
                <ClockIcon size={14} strokeWidth={2} />
                {label(m.daysLeft)}
              </Badge>
            }
          />
        </li>
      ))}
    </PanelSection>
  );
}
