import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";
import { SALES_REPS } from "@/lib/types";
import { getServerAdminSession } from "@/lib/admin-auth";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await readStore();
  const leads = store.leads;
  const visits = store.visits;

  const totalEnquiries = leads.length;
  const newEnquiries = leads.filter((l) => l.status === "New").length;
  const qualifiedLeads = leads.filter((l) =>
    [
      "Qualified",
      "Visit Requested",
      "Visit Scheduled",
      "Visit Completed",
      "Negotiation",
      "Booked",
    ].includes(l.status)
  ).length;
  const visitRequests = visits.filter((v) => v.status === "Requested").length;
  const confirmedVisits = visits.filter(
    (v) => v.status === "Confirmed" || v.status === "Completed"
  ).length;
  const bookings = leads.filter((l) => l.status === "Booked").length;
  const conversionRate =
    totalEnquiries > 0 ? Math.round((bookings / totalEnquiries) * 100) : 0;

  const sourceMap = new Map<string, number>();
  const configMap = new Map<string, number>();
  const statusMap = new Map<string, number>();
  for (const lead of leads) {
    sourceMap.set(lead.source, (sourceMap.get(lead.source) ?? 0) + 1);
    const cfg = lead.configuration || "Unspecified";
    configMap.set(cfg, (configMap.get(cfg) ?? 0) + 1);
    statusMap.set(lead.status, (statusMap.get(lead.status) ?? 0) + 1);
  }

  const sources = Array.from(sourceMap.entries()).map(([name, count]) => ({
    name,
    count,
  }));
  const configurations = Array.from(configMap.entries()).map(
    ([name, count]) => ({ name, count })
  );
  const statusDistribution = Array.from(statusMap.entries()).map(
    ([name, count]) => ({ name, count })
  );

  const repPerformance = SALES_REPS.filter((r) => r !== "Unassigned").map(
    (rep) => {
      const owned = leads.filter((l) => l.assignedRep === rep);
      return {
        rep,
        total: owned.length,
        highPriority: owned.filter((l) => l.priority === "High").length,
        booked: owned.filter((l) => l.status === "Booked").length,
      };
    }
  );

  return NextResponse.json({
    session,
    whatsappConfigured: Boolean(
      process.env.WHATSAPP_API_TOKEN && process.env.WHATSAPP_PHONE_NUMBER_ID
    ),
    metrics: {
      totalEnquiries,
      newEnquiries,
      qualifiedLeads,
      visitRequests,
      confirmedVisits,
      bookings,
      conversionRate,
    },
    sources,
    configurations,
    statusDistribution,
    repPerformance,
    leads: store.leads,
    visits: store.visits,
    inventory: store.inventory,
    documents: store.documents,
    whatsappLogs: store.whatsappLogs,
  });
}
