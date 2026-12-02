"use client";

import { useT } from "@/lib/i18n/locale-provider";
import type { DashboardData } from "../queries";
import { PanelSection } from "./panel-section";
import { PersonRow } from "./person-row";

export function TodayAttendanceCard({ today }: { today: DashboardData["today"] }) {
  const t = useT();
  return (
    <PanelSection
      title={t("dashboard.panel.todayTitle")}
      seeAllHref="/owner/attendance"
      seeAllLabel={t("common.seeAll")}
      isEmpty={today.length === 0}
      empty={t("dashboard.panel.todayEmpty")}
    >
      {today.map((entry) => (
        <li key={entry.id}>
          <PersonRow
            href={`/owner/members/${entry.id}`}
            name={entry.name}
            subtitle={t("attendance.checkedInAt", { time: entry.time })}
            trailing={<span className="text-xs font-semibold text-muted">{entry.time}</span>}
          />
        </li>
      ))}
    </PanelSection>
  );
}
