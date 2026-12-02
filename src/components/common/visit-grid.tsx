"use client";

import { CheckIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";

type VisitGridProps = {
  /** First day of the month, YYYY-MM-01 */
  monthStart: string;
  daysInMonth: number;
  /** Day of month treated as today */
  today: number;
  visits: number[];
  showLegend?: boolean;
  className?: string;
};

const weekdayFmt = new Intl.DateTimeFormat("en-IN", { weekday: "narrow", timeZone: "UTC" });
const weekdayLong = new Intl.DateTimeFormat("en-IN", { weekday: "long", timeZone: "UTC" });
const monthFmt = new Intl.DateTimeFormat("en-IN", { month: "long", year: "numeric", timeZone: "UTC" });

/**
 * Compact month grid. Consecutive visit days join into one band, so streaks are easy to spot,
 * and a visit is always marked by fill and number colour, not colour alone.
 */
export function VisitGrid({ monthStart, daysInMonth, today, visits, showLegend = true, className }: VisitGridProps) {
  const t = useT();
  const first = new Date(`${monthStart}T00:00:00Z`);
  const offset = first.getUTCDay();
  const visited = new Set(visits.filter((d) => d <= today));
  const labels = Array.from({ length: 7 }, (_, i) => weekdayFmt.format(new Date(Date.UTC(2023, 0, 1 + i))));
  const cells: (number | null)[] = [...Array(offset).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];
  const iso = (d: number) => `${monthStart.slice(0, 8)}${String(d).padStart(2, "0")}`;

  return (
    <div className={className}>
      <div className="grid max-w-[392px] grid-cols-7 text-center" role="grid" aria-label={monthFmt.format(first)}>
        {labels.map((l, i) => (
          <span key={i} className="pb-2 text-xs font-semibold text-muted">{l}</span>
        ))}
        {cells.map((day, i) => {
          if (day === null) return <span key={`e${i}`} />;
          const col = (offset + day - 1) % 7;
          const hit = visited.has(day);
          const joinsLeft = hit && col > 0 && visited.has(day - 1);
          const joinsRight = hit && col < 6 && visited.has(day + 1);
          const isToday = day === today;
          return (
            <div
              key={day}
              role="gridcell"
              title={`${weekdayLong.format(new Date(`${iso(day)}T00:00:00Z`))} ${day}${hit ? `, ${t("member.attendance.legendIn")}` : ""}`}
              aria-label={hit ? `${day}, ${t("member.attendance.legendIn")}` : String(day)}
              className="rise relative aspect-square"
              style={{ animationDelay: `${day * 16}ms` }}
            >
              {/* Background layer: reaches the cell edge on joined sides, so a streak reads as one band. */}
              {(hit || day <= today) && (
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-y-[3px] transition-colors duration-200",
                    hit ? "bg-ink" : "bg-subtle/60",
                    joinsLeft ? "-left-px rounded-l-none" : "left-[3px] rounded-l-2xl",
                    joinsRight ? "-right-px rounded-r-none" : "right-[3px] rounded-r-2xl",
                  )}
                />
              )}
              {isToday && <span aria-hidden="true" className="absolute inset-[1px] rounded-[18px] border-2 border-ink" />}
              <span className={cn("relative flex size-full items-center justify-center text-[13px] font-semibold", hit ? "text-primary" : day > today ? "text-muted/50" : "text-muted")}>
                {isToday && hit ? <CheckIcon size={16} strokeWidth={3} /> : day}
              </span>
            </div>
          );
        })}
      </div>
      {showLegend && (
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted">
          <span className="flex items-center gap-2"><span className="h-3 w-5 rounded-md bg-ink" />{t("member.attendance.legendIn")}</span>
          <span className="flex items-center gap-2"><span className="size-3 rounded-md bg-subtle" />{t("member.attendance.legendMissed")}</span>
          <span className="flex items-center gap-2"><span className="size-3 rounded-md ring-2 ring-ink" />{t("member.attendance.legendToday")}</span>
        </div>
      )}
    </div>
  );
}
