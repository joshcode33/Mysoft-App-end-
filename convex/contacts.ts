import { internalMutation, mutation, query } from "./_generated/server";
import { ConvexError, v } from "convex/values";
import { paginationOptsValidator } from "convex/server";
import { requirePermission } from "./lib/auth";
import { logAudit } from "./lib/audit";
import { consumeRateLimit } from "./lib/rateLimit";
import { scheduleNotification } from "./lib/notify";
import { contactStatusValidator } from "./lib/validators";
import { buildSearchText, clampText, normalizeContactInput } from "./lib/validation";

const HOUR = 60 * 60 * 1000;

/**
 * Formulaire public : aucun compte requis.
 * - validation stricte côté serveur (le navigateur n'est jamais cru)
 * - champ piège `website` (anti-robots) : s'il est rempli, on fait semblant de réussir
 * - limitation : 3 envois/heure par e-mail et 200/heure au total
 */
export const createContact = mutation({
  args: {
    name: v.string(),
    email: v.string(),
    phone: v.optional(v.string()),
    company: v.optional(v.string()),
    subject: v.string(),
    message: v.string(),
    website: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    if (args.website !== undefined && args.website.trim() !== "") return null;

    const data = normalizeContactInput(args);

    const okEmail = await consumeRateLimit(ctx, `contact:email:${data.email}`, 3, HOUR);
    const okGlobal = await consumeRateLimit(ctx, "contact:global", 200, HOUR);
    if (!okEmail || !okGlobal) {
      throw new ConvexError("Trop de demandes envoyées. Veuillez réessayer plus tard.");
    }

    const now = Date.now();
    const id = await ctx.db.insert("contacts", {
      ...data,
      status: "new",
      createdAt: now,
      updatedAt: now,
      search: buildSearchText(data),
    });
    await ctx.db.insert("contactEvents", { contactId: id, type: "created", at: now });

    await scheduleNotification(ctx, {
      kind: "contact.new",
      key: `contact:new:${id}`,
      subject: `[Mysoft] Nouvelle demande : ${data.subject}`,
      text: `De : ${data.name} <${data.email}>\nEntreprise : ${data.company ?? "-"}\nSujet : ${data.subject}\n\n${data.message}`,
    });
    return id;
  },
});

export const list = query({
  args: {
    status: v.optional(contactStatusValidator),
    includeArchived: v.optional(v.boolean()),
    subject: v.optional(v.string()),
    search: v.optional(v.string()),
    sort: v.optional(v.union(v.literal("asc"), v.literal("desc"))),
    paginationOpts: paginationOptsValidator,
  },
  handler: async (ctx, args) => {
    await requirePermission(ctx, "contacts.read");

    const term = args.search?.trim();
    const subject = args.subject;
    const status = args.status;

    const result = term
      ? await ctx.db
          .query("contacts")
          .withSearchIndex("search_contacts", (q) => {
            let s = q.search("search", term);
            if (status) s = s.eq("status", status);
            if (subject) s = s.eq("subject", subject);
            return s;
          })
          .paginate(args.paginationOpts)
      : await (() => {
          const base = status
            ? ctx.db
                .query("contacts")
                .withIndex("by_status_createdAt", (q) => q.eq("status", status))
            : ctx.db.query("contacts").withIndex("by_createdAt");
          let ordered = base.order(args.sort ?? "desc");
          if (subject) ordered = ordered.filter((q) => q.eq(q.field("subject"), subject));
          if (!status && !args.includeArchived) {
            ordered = ordered.filter((q) => q.neq(q.field("status"), "archived"));
          }
          return ordered.paginate(args.paginationOpts);
        })();

    return {
      ...result,
      page: result.page
        .filter((c) => term === undefined || args.includeArchived || status || c.status !== "archived")
        .map((c) => ({
          _id: c._id,
          name: c.name,
          email: c.email,
          company: c.company,
          subject: c.subject,
          status: c.status,
          createdAt: c.createdAt,
          assignedTo: c.assignedTo,
        })),
    };
  },
});

export const get = query({
  args: { id: v.id("contacts") },
  handler: async (ctx, args) => {
    await requirePermission(ctx, "contacts.read");
    const contact = await ctx.db.get(args.id);
    if (contact === null) return null;

    const [notes, events] = await Promise.all([
      ctx.db
        .query("contactNotes")
        .withIndex("by_contact", (q) => q.eq("contactId", args.id))
        .order("desc")
        .take(200),
      ctx.db
        .query("contactEvents")
        .withIndex("by_contact", (q) => q.eq("contactId", args.id))
        .order("desc")
        .take(200),
    ]);

    const names = new Map<string, string>();
    const nameOf = async (id: typeof contact.assignedTo) => {
      if (!id) return undefined;
      if (!names.has(id)) {
        const u = await ctx.db.get(id);
        names.set(id, u?.name ?? u?.email ?? "Utilisateur");
      }
      return names.get(id);
    };

    const { search: _search, ...rest } = contact;
    return {
      contact: { ...rest, assigneeName: await nameOf(contact.assignedTo) },
      notes: await Promise.all(
        notes.map(async (n) => ({ ...n, authorName: await nameOf(n.authorId) })),
      ),
      events: await Promise.all(
        events.map(async (e) => ({ ...e, actorName: await nameOf(e.actorId) })),
      ),
    };
  },
});

