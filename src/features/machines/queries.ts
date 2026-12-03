import { members, statusOf } from "@/data/sample-db";
import { sampleMemberId } from "@/data/sample-gym-extras";
import type { BodyPart } from "@/types/content";

/** A member expected at the gym today, the hour they plan to come, and the body parts they will train. */
export type PlannedMember = { id: string; name: string; hour: number; parts: BodyPart[] };

const popularHours = [6, 6, 7, 7, 7, 8, 8, 9, 10, 12, 16, 17, 17, 18, 18, 18, 19, 19, 19, 20, 20, 21];
const partSets: BodyPart[][] = [["chest", "triceps", "shoulders"], ["back", "biceps"], ["legs", "core"], ["fullBody"], ["cardio", "core"], ["chest", "back"]];

const hash = (text: string) => [...text].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

/**
 * Sample data. A real version reads each member's slot and today's workout day from the database.
 * The member who is signed in on the phone side can change their own hour, and the owner page merges that in.
 */
export async function getMachinePlan(): Promise<{ planned: PlannedMember[]; memberId: string; memberParts: BodyPart[] }> {
  const planned = members
    .filter((m) => m.visits.includes(28) && !["expired", "paused"].includes(statusOf(m).status))
    .map((m) => ({ id: m.id, name: m.name, hour: popularHours[hash(m.id) % popularHours.length], parts: partSets[hash(`${m.id}-d28`) % partSets.length] }));
  const me = planned.find((p) => p.id === sampleMemberId);
  return { planned, memberId: sampleMemberId, memberParts: me?.parts ?? partSets[0] };
}
