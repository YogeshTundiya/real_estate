"use client";

import { useState } from "react";
import { CalendarDays, CheckCircle2, Clock } from "lucide-react";
import { VISIT_TIME_SLOTS } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";

const CONFIG_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "Commercial Shop"];

export function SiteVisitForm() {
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [configuration, setConfiguration] = useState("2 BHK");
  const [requestedDate, setRequestedDate] = useState(tomorrow);
  const [timeSlot, setTimeSlot] = useState(VISIT_TIME_SLOTS[1]);
  const [notes, setNotes] = useState("");
  const [consentWhatsApp, setConsentWhatsApp] = useState(false);
  const [consentTerms, setConsentTerms] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    requestedDate: string;
    timeSlot: string;
    status: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          mobile,
          email,
          configuration,
          notes,
          source: "Site Visit Request",
          requestedDate,
          timeSlot,
          consentWhatsApp,
          consentTerms,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please verify your details.");
      } else {
        trackEvent("site_visit_request", { configuration });
        trackEvent("lead_submit", { source: "Site Visit Request" });
        setResult({
          requestedDate,
          timeSlot,
          status: data.visit?.status || "Requested",
        });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E7E5E0] p-8 sm:p-12 space-y-6">
        <CheckCircle2 className="w-9 h-9 text-[#191919]" />
        <div className="space-y-2">
          <h2 className="font-display text-3xl tracking-[-0.025em]">
            Site Visit Request Logged
          </h2>
          <p className="text-[#454545] text-sm leading-relaxed max-w-lg">
            Current appointment state:{" "}
            <strong className="text-[#191919]">{result.status}</strong> (not yet
            confirmed). Our Bhavnagar sales desk will contact you to confirm
            this slot.
          </p>
        </div>
        <div className="inline-flex flex-wrap gap-6 border-t border-b border-[#E7E5E0] py-4 text-xs tabular-nums">
          <span className="inline-flex items-center gap-2">
            <CalendarDays className="w-4 h-4 text-[#A88964]" />
            {result.requestedDate}
          </span>
          <span className="inline-flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#A88964]" />
            {result.timeSlot}
          </span>
        </div>
        <div>
          <button
            type="button"
            onClick={() => setResult(null)}
            className="text-xs uppercase tracking-[0.1em] underline underline-offset-4 cursor-pointer"
          >
            Submit another date request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#FFFFFF] border border-[#E7E5E0] p-6 sm:p-10 space-y-6"
    >
      <input
        type="text"
        tabIndex={-1}
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        className="sr-only"
        aria-hidden="true"
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="visit-name"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Full Name *
          </label>
          <input
            id="visit-name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm focus:border-[#191919] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="visit-mobile"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="visit-mobile"
            required
            type="tel"
            inputMode="numeric"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="98797 00900"
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm tabular-nums focus:border-[#191919] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="visit-date"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Preferred Date *
          </label>
          <input
            id="visit-date"
            type="date"
            required
            min={tomorrow}
            value={requestedDate}
            onChange={(e) => setRequestedDate(e.target.value)}
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm tabular-nums focus:border-[#191919] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="visit-email"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Email (Optional)
          </label>
          <input
            id="visit-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm focus:border-[#191919] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <span className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-3">
          Preferred Time Slot (Asia/Kolkata) *
        </span>
        <div className="flex flex-wrap gap-2">
          {VISIT_TIME_SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setTimeSlot(slot)}
              className={`px-4 py-2.5 text-xs border cursor-pointer tabular-nums transition-colors ${
                timeSlot === slot
                  ? "bg-[#191919] text-[#FFFFFF] border-[#191919]"
                  : "bg-[#F5F4F0] border-[#E7E5E0] hover:border-[#191919]"
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-3">
          Interested Configuration
        </span>
        <div className="flex flex-wrap gap-2">
          {CONFIG_OPTIONS.map((cfg) => (
            <button
              key={cfg}
              type="button"
              onClick={() => setConfiguration(cfg)}
              className={`px-4 py-2 text-xs border cursor-pointer transition-colors ${
                configuration === cfg
                  ? "bg-[#191919] text-[#FFFFFF] border-[#191919]"
                  : "bg-[#F5F4F0] border-[#E7E5E0] hover:border-[#191919]"
              }`}
            >
              {cfg}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="visit-notes"
          className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
        >
          Additional Message (Optional)
        </label>
        <input
          id="visit-notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any specific question for the site team..."
          className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm focus:border-[#191919] focus:outline-none"
        />
      </div>

      <div className="space-y-2.5 pt-2 border-t border-[#E7E5E0]">
        <label className="flex items-start gap-2.5 text-xs text-[#454545] cursor-pointer">
          <input
            type="checkbox"
            checked={consentWhatsApp}
            onChange={(e) => setConsentWhatsApp(e.target.checked)}
            className="mt-0.5 accent-[#191919]"
          />
          <span>Send appointment updates on WhatsApp (optional).</span>
        </label>
        <label className="flex items-start gap-2.5 text-xs text-[#454545] cursor-pointer">
          <input
            type="checkbox"
            required
            checked={consentTerms}
            onChange={(e) => setConsentTerms(e.target.checked)}
            className="mt-0.5 accent-[#191919]"
          />
          <span>
            I accept the privacy policy. Visits are confirmed by phone prior to
            arrival. *
          </span>
        </label>
      </div>

      {error && (
        <p className="text-xs text-[#9B2C2C] bg-[#9B2C2C]/8 px-4 py-3">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-10 h-12 bg-[#191919] text-[#FFFFFF] text-xs uppercase tracking-[0.1em] font-medium hover:bg-[#454545] transition-colors disabled:opacity-50 cursor-pointer"
      >
        {submitting ? "Submitting Request..." : "Request Site Visit"}
      </button>
    </form>
  );
}
