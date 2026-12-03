"use client";

import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { toast } from "@/components/ui/toast";
import { ClockIcon } from "@/components/icons";
import { hourLabel, openHours } from "@/features/machines/load";
import { useT } from "@/lib/i18n/locale-provider";
import { useGymSettings } from "@/lib/stores/gym-settings";
import { slotActions, useSlotBookings } from "@/lib/stores/slot-bookings";

/** The member says when they plan to come today, so the owner can see which machines will be busy. */
export function GymTimePicker({ memberId }: { memberId: string }) {
  const t = useT();
  const settings = useGymSettings();
  const bookings = useSlotBookings();
  const hours = useMemo(() => openHours(settings.opens, settings.closes), [settings.opens, settings.closes]);
  const picked = bookings[memberId];
  return (
    <Card className="flex flex-col gap-3 ring-1 ring-ink/[0.04] sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-subtle/70"><ClockIcon size={22} /></span>
        <div>
          <label htmlFor="gym-time" className="text-base font-bold">{t("slotPicker.title")}</label>
          <p className="text-sm text-muted">{picked === undefined ? t("slotPicker.hint") : t("slotPicker.chosen", { hour: hourLabel(picked) })}</p>
        </div>
      </div>
      <div className="sm:w-48">
      <Select
        id="gym-time"
        value={picked === undefined ? "" : String(picked)}
        onChange={(e) => {
          if (e.target.value === "") {
            slotActions.clear(memberId);
            return;
          }
          slotActions.set(memberId, Number(e.target.value));
          toast(t("slotPicker.saved", { hour: hourLabel(Number(e.target.value)) }));
        }}
      >
        <option value="">{t("slotPicker.none")}</option>
        {hours.map((h) => <option key={h} value={h}>{hourLabel(h)}</option>)}
      </Select>
      </div>
    </Card>
  );
}
