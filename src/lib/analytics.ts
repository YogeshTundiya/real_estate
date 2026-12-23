export type AnalyticsEvent =
  | "project_view"
  | "configuration_select"
  | "brochure_request"
  | "cost_sheet_request"
  | "matchmaker_start"
  | "matchmaker_complete"
  | "whatsapp_click"
  | "site_visit_request"
  | "lead_submit"
  | "site_visit_confirmed";

/**
 * Privacy-safe analytics event abstraction.
 * Never pass PII (name, phone, email) into event payloads.
 */
export function trackEvent(
  event: AnalyticsEvent,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;
  const w = window as unknown as {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  };
  if (typeof w.gtag === "function") {
    w.gtag("event", event, params ?? {});
  } else if (Array.isArray(w.dataLayer)) {
    w.dataLayer.push({ event, ...(params ?? {}) });
  }
}

export function captureUtmAttribution(): {
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
} {
  if (typeof window === "undefined") return {};
  const sp = new URLSearchParams(window.location.search);
  return {
    utmSource: sp.get("utm_source") || undefined,
    utmMedium: sp.get("utm_medium") || undefined,
    utmCampaign: sp.get("utm_campaign") || undefined,
  };
}
