"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useT } from "@/lib/i18n/locale-provider";

type Props = { overview: React.ReactNode; payments: React.ReactNode; attendance: React.ReactNode };

/** Tab shell only. The page fills each slot, so features stay independent of each other. */
export function MemberTabs({ overview, payments, attendance }: Props) {
  const t = useT();
  return (
    <Tabs defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">{t("member.tabs.overview")}</TabsTrigger>
        <TabsTrigger value="payments">{t("member.tabs.payments")}</TabsTrigger>
        <TabsTrigger value="attendance">{t("member.tabs.attendance")}</TabsTrigger>
      </TabsList>
      <TabsContent value="overview">{overview}</TabsContent>
      <TabsContent value="payments">{payments}</TabsContent>
      <TabsContent value="attendance">{attendance}</TabsContent>
    </Tabs>
  );
}
