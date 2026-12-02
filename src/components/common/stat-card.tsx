import { Card } from "@/components/ui/card";
import { Sparkline } from "@/components/charts";
import { TrendDownIcon, TrendUpIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { AnimatedNumber } from "./animated-number";

type StatCardProps = {
  label: string;
  value: number;
  format?: "number" | "inr";
  hint?: string;
  icon: React.ReactNode;
  /** Icon chip colours come from tokens, never from hex. */
  iconClassName?: string;
  /** Seven or more points for the trend line */
  spark?: number[];
  /** Change in percent. Positive is shown with an up arrow. */
  delta?: number;
  /** Whether a rise is good news (false for things like pending fees). */
  upIsGood?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Icon and trend badge share the top row, so neither can be squeezed by a long label.
 * The label then gets the full width, followed by the number, a hint and the sparkline.
 */
export function StatCard({ label, value, format, hint, icon, iconClassName, spark, delta, upIsGood = true, className, style }: StatCardProps) {
  const good = delta === undefined ? true : (delta >= 0) === upIsGood;
  return (
    <Card
      style={style}
      className={cn("rise lift @container flex min-w-0 flex-col gap-4 overflow-hidden p-5 ring-1 ring-ink/[0.04]", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-subtle/70", iconClassName)}>{icon}</span>
        {delta !== undefined && delta !== 0 && (
          <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold", good ? "bg-success-bg text-success" : "bg-danger-bg text-danger")}>
            {delta > 0 ? <TrendUpIcon size={13} strokeWidth={2.4} /> : <TrendDownIcon size={13} strokeWidth={2.4} />}
            {Math.abs(delta)}%
          </span>
        )}
      </div>
      <div className="min-w-0">
        <p className="min-h-10 text-sm font-medium leading-5 text-muted @[240px]:min-h-0">{label}</p>
        <p className="mt-1 text-[34px] font-bold leading-none tracking-tight">
          <AnimatedNumber value={value} format={format} />
        </p>
        {hint && <p className="mt-2 text-xs font-medium leading-4 text-muted">{hint}</p>}
      </div>
      {spark && (
        <Sparkline
          values={spark}
          className={cn("-mx-1 mt-auto w-[calc(100%+8px)]", good ? "text-success" : "text-danger")}
          strokeClassName={good ? "stroke-success" : "stroke-danger"}
        />
      )}
    </Card>
  );
}
