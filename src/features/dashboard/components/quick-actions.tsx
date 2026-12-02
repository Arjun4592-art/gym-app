"use client";

import { CalendarIcon, RupeeIcon, UsersIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import { QuickActionCard } from "./quick-action-card";

export function QuickActions() {
  const t = useT();
  return (
    <section aria-labelledby="quick-actions-title">
      <h2 id="quick-actions-title" className="mb-4 text-lg font-semibold md:text-[22px]">
        {t("dashboard.actions.title")}
      </h2>
      <div className="grid gap-4 md:grid-cols-3 md:gap-6">
        <QuickActionCard
          tone="lime"
          href="/owner/members/new"
          title={t("dashboard.actions.addMember")}
          description={t("dashboard.actions.addMemberDesc")}
          mark={<UsersIcon size={170} strokeWidth={1.4} />}
        />
        <QuickActionCard
          tone="light"
          href="/owner/members"
          title={t("dashboard.actions.recordPayment")}
          description={t("dashboard.actions.recordPaymentDesc")}
          mark={<RupeeIcon size={170} strokeWidth={1.4} />}
        />
        <QuickActionCard
          tone="dark"
          href="/owner/attendance"
          title={t("dashboard.actions.markAttendance")}
          description={t("dashboard.actions.markAttendanceDesc")}
          mark={<CalendarIcon size={170} strokeWidth={1.4} />}
        />
      </div>
    </section>
  );
}
