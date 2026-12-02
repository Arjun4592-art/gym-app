import { getMemberQuickView } from "@/features/members";

/** Serves the side panel. Swap the query for a real, permission-checked one when Supabase is connected. */
export async function GET(_request: Request, ctx: RouteContext<"/api/owner/members/[id]">) {
  const { id } = await ctx.params;
  const member = await getMemberQuickView(id);
  if (!member) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json(member);
}
