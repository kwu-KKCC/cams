"use client";

import { useMockInvoices, useMockBillingSummary } from "@/hooks/useMockData";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function BillingPage() {
  const invoices = useMockInvoices();
  const summary = useMockBillingSummary();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">💳 Billing</h1>
        <p className="text-gray-600 mt-1">Manage invoices and payments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4">
          <p className="text-gray-600 text-sm">Total</p>
          <p className="text-2xl font-bold">${summary.total.toFixed(2)}</p>
        </Card>
        <Card className="p-4 bg-green-50">
          <p className="text-green-700 text-sm font-medium">Paid</p>
          <p className="text-2xl font-bold text-green-700">
            ${summary.paid.toFixed(2)}
          </p>
        </Card>
        <Card className="p-4 bg-red-50">
          <p className="text-red-700 text-sm font-medium">Unpaid</p>
          <p className="text-2xl font-bold text-red-700">
            ${summary.unpaid.toFixed(2)}
          </p>
        </Card>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Date</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {invoices.map((invoice: any) => (
              <TableRow key={invoice._id}>
                <TableCell>{invoice.invoiceDate}</TableCell>
                <TableCell className="font-medium">
                  {invoice.patientName}
                </TableCell>
                <TableCell>{invoice.service}</TableCell>
                <TableCell>${invoice.amountUSD.toFixed(2)}</TableCell>
                <TableCell>
                  <Badge variant={invoice.paid ? "default" : "secondary"}>
                    {invoice.paid ? "✓ Paid" : "⏳ Unpaid"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
