"use client";

import { useState } from "react";
import { useMockAppointments } from "@/hooks/useMockData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

const STATUS_COLORS: Record<string, { bg: string; text: string }> = {
  confirmed: { bg: "bg-green-100", text: "text-green-800" },
  pending: { bg: "bg-yellow-100", text: "text-yellow-800" },
  completed: { bg: "bg-blue-100", text: "text-blue-800" },
  cancelled: { bg: "bg-red-100", text: "text-red-800" },
};

export default function AppointmentsPage() {
  const [viewMode, setViewMode] = useState("daily");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );

  const appointments = useMockAppointments(
    viewMode === "daily" ? { date: selectedDate } : {}
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">📅 Appointments</h1>
        <p className="text-gray-600 mt-1">Manage clinic appointments</p>
      </div>

      <Card className="p-4">
        <div className="flex gap-4 items-center flex-wrap">
          <Button
            variant={viewMode === "daily" ? "default" : "outline"}
            onClick={() => setViewMode("daily")}
          >
            Daily
          </Button>
          <Button
            variant={viewMode === "weekly" ? "default" : "outline"}
            onClick={() => setViewMode("weekly")}
          >
            Weekly
          </Button>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="border rounded px-3 py-1"
          />
          <Button
            variant="outline"
            onClick={() =>
              setSelectedDate(new Date().toISOString().split("T")[0])
            }
          >
            Today
          </Button>
        </div>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Time</TableHead>
              <TableHead>Patient</TableHead>
              <TableHead>Staff</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {appointments.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-gray-500">
                  No appointments found
                </TableCell>
              </TableRow>
            ) : (
              appointments.map((appt: any) => (
                <TableRow key={appt._id}>
                  <TableCell>
                    <div className="font-semibold">{appt.scheduledTime}</div>
                    <div className="text-sm text-gray-500">
                      {appt.scheduledDate}
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">
                    {appt.patientName}
                  </TableCell>
                  <TableCell>{appt.staffName}</TableCell>
                  <TableCell>{appt.type}</TableCell>
                  <TableCell>
                    <Badge className={STATUS_COLORS[appt.status]?.bg || "bg-gray-100"}>
                      <span className={STATUS_COLORS[appt.status]?.text || ""}>
                        {appt.status}
                      </span>
                    </Badge>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
