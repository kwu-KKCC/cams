"use client";

import { useMockStaff } from "@/hooks/useMockData";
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

export default function SchedulePage() {
  const staff = useMockStaff();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">📆 Staff Schedule</h1>
        <p className="text-gray-600 mt-1">View staff availability</p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Mon-Fri</TableHead>
              <TableHead>Sat-Sun</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {staff.map((member: any) => (
              <TableRow key={member._id}>
                <TableCell className="font-semibold">
                  {member.userName}
                </TableCell>
                <TableCell>{member.role}</TableCell>
                <TableCell>{member.monFriHours}</TableCell>
                <TableCell>{member.satSunHours}</TableCell>
                <TableCell>
                  <Badge variant={member.isAvailable ? "default" : "secondary"}>
                    {member.isAvailable ? "✓ Available" : "⏸ On Leave"}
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
