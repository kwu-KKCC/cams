"use client";

import { useState } from "react";
import { useMockPatients } from "@/hooks/useMockData";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

export default function PatientsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const allPatients = useMockPatients();

  const displayPatients = allPatients.filter(
    (p) =>
      p.firstName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.lastName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.mrn.includes(searchQuery) ||
      p.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">👥 Patients</h1>
        <p className="text-gray-600 mt-1">Manage patient records</p>
      </div>

      <Card className="p-4">
        <Input
          placeholder="Search patients by name, MRN, or email..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="max-w-md"
        />
      </Card>

      {displayPatients.length === 0 ? (
        <Card className="p-8 text-center text-gray-500">
          {searchQuery ? "No patients found." : "No patients available."}
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {displayPatients.map((patient: any) => (
            <Card key={patient._id} className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-lg">
                    {patient.firstName} {patient.lastName}
                  </h3>
                  <p className="text-sm text-gray-600">MRN: {patient.mrn}</p>
                </div>
                <Badge variant="secondary">{patient.gender}</Badge>
              </div>

              <div className="space-y-2 text-sm text-gray-700">
                <div>📞 {patient.phone || "N/A"}</div>
                <div>📧 {patient.email || "N/A"}</div>
                <div>🎂 {patient.dateOfBirth}</div>
              </div>

              {patient.notes && (
                <div className="mt-3 p-2 bg-yellow-50 text-yellow-800 text-sm rounded">
                  ⚠️ {patient.notes}
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
