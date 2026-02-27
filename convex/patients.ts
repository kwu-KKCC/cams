import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

export const listPatients = query({
  args: {},
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    return await ctx.db.query("patients").collect();
  },
});

export const searchPatients = query({
  args: { query: v.string() },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    const patients = await ctx.db.query("patients").collect();

    const searchTerm = args.query.toLowerCase();
    return patients.filter(
      (p) =>
        p.firstName.toLowerCase().includes(searchTerm) ||
        p.lastName.toLowerCase().includes(searchTerm) ||
        p.mrn.includes(searchTerm) ||
        (p.email && p.email.toLowerCase().includes(searchTerm)) ||
        (p.phone && p.phone.includes(searchTerm))
    );
  },
});

export const getPatient = query({
  args: { id: v.id("patients") },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    const patient = await ctx.db.get(args.id);
    if (!patient) return null;

    // Get patient's appointments
    const appointments = await ctx.db
      .query("appointments")
      .withIndex("by_patient", (q) => q.eq("patientId", args.id))
      .collect();

    return { ...patient, appointments };
  },
});

export const createPatient = mutation({
  args: {
    mrn: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    dateOfBirth: v.string(),
    gender: v.union(
      v.literal("male"),
      v.literal("female"),
      v.literal("other")
    ),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Check if user is ADMIN or DOCTOR
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (!staff || !["ADMIN", "DOCTOR"].includes(staff.role)) {
      throw new Error("Unauthorized to create patients");
    }

    return await ctx.db.insert("patients", {
      ...args,
      isActive: true,
    });
  },
});

export const updatePatient = mutation({
  args: {
    id: v.id("patients"),
    firstName: v.optional(v.string()),
    lastName: v.optional(v.string()),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Check if user is ADMIN or DOCTOR
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (!staff || !["ADMIN", "DOCTOR"].includes(staff.role)) {
      throw new Error("Unauthorized to update patients");
    }

    const { id, ...updateData } = args;
    return await ctx.db.patch(id, updateData);
  },
});

export const deletePatient = mutation({
  args: { id: v.id("patients") },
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
      throw new Error("Unauthorized to delete patients");
    }

    await ctx.db.delete(args.id);
    return { success: true };
  },
});
