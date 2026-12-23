"use client";

import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export function ContactCallbackForm() {
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [configuration, setConfiguration] = useState("2 BHK");
  const [notes, setNotes] = useState("");
  const [consentWhatsApp, setConsentWhatsApp] = useState(false);
  const [consentTerms, setConsentTerms] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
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
          source: "Contact Form",
          consentWhatsApp,
          consentTerms,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please check your input.");
      } else {
        trackEvent("lead_submit", { source: "Contact Form", configuration });
        setDone(true);
        setFullName("");
        setMobile("");
        setEmail("");
        setNotes("");
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <div className="bg-[#F5F4F0] border border-[#E7E5E0] p-10 space-y-4">
        <CheckCircle2 className="w-8 h-8 text-[#191919]" />
        <h2 className="font-display text-2xl">Enquiry Received</h2>
        <p className="text-[#454545] text-sm leading-relaxed">
          Our Bhavnagar sales desk has recorded your enquiry and will respond
          shortly.
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className="text-xs uppercase tracking-[0.1em] underline underline-offset-4 cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-[#F5F4F0] border border-[#E7E5E0] p-6 sm:p-10 space-y-6"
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
            htmlFor="cb-name"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Full Name *
          </label>
          <input
            id="cb-name"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Your full name"
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm focus:border-[#191919] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="cb-email"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Email (Optional)
          </label>
          <input
            id="cb-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm focus:border-[#191919] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label
            htmlFor="cb-mobile"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Phone / WhatsApp Number *
          </label>
          <input
            id="cb-mobile"
            required
            type="tel"
            inputMode="numeric"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            placeholder="98797 00900"
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm tabular-nums focus:border-[#191919] focus:outline-none"
          />
        </div>
        <div>
          <label
            htmlFor="cb-config"
            className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
          >
            Interested Configuration
          </label>
          <select
            id="cb-config"
            value={configuration}
            onChange={(e) => setConfiguration(e.target.value)}
            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-sm focus:border-[#191919] focus:outline-none"
          >
            <option value="1 BHK">1 BHK Apartment</option>
            <option value="2 BHK">2 BHK Apartment</option>
            <option value="3 BHK">3 BHK Apartment</option>
            <option value="Commercial Shop">Commercial Shop</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="cb-notes"
          className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2"
        >
          Message
        </label>
        <textarea
          id="cb-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ask about brochure, cost sheet, floor plan, or site visit..."
          className="w-full bg-transparent border-b border-[#E7E5E0] py-2 text-sm focus:border-[#191919] focus:outline-none resize-none"
        />
      </div>

      <div className="space-y-2.5">
        <label className="flex items-start gap-2.5 text-xs text-[#454545] cursor-pointer">
          <input
            type="checkbox"
            checked={consentWhatsApp}
            onChange={(e) => setConsentWhatsApp(e.target.checked)}
            className="mt-0.5 accent-[#191919]"
          />
          <span>I consent to receive updates via WhatsApp (optional).</span>
        </label>
        <label className="flex items-start gap-2.5 text-xs text-[#454545] cursor-pointer">
          <input
            type="checkbox"
            required
            checked={consentTerms}
            onChange={(e) => setConsentTerms(e.target.checked)}
            className="mt-0.5 accent-[#191919]"
          />
          <span>I accept the privacy policy and agree to sales follow-up. *</span>
        </label>
      </div>

      {error && (
        <p className="text-xs text-[#9B2C2C] bg-[#9B2C2C]/8 px-3.5 py-2.5">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-8 h-12 bg-[#191919] text-[#FFFFFF] text-xs uppercase tracking-[0.1em] font-medium hover:bg-[#454545] transition-colors cursor-pointer disabled:opacity-50"
      >
        {submitting ? "Submitting..." : "Submit Enquiry"}
      </button>
    </form>
  );
}
