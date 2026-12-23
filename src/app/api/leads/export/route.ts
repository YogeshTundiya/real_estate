import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";
import { canExportLeads, getServerAdminSession } from "@/lib/admin-auth";

function escapeCsv(value: string | number | boolean | undefined): string {
  const s = String(value ?? "");
  if (s.includes(",") || s.includes('"') || s.includes("\n")) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canExportLeads(session.role)) {
    return NextResponse.json(
      { error: "Insufficient role permissions to export leads CSV." },
      { status: 403 }
    );
  }

  const store = await readStore();
  const headers = [
    "ID",
    "Full Name",
    "Mobile",
    "Email",
    "Property",
    "Configuration",
    "Budget",
    "Purpose",
    "Timeline",
    "Source",
    "Status",
    "Priority",
    "Score",
    "Assigned Rep",
    "WhatsApp Consent",
    "Possible Duplicate",
    "Demo Record",
    "Created At",
  ];

  const rows = store.leads.map((l) =>
    [
      l.id,
      l.fullName,
      l.mobile,
      l.email ?? "",
      l.interestedProperty,
      l.configuration ?? "",
      l.budgetRange ?? "",
      l.purchasePurpose ?? "",
      l.timeline ?? "",
      l.source,
      l.status,
      l.priority,
      l.score,
      l.assignedRep,
      l.consentWhatsApp ? "Yes" : "No",
      l.possibleDuplicate ? "Yes" : "No",
      l.isDemo ? "Yes" : "No",
      l.createdAt,
    ]
      .map(escapeCsv)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="eternal-realty-leads.csv"',
    },
  });
}
