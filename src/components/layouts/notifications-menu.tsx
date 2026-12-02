"use client";

import Link from "next/link";
import { useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { BellIcon, ClockIcon, RupeeIcon, WarningIcon } from "@/components/icons";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { riseStyle } from "@/lib/motion";
import type { NotificationAlert } from "@/types/notification";

const icons = { endsToday: ClockIcon, endsTomorrow: ClockIcon, feesDue: RupeeIcon, expiredAgo: WarningIcon };
const tones = {
  endsToday: "bg-warning-bg text-warning",
  endsTomorrow: "bg-warning-bg text-warning",
  feesDue: "bg-danger-bg text-danger",
  expiredAgo: "bg-subtle text-muted",
};

/** Bell with a live dot and a short list of things that need attention today. */
export function NotificationsMenu({ alerts }: { alerts: NotificationAlert[] }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        aria-label={t("nav.notifications")}
        className="relative inline-flex size-11 items-center justify-center rounded-full bg-card ring-1 ring-ink/[0.05] transition-[background-color,transform] hover:bg-subtle active:scale-95"
      >
        <BellIcon size={21} />
        {alerts.length > 0 && (
          <span className="absolute right-2.5 top-2.5 flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping-soft rounded-full bg-chart-red" />
            <span className="relative inline-flex size-2.5 rounded-full bg-chart-red ring-2 ring-card" />
          </span>
        )}
      </PopoverTrigger>
      <PopoverContent>
        <div className="flex items-center justify-between px-4 pb-2 pt-3">
          <h2 className="text-base font-bold">{t("notifications.title")}</h2>
          {alerts.length > 0 && <span className="rounded-full bg-ink px-2.5 py-1 text-xs font-bold text-primary">{alerts.length}</span>}
        </div>
        {alerts.length === 0 ? (
          <p className="px-4 pb-6 pt-2 text-sm text-muted">{t("notifications.empty")}</p>
        ) : (
          <ul className="flex flex-col">
            {alerts.map((a, i) => {
              const Icon = icons[a.kind];
              return (
                <li key={a.id} className="rise" style={riseStyle(i)}>
                  <Link href={a.href} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors hover:bg-subtle/60">
                    <span className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full ${tones[a.kind]}`}><Icon size={19} /></span>
                    <span className="min-w-0 text-sm leading-snug">
                      {t(`notifications.${a.kind}`, { name: a.name, amount: formatInr(a.amount ?? 0), days: a.days ?? 0 })}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </PopoverContent>
    </Popover>
  );
}
