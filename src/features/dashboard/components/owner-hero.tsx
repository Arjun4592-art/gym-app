"use client";

import { AnimatedNumber } from "@/components/common/animated-number";
import { HeroCard } from "@/components/common/hero-card";
import { RingGauge } from "@/components/common/ring-gauge";
import { formatInr } from "@/lib/format";
import { useT } from "@/lib/i18n/locale-provider";
import type { DashboardData } from "../queries";

type OwnerHeroProps = {
  collected: number;
  newMembers: number;
  pendingAmount: number;
  pendingCount: number;
  rings: DashboardData["hero"]["rings"];
};

export function OwnerHero({ collected, newMembers, pendingAmount, pendingCount, rings }: OwnerHeroProps) {
  const t = useT();
  return (
    <HeroCard
      summary={t("dashboard.hero.summary", { count: newMembers })}
      eyebrow={t("dashboard.hero.label")}
      value={<AnimatedNumber value={collected} format="inr" />}
      detail={t("dashboard.hero.pending", { amount: formatInr(pendingAmount), count: pendingCount })}
      rings={
        <>
          <RingGauge value={rings.active} label={t("dashboard.hero.ringActive")} strokeClassName="stroke-primary" />
          <RingGauge value={rings.fees} label={t("dashboard.hero.ringFees")} strokeClassName="stroke-chart-yellow" />
          <RingGauge value={rings.present} label={t("dashboard.hero.ringPresent")} strokeClassName="stroke-chart-orange" />
        </>
      }
    />
  );
}
