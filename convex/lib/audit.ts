import type { MutationCtx } from "../_generated/server";
import type { Doc } from "../_generated/dataModel";

/** Écrit une ligne dans le journal d'audit. Ne jamais y mettre de secret. */
export async function logAudit(
  ctx: MutationCtx,
  actor: Doc<"users"> | null,
  action: string,
  targetType: string,
  targetId?: string,
  summary?: string,
): Promise<void> {
  await ctx.db.insert("auditLogs", {
    actorId: actor?._id,
    action,
    targetType,
    targetId,
    summary: summary?.slice(0, 300),
    at: Date.now(),
  });
}
