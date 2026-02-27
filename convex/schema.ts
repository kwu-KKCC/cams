import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,

  patients: defineTable({
    mrn: v.string(),
    firstName: v.string(),
    lastName: v.string(),
    dateOfBirth: v.string(),
    gender: v.union(v.literal("male"), v.literal("female"), v.literal("other")),
    phone: v.optional(v.string()),
    email: v.optional(v.string()),
    notes: v.optional(v.string()),
    isActive: v.boolean(),
  })
    .index("by_mrn", ["mrn"])
    .index("by_name", ["lastName", "firstName"]),

  staff: defineTable({
    userId: v.id("users"),
    role: v.union(v.literal("ADMIN"), v.literal("DOCTOR"), v.literal("RECEPTIONIST")),
    specialty: v.optional(v.string()),
    monFriHours: v.string(),
    satSunHours: v.string(),
    isAvailable: v.boolean(),
  }).index("by_user", ["userId"]),

  appointments: defineTable({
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
    status: v.union(
      v.literal("confirmed"),
      v.literal("pending"),
      v.literal("completed"),
      v.literal("cancelled")
    ),
    notes: v.optional(v.string()),
  })
    .index("by_date", ["scheduledDate"])
    .index("by_patient", ["patientId"])
    .index("by_staff", ["staffId"]),

  invoices: defineTable({
    appointmentId: v.id("appointments"),
    patientId: v.id("patients"),
    amountUSD: v.number(),
    currency: v.union(v.literal("USD"), v.literal("JPY"), v.literal("CNY")),
    service: v.string(),
    paid: v.boolean(),
    invoiceDate: v.string(),
  })
    .index("by_patient", ["patientId"])
    .index("by_paid", ["paid"]),
});
