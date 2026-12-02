import { OwnerShell } from "@/components/layouts/owner-shell";
import { sampleOwner } from "@/data/sample-gym";
import { getNotifications } from "@/features/dashboard";
import { getMemberSearchIndex } from "@/features/members";

export default async function OwnerLayout({ children }: LayoutProps<"/owner">) {
  const [alerts, searchIndex] = await Promise.all([getNotifications(), getMemberSearchIndex()]);
  return (
    <OwnerShell owner={sampleOwner} alerts={alerts} searchIndex={searchIndex}>
      {children}
    </OwnerShell>
  );
}
