import type { DashboardData } from "../queries";
import { ExpiringSoonList } from "./expiring-soon-list";
import { PendingFeesList } from "./pending-fees-list";
import { TodayAttendanceCard } from "./today-attendance-card";

/** Right-hand panel from the reference: three short lists, separated by light dividers. */
export function OwnerSidePanel({ data }: { data: Pick<DashboardData, "today" | "expiring" | "pending"> }) {
  return (
    <aside className="divide-y divide-subtle rounded-shell bg-card p-6 xl:sticky xl:top-6">
      <TodayAttendanceCard today={data.today} />
      <ExpiringSoonList expiring={data.expiring} />
      <PendingFeesList pending={data.pending} />
    </aside>
  );
}
