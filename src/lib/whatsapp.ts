import { randomUUID } from "crypto";
import type { WhatsAppLogRecord } from "./types";

interface SendTemplateParams {
  leadId?: string;
  mobile: string;
  template:
    | "enquiry_ack"
    | "brochure_delivery"
    | "cost_sheet_request_ack"
    | "site_visit_requested"
    | "site_visit_confirmed"
    | "follow_up_reminder";
  summary: string;
  consentWhatsApp: boolean;
}

/**
 * Meta WhatsApp Business Cloud API adapter.
 * Never pretends a real message was sent when credentials are missing.
 */
export async function dispatchWhatsAppTemplate(
  params: SendTemplateParams
): Promise<WhatsAppLogRecord> {
  const now = new Date().toISOString();

  if (!params.consentWhatsApp) {
    return {
      id: `wa-${randomUUID().slice(0, 8)}`,
      leadId: params.leadId,
      mobile: params.mobile,
      template: params.template,
      summary: "Skipped — customer did not opt in to WhatsApp communication.",
      status: "Opted Out",
      createdAt: now,
    };
  }

  const token = process.env.WHATSAPP_API_TOKEN;
  const phoneId = process.env.WHATSAPP_PHONE_NUMBER_ID;

  if (token && phoneId) {
    try {
      const response = await fetch(
        `https://graph.facebook.com/v21.0/${phoneId}/messages`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            messaging_product: "whatsapp",
            to: `91${params.mobile}`,
            type: "template",
            template: {
              name: params.template,
              language: { code: "en" },
            },
          }),
        }
      );

      if (response.ok) {
        return {
          id: `wa-${randomUUID().slice(0, 8)}`,
          leadId: params.leadId,
          mobile: params.mobile,
          template: params.template,
          summary: params.summary,
          status: "Sent",
          createdAt: now,
        };
      }
    } catch {
      // Fall through to honest failure status
    }
    return {
      id: `wa-${randomUUID().slice(0, 8)}`,
      leadId: params.leadId,
      mobile: params.mobile,
      template: params.template,
      summary: `${params.summary} (Meta API dispatch failed — retry required.)`,
      status: "Failed",
      createdAt: now,
    };
  }

  return {
    id: `wa-${randomUUID().slice(0, 8)}`,
    leadId: params.leadId,
    mobile: params.mobile,
    template: params.template,
    summary: `DEMO LOG (credentials not configured) — ${params.summary}`,
    status: "Logged (Demo)",
    createdAt: now,
  };
}
