import type { MutationCtx } from "../_generated/server";
import { internal } from "../_generated/api";

/**
 * Planifie l'envoi d'une notification e-mail (exécutée hors transaction).
 * `key` sert d'anti-doublon : la même clé n'est jamais envoyée deux fois.
 */
export async function scheduleNotification(
  ctx: MutationCtx,
  n: { kind: string; key: string; subject: string; text: string },
): Promise<void> {
  await ctx.scheduler.runAfter(0, internal.notifications.send, { ...n, attempt: 1 });
}
