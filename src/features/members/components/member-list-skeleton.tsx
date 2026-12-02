import { Skeleton } from "@/components/ui/skeleton";

export function MemberListSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <Skeleton className="h-12 w-full max-w-md" />
      <div className="flex gap-2">
        {Array.from({ length: 5 }, (_, i) => <Skeleton key={i} className="h-10 w-28 rounded-full" />)}
      </div>
      <div className="rounded-shell bg-card p-4 md:p-6">
        {Array.from({ length: 7 }, (_, i) => (
          <div key={i} className="flex items-center gap-4 py-3">
            <Skeleton className="size-11 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-40" />
              <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="hidden h-6 w-24 rounded-full md:block" />
          </div>
        ))}
      </div>
    </div>
  );
}
