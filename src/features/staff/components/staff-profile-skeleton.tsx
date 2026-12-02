import { Skeleton } from "@/components/ui/skeleton";

export function StaffProfileSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <Skeleton className="h-[188px] w-full rounded-panel md:h-[168px]" />
      <Skeleton className="h-12 w-80" />
      <div className="grid gap-4 md:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-72 rounded-panel" />)}
      </div>
    </div>
  );
}
