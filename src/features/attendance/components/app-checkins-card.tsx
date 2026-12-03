"use client";

import { useState } from "react";
import { Avatar } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { EmptyState } from "@/components/common/empty-state";
import { SectionCard } from "@/components/common/section-card";
import { CameraIcon } from "@/components/icons";
import { formatNumber } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import { useCheckIns } from "@/lib/stores/checkins";
import { useGymSettings } from "@/lib/stores/gym-settings";
import type { AppCheckIn } from "@/types/content";

const timeOf = (iso: string) => new Date(iso).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false });
const dayOf = (iso: string) => new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

/** Check-ins made from members' phones, each with the selfie and distance from the gym so the owner can spot a check-in from home. */
export function AppCheckinsCard() {
  const t = useT();
  const entries = useCheckIns();
  const settings = useGymSettings();
  const [open, setOpen] = useState<AppCheckIn | null>(null);
  const flagged = entries.filter((e) => e.insideArea === false || e.selfie === null || (settings.latitude !== null && e.distanceM === null)).length;

  return (
    <SectionCard
      title={t("attendance.proofs.title")}
      action={flagged > 0 ? <Badge tone="warning">{t("attendance.proofs.flagged", { count: flagged })}</Badge> : undefined}
    >
      <p className="-mt-2 mb-4 text-sm text-muted">{t("attendance.proofs.subtitle")}</p>
      {entries.length === 0 ? (
        <EmptyState icon={<CameraIcon size={32} />} title={t("attendance.proofs.empty")} hint={t("attendance.proofs.emptyHint")} />
      ) : (
        <ul className="max-h-[520px] divide-y divide-subtle overflow-y-auto">
          {entries.map((e) => {
            const noLocation = settings.latitude !== null && e.distanceM === null;
            const outside = e.insideArea === false;
            return (
              <li key={e.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                {e.selfie ? (
                  <button type="button" onClick={() => setOpen(e)} aria-label={t("attendance.proofs.openPhoto", { name: e.name })} className="size-14 shrink-0 overflow-hidden rounded-control">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={e.selfie} alt="" className="size-full object-cover" />
                  </button>
                ) : (
                  <Avatar name={e.name} size="lg" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{e.name}</p>
                  <p className="text-xs text-muted">{dayOf(e.at)}, {timeOf(e.at)}{e.distanceM !== null && ` · ${t("attendance.proofs.away", { metres: formatNumber(e.distanceM) })}`}</p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {outside && <Badge tone="danger">{t("attendance.proofs.outside")}</Badge>}
                    {noLocation && <Badge tone="warning">{t("attendance.proofs.noLocation")}</Badge>}
                    {e.selfie === null && <Badge tone="warning">{t("attendance.proofs.noPhoto")}</Badge>}
                    {!outside && !noLocation && e.selfie !== null && <Badge tone="success">{t("attendance.proofs.ok")}</Badge>}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      <Dialog open={open !== null} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent closeLabel={t("common.close")}>
          <DialogTitle className="pr-10 text-xl font-bold">{open?.name}</DialogTitle>
          <DialogDescription className="mt-1 text-sm text-muted">{open && `${dayOf(open.at)}, ${timeOf(open.at)}`}</DialogDescription>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {open?.selfie && <img src={open.selfie} alt={t("attendance.proofs.photoAlt", { name: open.name })} className="mt-4 w-full rounded-control" />}
        </DialogContent>
      </Dialog>
    </SectionCard>
  );
}
