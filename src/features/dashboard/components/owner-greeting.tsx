"use client";

import { useT } from "@/lib/i18n/locale-provider";
import { useDayPart } from "@/lib/i18n/use-day-part";

export function OwnerGreeting({ firstName, gymName }: { firstName: string; gymName: string }) {
  const t = useT();
  const part = useDayPart();
  return (
    <div className="min-w-0">
      <h1 className="text-[28px] font-bold leading-tight tracking-tight md:text-[40px] md:leading-[1.15]">
        {t(`dashboard.greeting.${part}`, { name: firstName })}
      </h1>
      <p className="mt-1 text-base text-muted">{t("dashboard.subtitle", { gym: gymName })}</p>
    </div>
  );
}
