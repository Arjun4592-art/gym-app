import type { BodyPart, Machine } from "@/types/content";
import type { PlannedMember } from "./queries";

export type Load = {
  /** used[machineId][hour] = machines of that kind taken in that hour */
  used: Record<string, Record<number, number>>;
  people: Record<number, PlannedMember[]>;
  /** Body parts for which the gym has no machine at all, so nobody can be placed. */
  unserved: BodyPart[];
};

/**
 * Places every planned member on machines, hour by hour. For each body part a member trains,
 * the machine of that kind with the most room left is taken. Three parts at most per member.
 */
export function computeLoad(machines: Machine[], planned: PlannedMember[], hours: number[]): Load {
  const used: Load["used"] = Object.fromEntries(machines.map((m) => [m.id, Object.fromEntries(hours.map((h) => [h, 0]))]));
  const people: Load["people"] = Object.fromEntries(hours.map((h) => [h, [] as PlannedMember[]]));
  const unserved = new Set<BodyPart>();
  for (const member of planned) {
    if (!people[member.hour]) continue;
    people[member.hour].push(member);
    for (const part of [...new Set(member.parts)].slice(0, 3)) {
      const options = machines.filter((m) => m.bodyParts.includes(part));
      if (options.length === 0) {
        unserved.add(part);
        continue;
      }
      const pick = options.reduce((best, m) => (used[m.id][member.hour] / m.count < used[best.id][member.hour] / best.count ? m : best));
      used[pick.id][member.hour]++;
    }
  }
  return { used, people, unserved: [...unserved] };
}

/** Whole hours the gym is open, for example opens 05:30 and closes 22:00 gives 5 to 21. */
export function openHours(opens: string, closes: string) {
  const start = Math.floor(Number(opens.slice(0, 2)) || 5);
  const end = Math.ceil(Number(closes.slice(0, 2)) + (Number(closes.slice(3, 5)) > 0 ? 1 : 0)) || 22;
  const hours: number[] = [];
  for (let h = start; h < Math.max(end, start + 1); h++) hours.push(h);
  return hours;
}

export const hourLabel = (h: number) => `${h % 12 === 0 ? 12 : h % 12} ${h < 12 ? "am" : "pm"}`;
