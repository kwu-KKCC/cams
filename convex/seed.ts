import { mutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Seed function to create initial admin user and data
 *
 * Call this ONCE after Convex is running:
 * npx convex run seed
 */
export const seedAdminUser = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if admin already exists
    const existingAdmin = await ctx.db
      .query("users")
      .filter((q) => q.eq(q.field("email"), "admin@clinic.com"))
      .first();

    if (existingAdmin) {
      return { success: false, message: "Admin user already exists" };
    }

    // Create admin user (password needs to be hashed by Convex Auth)
    // For now, this creates a user that can be logged in via Convex dashboard
    const adminUser = await ctx.db.insert("users", {
      email: "admin@clinic.com",
      name: "Admin User",
      emailIsVerified: true,
      // Note: password should be set via Convex Auth UI or API
    });

    // Create staff profile for admin
    const adminStaff = await ctx.db.insert("staff", {
      userId: adminUser,
      role: "ADMIN",
      specialty: "Administration",
      monFriHours: "08:00-18:00",
      satSunHours: "-",
      isAvailable: true,
    });

    // Create sample patients
    const patients = [
      {
        mrn: "MRN-00001",
        firstName: "Tanaka",
        lastName: "Yuki",
        dateOfBirth: "1985-03-15",
        gender: "female" as const,
        phone: "090-1234-5678",
        email: "tanaka@email.com",
        notes: "Allergic to penicillin",
        isActive: true,
      },
      {
        mrn: "MRN-00002",
        firstName: "Wang",
        lastName: "Lei",
        dateOfBirth: "1990-07-22",
        gender: "male" as const,
        phone: "080-9876-5432",
        email: "wang@email.com",
        notes: "Diabetes Type 2",
        isActive: true,
      },
      {
        mrn: "MRN-00003",
        firstName: "Smith",
        lastName: "John",
        dateOfBirth: "1978-11-08",
        gender: "male" as const,
        phone: "070-5555-1234",
        email: "smith@email.com",
        notes: "Regular check-ups",
        isActive: true,
      },
    ];

    const patientIds: any[] = [];
    for (const patient of patients) {
      const id = await ctx.db.insert("patients", patient);
      patientIds.push(id);
    }

    return {
      success: true,
      message: "Seed data created successfully",
      adminUserId: adminUser,
      adminStaffId: adminStaff,
      patientCount: patientIds.length,
    };
  },
});

/**
 * Alternative: Call this if you need to create a staff member for a user
 */
export const createStaffMember = mutation({
  args: {
    userId: v.string(),
    role: v.union(v.literal("ADMIN"), v.literal("DOCTOR"), v.literal("RECEPTIONIST")),
    specialty: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const staff = await ctx.db.insert("staff", {
      userId: args.userId,
      role: args.role,
      specialty: args.specialty,
      monFriHours: "08:00-17:00",
      satSunHours: "09:00-13:00",
      isAvailable: true,
    });

    return { success: true, staffId: staff };
  },
});
