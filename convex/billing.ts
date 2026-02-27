import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listInvoices = query({
  args: {
    patientId: v.optional(v.id("patients")),
    paid: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    let invoices = await ctx.db.query("invoices").collect();

    if (args.patientId) {
      invoices = invoices.filter((i) => i.patientId === args.patientId);
    }

    if (args.paid !== undefined) {
      invoices = invoices.filter((i) => i.paid === args.paid);
    }

    // Enrich with patient info
    const enriched = await Promise.all(
      invoices.map(async (inv) => {
        const patient = await ctx.db.get(inv.patientId);
        const appointment = await ctx.db.get(inv.appointmentId);
        return {
          ...inv,
          patientName: patient
            ? patient.firstName + " " + patient.lastName
            : "Unknown",
          appointmentDate: appointment?.scheduledDate,
        };
      })
    );

    return enriched;
  },
});

export const getBillingSummary = query({
  args: {
    patientId: v.optional(v.id("patients")),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    let invoices = await ctx.db.query("invoices").collect();

    if (args.patientId) {
      invoices = invoices.filter((i) => i.patientId === args.patientId);
    }

    const total = invoices.reduce((sum, inv) => sum + inv.amountUSD, 0);
    const paid = invoices
      .filter((inv) => inv.paid)
      .reduce((sum, inv) => sum + inv.amountUSD, 0);
    const unpaid = total - paid;

    return {
      total,
      paid,
      unpaid,
      invoiceCount: invoices.length,
      paidCount: invoices.filter((i) => i.paid).length,
      unpaidCount: invoices.filter((i) => !i.paid).length,
    };
  },
});

export const createInvoice = mutation({
  args: {
    appointmentId: v.id("appointments"),
    patientId: v.id("patients"),
    amountUSD: v.number(),
    currency: v.union(v.literal("USD"), v.literal("JPY"), v.literal("CNY")),
    service: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Check role - only ADMIN and RECEPTIONIST can create invoices
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (!staff || !["ADMIN", "RECEPTIONIST"].includes(staff.role)) {
      throw new Error("Unauthorized to create invoices");
    }

    return await ctx.db.insert("invoices", {
      ...args,
      paid: false,
      invoiceDate: new Date().toISOString().split("T")[0],
    });
  },
});

export const toggleInvoicePaid = mutation({
  args: {
    id: v.id("invoices"),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Check role - only ADMIN and RECEPTIONIST can mark as paid
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (!staff || !["ADMIN", "RECEPTIONIST"].includes(staff.role)) {
      throw new Error("Unauthorized to update invoice status");
    }

    const invoice = await ctx.db.get(args.id);
    if (!invoice) {
      throw new Error("Invoice not found");
    }

    return await ctx.db.patch(args.id, { paid: !invoice.paid });
  },
});