export const updateStatus = mutation({
  args: { id: v.id("contacts"), status: contactStatusValidator },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "contacts.write");
    const contact = await ctx.db.get(args.id);
    if (contact === null) throw new ConvexError("Demande introuvable.");
    if (contact.status === args.status) return null;

    const now = Date.now();
    await ctx.db.patch(args.id, { status: args.status, updatedAt: now });
    await ctx.db.insert("contactEvents", {
      contactId: args.id,
      actorId: actor._id,
      type: "status",
      from: contact.status,
      to: args.status,
      at: now,
    });
    await logAudit(ctx, actor, "contact.status", "contacts", args.id, `${contact.status} -> ${args.status}`);
    await scheduleNotification(ctx, {
      kind: "contact.status",
      key: `contact:status:${args.id}:${args.status}:${now}`,
      subject: `[Mysoft] Demande de ${contact.name} : statut ${args.status}`,
      text: `${actor.name ?? actor.email ?? "Un membre"} a changé le statut de la demande de ${contact.name} : ${contact.status} → ${args.status}.`,
    });
    return null;
  },
});

export const addNote = mutation({
  args: { id: v.id("contacts"), body: v.string() },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "contacts.write");
    const body = clampText("Note", args.body, 1, 2000);
    const contact = await ctx.db.get(args.id);
    if (contact === null) throw new ConvexError("Demande introuvable.");
    const now = Date.now();
    await ctx.db.insert("contactNotes", {
      contactId: args.id,
      authorId: actor._id,
      body,
      createdAt: now,
    });
    await ctx.db.insert("contactEvents", {
      contactId: args.id,
      actorId: actor._id,
      type: "note",
      at: now,
    });
    await ctx.db.patch(args.id, { updatedAt: now });
    return null;
  },
});

export const assign = mutation({
  args: { id: v.id("contacts"), assigneeId: v.union(v.id("users"), v.null()) },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "contacts.write");
    const contact = await ctx.db.get(args.id);
    if (contact === null) throw new ConvexError("Demande introuvable.");

    let label = "personne";
    if (args.assigneeId !== null) {
      const assignee = await ctx.db.get(args.assigneeId);
      if (
        assignee === null ||
        !assignee.active ||
        (assignee.role !== "admin" && assignee.role !== "sales")
      ) {
        throw new ConvexError("Cet utilisateur ne peut pas recevoir de demandes.");
      }
      label = assignee.name ?? assignee.email ?? "Utilisateur";
    }
    const now = Date.now();
    await ctx.db.patch(args.id, { assignedTo: args.assigneeId ?? undefined, updatedAt: now });
    await ctx.db.insert("contactEvents", {
      contactId: args.id,
      actorId: actor._id,
      type: "assigned",
      to: label,
      at: now,
    });
    await logAudit(ctx, actor, "contact.assign", "contacts", args.id, `-> ${label}`);
    return null;
  },
});

export const remove = mutation({
  args: { id: v.id("contacts") },
  handler: async (ctx, args) => {
    const actor = await requirePermission(ctx, "contacts.delete");
    const contact = await ctx.db.get(args.id);
    if (contact === null) throw new ConvexError("Demande introuvable.");
    for (const table of ["contactNotes", "contactEvents"] as const) {
      const rows = await ctx.db
        .query(table)
        .withIndex("by_contact", (q) => q.eq("contactId", args.id))
        .take(500);
      for (const row of rows) await ctx.db.delete(row._id);
    }
    await ctx.db.delete(args.id);
    await logAudit(ctx, actor, "contact.delete", "contacts", args.id);
    return null;
  },
});

/**
 * Maintenance (non destructive) : renseigne `search`/`updatedAt` sur les demandes
 * créées avant la mise à jour. À lancer une fois :
 *   npx convex run contacts:backfillSearch
 */
export const backfillSearch = internalMutation({
  args: {},
  handler: async (ctx) => {
    const rows = await ctx.db.query("contacts").take(1000);
    let updated = 0;
    for (const c of rows) {
      if (c.search === undefined || c.updatedAt === undefined) {
        await ctx.db.patch(c._id, {
          search: buildSearchText(c),
          updatedAt: c.updatedAt ?? c.createdAt,
        });
        updated++;
      }
    }
    return { updated };
  },
});
