import { Card } from "@/components/ui/card";
import { cn } from "@/lib/cn";

type HeroCardProps = {
  eyebrow: string;
  value: React.ReactNode;
  summary: string;
  detail?: string;
  /** Up to three RingGauge elements */
  rings?: React.ReactNode;
  className?: string;
};

/** Dark overview card from the reference: one big number, a line of context, and up to three rings. */
export function HeroCard({ eyebrow, value, summary, detail, rings, className }: HeroCardProps) {
  return (
    <div className="@container">
    <Card tone="dark" className={cn("relative flex flex-col justify-between gap-8 overflow-hidden p-6 @2xl:flex-row @2xl:items-end @2xl:p-8", className)}>
      <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-24 -top-28 size-[380px] rounded-full bg-primary/25 blur-[90px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/3 size-[260px] rounded-full bg-chart-yellow/10 blur-[90px]" />
      <div className="relative">
        <p className="text-sm font-medium text-on-dark-muted">{summary}</p>
        <p className="mt-6 text-base font-medium text-on-dark-muted">{eyebrow}</p>
        <p className="mt-1 text-[40px] font-bold leading-[1.05] tracking-tight @2xl:text-[56px]">{value}</p>
        {detail && <p className="mt-3 text-sm text-on-dark-muted">{detail}</p>}
      </div>
      {rings && <div className="relative flex items-start justify-between gap-2 @2xl:justify-end @2xl:gap-8">{rings}</div>}
    </Card>
    </div>
  );
}
