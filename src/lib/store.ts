import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";
import {
  INITIAL_DEMO_LEADS,
  INITIAL_DEMO_VISITS,
  INITIAL_DEMO_WHATSAPP_LOGS,
  INITIAL_DOCUMENTS,
  PRAYAG_CONFIGURATIONS,
} from "@/data/prayag-elysium";
import type {
  DatabaseState,
  LeadRecord,
  SiteVisitRecord,
  UnitStatus,
  VisitStatus,
} from "./types";
import type { LeadSubmissionInput } from "./validation";
import { normalizeIndianPhone } from "./utils";
import { calculateLeadScore, pickNextSalesRep } from "./lead-engine";
import { dispatchWhatsAppTemplate } from "./whatsapp";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "eternal-realty-v2-db.json");

function createSeedState(): DatabaseState {
  return {
    leads: INITIAL_DEMO_LEADS,
    visits: INITIAL_DEMO_VISITS,
    whatsappLogs: INITIAL_DEMO_WHATSAPP_LOGS,
    inventory: PRAYAG_CONFIGURATIONS,
    documents: INITIAL_DOCUMENTS,
  };
}

let memoryFallback: DatabaseState | null = null;

export async function readStore(): Promise<DatabaseState> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as DatabaseState;
    if (parsed && Array.isArray(parsed.leads) && Array.isArray(parsed.inventory)) {
      memoryFallback = parsed;
      return parsed;
    }
  } catch {
    // Seed cleanly on first read
  }
  const initial = memoryFallback ?? createSeedState();
  memoryFallback = initial;
  await writeStore(initial);
  return initial;
}

export async function writeStore(state: DatabaseState): Promise<void> {
  memoryFallback = state;
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(state, null, 2), "utf8");
  } catch {
    // Read-only fallback
  }
}

export async function createLeadFromSubmission(input: LeadSubmissionInput): Promise<{
  lead: LeadRecord;
  visit?: SiteVisitRecord;
  duplicateDetected: boolean;
}> {
  const store = await readStore();
  const normalizedPhone = normalizeIndianPhone(input.mobile);
  const now = new Date().toISOString();

  const existingDuplicate = store.leads.find(
    (item) => normalizeIndianPhone(item.mobile) === normalizedPhone
  );

  const { score, priority, reasons } = calculateLeadScore({
    source: input.source,
    configuration: input.configuration,
    budgetRange: input.budgetRange,
  });

  const assignedRep = existingDuplicate?.assignedRep ?? pickNextSalesRep(store.leads);
  const leadId = `lead-${randomUUID().slice(0, 8)}`;

  const initialStatus =
    input.source === "Site Visit Request" ? "Visit Requested" : "New";

  const lead: LeadRecord = {
    id: leadId,
    fullName: input.fullName,
    mobile: normalizedPhone,
    email: input.email || undefined,
    interestedProperty: input.interestedProperty || "Prayag Elysium",
    configuration: input.configuration || undefined,
    budgetRange: input.budgetRange || undefined,
    purchasePurpose: input.purchasePurpose || undefined,
    timeline: input.timeline || undefined,
    source: input.source,
    status: initialStatus,
    priority,
    score,
    scoreReasons: reasons,
    notes: input.notes || "",
    possibleDuplicate: Boolean(existingDuplicate),
    consentWhatsApp: input.consentWhatsApp,
    consentTerms: input.consentTerms,
    consentRecordedAt: now,
    assignedRep,
    activities: [
      {
        id: `act-${randomUUID().slice(0, 8)}`,
        type: "ENQUIRY",
        description: `${input.source} submitted${
          input.configuration ? ` for ${input.configuration}` : ""
        }.${existingDuplicate ? " Possible duplicate mobile flagged." : ""}`,
        actor: "Web Portal",
        createdAt: now,
      },
      {
        id: `act-${randomUUID().slice(0, 8)}`,
        type: "ASSIGNMENT",
        description: `Assigned to ${assignedRep} (priority: ${priority}, score: ${score}).`,
        actor: "Lead Engine",
        createdAt: now,
      },
    ],
    createdAt: now,
    updatedAt: now,
  };

  let createdVisit: SiteVisitRecord | undefined;
  if (input.source === "Site Visit Request" && input.requestedDate && input.timeSlot) {
    createdVisit = {
      id: `visit-${randomUUID().slice(0, 8)}`,
      leadId: lead.id,
      fullName: lead.fullName,
      mobile: lead.mobile,
      configuration: lead.configuration,
      requestedDate: input.requestedDate,
      timeSlot: input.timeSlot,
      status: "Requested",
      assignedRep,
      outcomeNotes: "Awaiting confirmation from sales desk.",
      createdAt: now,
      updatedAt: now,
    };
    store.visits.unshift(createdVisit);
  }

  const templateMap: Record<
    LeadSubmissionInput["source"],
    Parameters<typeof dispatchWhatsAppTemplate>[0]["template"]
  > = {
    "Homepage Enquiry": "enquiry_ack",
    "Project Enquiry": "enquiry_ack",
    "Brochure Request": "brochure_delivery",
    "Cost Sheet Request": "cost_sheet_request_ack",
    "Property Matchmaker": "enquiry_ack",
    "Site Visit Request": "site_visit_requested",
    "WhatsApp Click": "enquiry_ack",
    "Contact Form": "enquiry_ack",
    "Configuration Enquiry": "enquiry_ack",
  };

  const waLog = await dispatchWhatsAppTemplate({
    leadId: lead.id,
    mobile: normalizedPhone,
    template: templateMap[input.source],
    summary: `Acknowledgement for ${input.source}${
      input.configuration ? ` (${input.configuration})` : ""
    }.`,
    consentWhatsApp: input.consentWhatsApp,
  });

  lead.activities.push({
    id: `act-${randomUUID().slice(0, 8)}`,
    type: "WHATSAPP",
    description: `WhatsApp ${waLog.template}: ${waLog.status}.`,
    actor: "Automation",
    createdAt: now,
  });

  store.leads.unshift(lead);
  store.whatsappLogs.unshift(waLog);
  await writeStore(store);

  return {
    lead,
    visit: createdVisit,
    duplicateDetected: Boolean(existingDuplicate),
  };
}

