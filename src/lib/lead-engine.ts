import {
  SALES_REPS,
  type LeadPriority,
  type LeadRecord,
  type LeadSource,
} from "./types";

/**
 * Configurable transparent lead scoring rules matching the Eternal Realty spec:
 * - Site visit request: +35
 * - Cost sheet request: +25
 * - Budget provided: +15
 * - Configuration selected: +10
 * - Brochure request: +5
 * - WhatsApp reply: +10
 */
export const LEAD_SCORE_RULES = {
  siteVisitRequest: 35,
  costSheetRequest: 25,
  budgetProvided: 15,
  configurationSelected: 10,
  brochureRequest: 5,
  whatsAppReply: 10,
} as const;

export interface ScoreResult {
  score: number;
  priority: LeadPriority;
  reasons: string[];
}

export function calculateLeadScore(input: {
  source: LeadSource;
  configuration?: string;
  budgetRange?: string;
  hasWhatsAppReply?: boolean;
}): ScoreResult {
  let score = 0;
  const reasons: string[] = [];

  if (input.source === "Site Visit Request") {
    score += LEAD_SCORE_RULES.siteVisitRequest;
    reasons.push(`Site visit request (+${LEAD_SCORE_RULES.siteVisitRequest})`);
  } else if (input.source === "Cost Sheet Request") {
    score += LEAD_SCORE_RULES.costSheetRequest;
    reasons.push(`Cost sheet request (+${LEAD_SCORE_RULES.costSheetRequest})`);
  } else if (input.source === "Brochure Request") {
    score += LEAD_SCORE_RULES.brochureRequest;
    reasons.push(`Brochure request (+${LEAD_SCORE_RULES.brochureRequest})`);
  }

  if (input.budgetRange && input.budgetRange.trim().length > 0) {
    score += LEAD_SCORE_RULES.budgetProvided;
    reasons.push(`Budget provided (+${LEAD_SCORE_RULES.budgetProvided})`);
  }

  if (input.configuration && input.configuration.trim().length > 0) {
    score += LEAD_SCORE_RULES.configurationSelected;
    reasons.push(`Configuration selected (+${LEAD_SCORE_RULES.configurationSelected})`);
  }

  if (input.hasWhatsAppReply) {
    score += LEAD_SCORE_RULES.whatsAppReply;
    reasons.push(`WhatsApp reply (+${LEAD_SCORE_RULES.whatsAppReply})`);
  }

  let priority: LeadPriority = "Low";
  if (score >= 50) {
    priority = "High";
  } else if (score >= 25) {
    priority = "Medium";
  }

  return { score, priority, reasons };
}

export function pickNextSalesRep(existingLeads: LeadRecord[]): string {
  const desks = SALES_REPS.filter((r) => r !== "Unassigned");
  const counts = new Map<string, number>();
  for (const rep of desks) counts.set(rep, 0);
  for (const lead of existingLeads) {
    if (lead.status !== "Lost" && lead.status !== "Booked" && counts.has(lead.assignedRep)) {
      counts.set(lead.assignedRep, (counts.get(lead.assignedRep) ?? 0) + 1);
    }
  }
  return desks.reduce((best, rep) =>
    (counts.get(rep) ?? 0) < (counts.get(best) ?? 0) ? rep : best
  );
}
