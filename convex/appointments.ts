import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listAppointments = query({
  args: {
    date: v.optional(v.string()),
    startDate: v.optional(v.string()),
    endDate: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    let appointments = await ctx.db.query("appointments").collect();

    if (args.date) {
      appointments = appointments.filter((a) => a.scheduledDate === args.date);
    }

    if (args.startDate && args.endDate) {
      appointments = appointments.filter(
        (a) =>
          a.scheduledDate >= args.startDate! &&
          a.scheduledDate <= args.endDate!
      );
    }

    // Fetch related data
    const enriched = await Promise.all(
      appointments.map(async (appt) => {
        const patient = await ctx.db.get(appt.patientId);
        const staff = await ctx.db.get(appt.staffId);
        return {
          ...appt,
          patientName: patient?.firstName + " " + patient?.lastName,
          staffName: staff ? "Dr. " + staff.specialty || "Staff" : "Unknown",
        };
      })
    );

    return enriched.sort(
      (a, b) =>
        a.scheduledDate.localeCompare(b.scheduledDate) ||
        a.scheduledTime.localeCompare(b.scheduledTime)
    );
  },
});

export const getAppointment = query({
  args: { id: v.id("appointments") },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    const appt = await ctx.db.get(args.id);
    if (!appt) return null;

    const patient = await ctx.db.get(appt.patientId);
    const staff = await ctx.db.get(appt.staffId);

    return { ...appt, patient, staff };
  },
});

export const createAppointment = mutation({
  args: {
    patientId: v.id("patients"),
    staffId: v.id("staff"),
    scheduledDate: v.string(),
    scheduledTime: v.string(),
    durationMinutes: v.number(),
    type: v.union(
      v.literal("consultation"),
      v.literal("checkup"),
      v.literal("followup"),
      v.literal("emergency")
    ),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Check role - only ADMIN and RECEPTIONIST can create
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (!staff || !["ADMIN", "RECEPTIONIST"].includes(staff.role)) {
      throw new Error("Unauthorized to create appointments");
    }

    return await ctx.db.insert("appointments", {
      ...args,
      status: "pending",
    });
  },
});

export const updateAppointmentStatus = mutation({
  args: {
    id: v.id("appointments"),
    status: v.union(
      v.literal("confirmed"),
      v.literal("pending"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Check role - only ADMIN can change status (for now)
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (!staff || staff.role !== "ADMIN") {
      throw new Error("Unauthorized to update appointment status");
    }

    return await ctx.db.patch(args.id, { status: args.status });
  },
});

export const deleteAppointment = mutation({
  args: { id: v.id("appointments") },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Only ADMIN can delete
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (!staff || staff.role !== "ADMIN") {
      throw new Error("Unauthorized to delete appointments");
    }

    await ctx.db.delete(args.id);
    return { success: true };
  },
});

export const getPatientAppointments = query({
  args: { patientId: v.id("patients") },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    return await ctx.db
      .query("appointments")
      .withIndex("by_patient", (q) => q.eq("patientId", args.patientId))
      .collect();
  },
});