export async function updateLead(
  id: string,
  patch: {
    status?: LeadRecord["status"];
    assignedRep?: string;
    notes?: string;
    followUpAt?: string | null;
    newNote?: string;
  }
): Promise<LeadRecord | null> {
  const store = await readStore();
  const lead = store.leads.find((item) => item.id === id);
  if (!lead) return null;

  const now = new Date().toISOString();

  if (patch.status && patch.status !== lead.status) {
    lead.activities.unshift({
      id: `act-${randomUUID().slice(0, 8)}`,
      type: "STATUS_CHANGE",
      description: `Status updated from ${lead.status} to ${patch.status}.`,
      actor: "Admin Console",
      createdAt: now,
    });
    lead.status = patch.status;
  }

  if (patch.assignedRep && patch.assignedRep !== lead.assignedRep) {
    lead.activities.unshift({
      id: `act-${randomUUID().slice(0, 8)}`,
      type: "ASSIGNMENT",
      description: `Reassigned from ${lead.assignedRep} to ${patch.assignedRep}.`,
      actor: "Admin Console",
      createdAt: now,
    });
    lead.assignedRep = patch.assignedRep;
  }

  if (typeof patch.notes === "string") lead.notes = patch.notes;
  if (patch.followUpAt !== undefined) lead.followUpAt = patch.followUpAt || undefined;

  if (patch.newNote && patch.newNote.trim()) {
    lead.activities.unshift({
      id: `act-${randomUUID().slice(0, 8)}`,
      type: "NOTE",
      description: patch.newNote.trim(),
      actor: "Sales Advisor",
      createdAt: now,
    });
  }

  lead.updatedAt = now;
  await writeStore(store);
  return lead;
}

export async function updateVisit(
  id: string,
  patch: {
    status?: VisitStatus;
    requestedDate?: string;
    timeSlot?: string;
    assignedRep?: string;
    outcomeNotes?: string;
  }
): Promise<SiteVisitRecord | null> {
  const store = await readStore();
  const visit = store.visits.find((v) => v.id === id);
  if (!visit) return null;
  const now = new Date().toISOString();

  if (patch.status) visit.status = patch.status;
  if (patch.requestedDate) visit.requestedDate = patch.requestedDate;
  if (patch.timeSlot) visit.timeSlot = patch.timeSlot;
  if (patch.assignedRep) visit.assignedRep = patch.assignedRep;
  if (typeof patch.outcomeNotes === "string") visit.outcomeNotes = patch.outcomeNotes;
  visit.updatedAt = now;

  const lead = store.leads.find((l) => l.id === visit.leadId);
  if (lead && patch.status) {
    if (patch.status === "Confirmed") {
      lead.status = "Visit Scheduled";
      lead.activities.unshift({
        id: `act-${randomUUID().slice(0, 8)}`,
        type: "VISIT",
        description: `Site visit confirmed for ${visit.requestedDate} (${visit.timeSlot}).`,
        actor: "Sales Desk",
        createdAt: now,
      });
    } else if (patch.status === "Completed") {
      lead.status = "Visit Completed";
      lead.activities.unshift({
        id: `act-${randomUUID().slice(0, 8)}`,
        type: "VISIT",
        description: `Site visit completed. ${visit.outcomeNotes || ""}`.trim(),
        actor: "Sales Desk",
        createdAt: now,
      });
    }
    lead.updatedAt = now;
  }

  await writeStore(store);
  return visit;
}

export async function updateInventoryUnit(
  id: string,
  patch: { status?: UnitStatus; priceLabel?: string }
) {
  const store = await readStore();
  const unit = store.inventory.find((u) => u.id === id);
  if (!unit) return null;
  if (patch.status) unit.status = patch.status;
  if (patch.priceLabel) unit.priceLabel = patch.priceLabel;
  await writeStore(store);
  return unit;
}
