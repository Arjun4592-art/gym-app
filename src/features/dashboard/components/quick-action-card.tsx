import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRightIcon } from "@/components/icons";
import { cn } from "@/lib/cn";

const cardVariants = cva(
  "rise group relative flex min-h-[200px] flex-col justify-between overflow-hidden rounded-panel p-6 transition-transform duration-300 hover:-translate-y-1 active:scale-[0.98]",
  {
    variants: {
      tone: {
        lime: "bg-primary text-on-primary",
        light: "bg-card text-foreground",
        dark: "on-dark bg-ink text-on-dark",
      },
    },
  },
);

const arrowTone = { lime: "bg-card text-foreground", light: "bg-primary text-on-primary", dark: "bg-primary text-on-primary" };
const markTone = { lime: "text-on-primary/15", light: "text-foreground/[0.07]", dark: "text-on-dark/10" };
const descTone = { lime: "text-on-primary/75", light: "text-muted", dark: "text-on-dark-muted" };

type QuickActionCardProps = VariantProps<typeof cardVariants> & {
  href: string;
  title: string;
  description: string;
  /** Large outline icon cropped into the corner. Decorative only. */
  mark: React.ReactNode;
};

/** Activity card from the reference: big title, round arrow button, and a cropped icon mark. */
export function QuickActionCard({ href, title, description, mark, tone = "light" }: QuickActionCardProps) {
  const key = tone ?? "light";
  return (
    <Link href={href} className={cardVariants({ tone })}>
      <span aria-hidden="true" className={cn("pointer-events-none absolute -bottom-6 -right-6", markTone[key])}>
        {mark}
      </span>
      <div className="relative">
        <h3 className="max-w-[9ch] text-balance text-[26px] font-bold leading-[1.08] tracking-tight">{title}</h3>
        <p className={cn("mt-2 max-w-[22ch] text-sm", descTone[key])}>{description}</p>
      </div>
      <span
        className={cn(
          "relative mt-6 inline-flex size-12 items-center justify-center rounded-full transition-transform duration-300 group-hover:translate-x-1",
          arrowTone[key],
        )}
      >
        <ArrowRightIcon size={22} />
      </span>
    </Link>
  );
}
