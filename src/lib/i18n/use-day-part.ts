"use client";

import { useSyncExternalStore } from "react";

export type DayPart = "morning" | "afternoon" | "evening" | "neutral";

const noop = () => () => {};

function read(): DayPart {
  const hour = new Date().getHours();
  if (hour < 12) return "morning";
  if (hour < 17) return "afternoon";
  return "evening";
}

/** Time-of-day label. Returns "neutral" while rendering on the server so pages stay prerenderable. */
export function useDayPart(): DayPart {
  return useSyncExternalStore(noop, read, () => "neutral");
}
