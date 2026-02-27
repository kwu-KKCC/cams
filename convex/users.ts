import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get current user with their staff profile
export const getCurrentUser = query({
  args: {},
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) return null;

    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    return {
      id: user.subject,
      email: user.email,
      name: user.name,
      role: staff?.role || "RECEPTIONIST",
    };
  },
});

// Get a staff member's role
export const getUserRole = query({
  args: { userId: v.string() },
  handler: async (ctx, { userId }) => {
    const staff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .first();

    return staff?.role || null;
  },
});

// Create a staff profile for a user (admin only)
export const createStaffProfile = mutation({
  args: {
    userId: v.string(),
    role: v.union(
      v.literal("ADMIN"),
      v.literal("DOCTOR"),
      v.literal("RECEPTIONIST")
    ),
    specialty: v.optional(v.string()),
    monFriHours: v.string(),
    satSunHours: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // Check if user is admin
    const adminStaff = await ctx.db
      .query("staff")
      .withIndex("by_user", (q) => q.eq("userId", user.subject))
      .first();

    if (adminStaff?.role !== "ADMIN") {
      throw new Error("Only admins can create staff profiles");
    }

    return await ctx.db.insert("staff", {
      userId: args.userId,
      role: args.role,
      specialty: args.specialty,
      monFriHours: args.monFriHours,
      satSunHours: args.satSunHours,
      isAvailable: true,
    });
  },
});

// Seed data (for testing)
export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    // This would normally be called via a server action or endpoint
    // For now, it's just a placeholder
    return "Seed function ready to be called";
  },
});
