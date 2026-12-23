export type LeadStatus =
  | "New"
  | "Contacted"
  | "Qualified"
  | "Visit Requested"
  | "Visit Scheduled"
  | "Visit Completed"
  | "Negotiation"
  | "Booked"
  | "Lost"
  | "Nurture";

export type LeadPriority = "High" | "Medium" | "Low";

export type LeadSource =
  | "Homepage Enquiry"
  | "Project Enquiry"
  | "Brochure Request"
  | "Cost Sheet Request"
  | "Property Matchmaker"
  | "Site Visit Request"
  | "WhatsApp Click"
  | "Contact Form"
  | "Configuration Enquiry";

export type VisitStatus =
  | "Requested"
  | "Confirmed"
  | "Rescheduled"
  | "Completed"
  | "Cancelled";

export type UnitStatus = "Enquire" | "Available" | "Limited" | "Reserved" | "Sold";

export type PropertyCategory = "Residential" | "Commercial";

export interface LeadActivity {
  id: string;
  type: "ENQUIRY" | "STATUS_CHANGE" | "NOTE" | "VISIT" | "WHATSAPP" | "DOCUMENT" | "ASSIGNMENT";
  description: string;
  actor: string;
  createdAt: string;
}

export interface LeadRecord {
  id: string;
  fullName: string;
  mobile: string;
  email?: string;
  interestedProperty: string;
  configuration?: string;
  budgetRange?: string;
  purchasePurpose?: string;
  timeline?: string;
  source: LeadSource;
  status: LeadStatus;
  priority: LeadPriority;
  score: number;
  scoreReasons: string[];
  notes: string;
  followUpAt?: string;
  possibleDuplicate: boolean;
  consentWhatsApp: boolean;
  consentTerms: boolean;
  consentRecordedAt: string;
  assignedRep: string;
  isDemo?: boolean;
  activities: LeadActivity[];
  createdAt: string;
  updatedAt: string;
}

export interface SiteVisitRecord {
  id: string;
  leadId: string;
  fullName: string;
  mobile: string;
  configuration?: string;
  requestedDate: string;
  timeSlot: string;
  status: VisitStatus;
  assignedRep: string;
  outcomeNotes: string;
  isDemo?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface WhatsAppLogRecord {
  id: string;
  leadId?: string;
  mobile: string;
  template: string;
  summary: string;
  status: "Logged (Demo)" | "Sent" | "Delivered" | "Opted Out" | "Failed";
  createdAt: string;
}

export interface InventoryUnit {
  id: string;
  code: string;
  name: string;
  category: PropertyCategory;
  configuration: "1 BHK" | "2 BHK" | "3 BHK" | "Commercial Shop";
  areaLabel: string; // e.g. "Shared on enquiry" until verified
  floorLabel: string; // e.g. "Shared on enquiry" until verified
  priceLabel: string; // Always verified / "On Request" until officially approved
  status: UnitStatus;
  description: string;
  enquiryHighlights: string[];
  image: string;
}

export interface DocumentRecord {
  id: string;
  title: string;
  kind: "Brochure" | "Cost Sheet" | "Floor Plan" | "RERA";
  configuration: string;
  status: "Approved" | "Pending Upload";
  updatedAt: string;
}

export interface DatabaseState {
  leads: LeadRecord[];
  visits: SiteVisitRecord[];
  whatsappLogs: WhatsAppLogRecord[];
  inventory: InventoryUnit[];
  documents: DocumentRecord[];
}

export const LEAD_STATUSES: LeadStatus[] = [
  "New",
  "Contacted",
  "Qualified",
  "Visit Requested",
  "Visit Scheduled",
  "Visit Completed",
  "Negotiation",
  "Booked",
  "Lost",
  "Nurture",
];

export const SALES_REPS = [
  "Unassigned",
  "Sales Desk A",
  "Sales Desk B",
];

export const VISIT_TIME_SLOTS = [
  "10:00 AM – 11:00 AM IST",
  "11:30 AM – 12:30 PM IST",
  "02:30 PM – 03:30 PM IST",
  "04:00 PM – 05:00 PM IST",
  "05:30 PM – 06:30 PM IST",
];
