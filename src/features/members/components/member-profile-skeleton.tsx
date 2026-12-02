import { Skeleton } from "@/components/ui/skeleton";

/** Shown while a member profile loads: same shape as the real page, so nothing jumps. */
export function MemberProfileSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <Skeleton className="h-[188px] w-full rounded-panel md:h-[168px]" />
      <Skeleton className="h-11 w-72 rounded-full" />
      <div className="grid gap-4 md:gap-6 lg:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-60 rounded-panel" />)}
      </div>
    </div>
  );
}
