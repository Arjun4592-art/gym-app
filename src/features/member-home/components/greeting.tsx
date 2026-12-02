"use client";

import { useSyncExternalStore } from "react";
import { useT } from "@/lib/i18n/locale-provider";

const subscribe = () => () => {};
const hourNow = () => new Date().getHours();

/** Greeting by local time of day. The server renders a neutral greeting, then the browser swaps in the right one. */
export function Greeting({ name }: { name: string }) {
  const t = useT();
  const hour = useSyncExternalStore(subscribe, hourNow, () => -1);
  const part = hour < 0 ? "generic" : hour < 12 ? "morning" : hour < 17 ? "afternoon" : "evening";
  const line = part === "morning" ? "lineMorning" : part === "afternoon" ? "lineAfternoon" : part === "evening" ? "lineEvening" : "lineGeneric";
  return (
    <div>
      <h1 className="text-[32px] font-bold leading-tight tracking-tight md:text-[40px]">{t(`memberHome.${part}`, { name })}</h1>
      <p className="mt-1 text-base text-muted">{t(`memberHome.${line}`)}</p>
    </div>
  );
}
