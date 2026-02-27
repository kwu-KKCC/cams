import { query } from "./_generated/server";
import { v } from "convex/values";

export const listStaff = query({
  args: {},
  handler: async (ctx) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    const staff = await ctx.db.query("staff").collect();

    // Enrich with user info
    const enriched = await Promise.all(
      staff.map(async (s) => {
        const user = await ctx.db.get(s.userId);
        return {
          ...s,
          userName: user?.name || "Unknown",
          userEmail: user?.email || "",
        };
      })
    );

    return enriched;
  },
});

export const getStaffSchedule = query({
  args: {
    staffId: v.id("staff"),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    // For now, return staff info without schedule slots
    // Schedule slots would be a separate table in a full implementation
    const staff = await ctx.db.get(args.staffId);
    return staff;
  },
});

export const getAvailableStaff = query({
  args: {
    date: v.string(),
  },
  handler: async (ctx, args) => {
    const user = await ctx.auth.getUserIdentity();
    if (!user) {
      throw new Error("Unauthorized");
    }

    const staff = await ctx.db
      .query("staff")
      .filter((q) => q.eq(q.field("isAvailable"), true))
      .collect();

    return staff;
  },
});
