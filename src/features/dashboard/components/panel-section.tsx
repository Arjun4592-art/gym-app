import Link from "next/link";
import { cn } from "@/lib/cn";

type PanelSectionProps = {
  title: string;
  seeAllHref?: string;
  seeAllLabel?: string;
  empty?: string;
  isEmpty?: boolean;
  children: React.ReactNode;
  className?: string;
};

export function PanelSection({ title, seeAllHref, seeAllLabel, empty, isEmpty, children, className }: PanelSectionProps) {
  return (
    <section className={cn("py-6 first:pt-0 last:pb-0", className)}>
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        {seeAllHref && seeAllLabel && (
          <Link href={seeAllHref} className="rounded-full px-2 py-1 text-xs font-semibold text-muted transition-colors hover:text-foreground">
            {seeAllLabel}
          </Link>
        )}
      </div>
      {isEmpty ? <p className="rounded-2xl bg-subtle/50 px-4 py-6 text-center text-sm text-muted">{empty}</p> : <ul className="flex flex-col">{children}</ul>}
    </section>
  );
}
