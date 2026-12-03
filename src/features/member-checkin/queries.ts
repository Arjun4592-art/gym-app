import { getMemberContext } from "@/data/sample-member";

export async function getCheckinContext() {
  const ctx = getMemberContext();
  return { memberId: ctx.member.id, name: ctx.member.name, expired: ctx.status === "expired" || ctx.status === "paused" };
}
