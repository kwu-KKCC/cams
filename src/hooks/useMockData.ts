"use client";

import {
  mockAppointments,
  mockPatients,
  mockStaff,
  mockInvoices,
  mockCurrentUser,
} from "@/lib/mock-data";

/**
 * Hook that provides mock data when Convex is not available
 * Used for local development before Convex auth is complete
 */
export function useMockAppointments(args?: any) {
  // Filter by date if provided
  if (args?.date) {
    return mockAppointments.filter((a) => a.scheduledDate === args.date);
  }

  return mockAppointments;
}

export function useMockPatients() {
  return mockPatients;
}

export function useMockStaff() {
  return mockStaff;
}

export function useMockInvoices(args?: any) {
  if (args?.paid !== undefined) {
    return mockInvoices.filter((i) => i.paid === args.paid);
  }
  return mockInvoices;
}

export function useMockBillingSummary() {
  const total = mockInvoices.reduce((sum, inv) => sum + inv.amountUSD, 0);
  const paid = mockInvoices
    .filter((inv) => inv.paid)
    .reduce((sum, inv) => sum + inv.amountUSD, 0);

  return {
    total,
    paid,
    unpaid: total - paid,
    invoiceCount: mockInvoices.length,
    paidCount: mockInvoices.filter((i) => i.paid).length,
    unpaidCount: mockInvoices.filter((i) => !i.paid).length,
  };
}

export function useMockCurrentUser() {
  return mockCurrentUser;
}
