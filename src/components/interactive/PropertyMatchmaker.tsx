"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, RotateCcw } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PropertyMatchmaker() {
  const [step, setStep] = useState(0);
  const [category, setCategory] = useState<"Residential" | "Commercial">("Residential");
  const [configuration, setConfiguration] = useState("2 BHK");
  const [purpose, setPurpose] = useState("Self-use");
  const [budgetRange, setBudgetRange] = useState("Prefer to discuss");
  const [timeline, setTimeline] = useState("Within 3 months");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [consentWhatsApp, setConsentWhatsApp] = useState(false);
  const [consentTerms, setConsentTerms] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const configOptions =
    category === "Residential"
      ? ["1 BHK", "2 BHK", "3 BHK"]
      : ["Commercial Shop"];

  const progress = ((step + 1) / 6) * 100;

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
          interestedProperty: "Prayag Elysium",
          configuration,
          budgetRange,
          purchasePurpose: purpose,
          timeline,
          source: "Property Matchmaker",
          consentWhatsApp,
          consentTerms,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review your details and try again.");
      } else {
        trackEvent("matchmaker_complete", { configuration, category });
        trackEvent("lead_submit", { source: "Property Matchmaker" });
        setSubmitted(true);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E7E5E0] p-8 sm:p-12 space-y-6">
        <CheckCircle2 className="w-8 h-8 text-[#191919]" />
        <div className="space-y-2">
          <h3 className="font-display font-semibold text-3xl text-[#191919]">
            Consultation Request Recorded
          </h3>
          <p className="text-sm text-[#454545] max-w-xl leading-relaxed">
            Our sales desk has received your brief for{" "}
            <strong className="text-[#191919]">{configuration}</strong> at
            Prayag Elysium ({purpose}, {timeline}). Verified availability and
            pricing documents will be shared directly.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setStep(0);
          }}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#454545] hover:text-[#191919] cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Start New Consultation
        </button>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFFFF] border border-[#E7E5E0] p-6 sm:p-10 md:p-12 space-y-10">
      <div className="space-y-3">
        <div className="flex justify-between text-[11px] uppercase tracking-[0.12em] text-[#858585]">
          <span>Question {step + 1} of 6</span>
          <span className="tabular-nums">{Math.round(progress)}%</span>
        </div>
        <div className="h-[1px] w-full bg-[#E7E5E0]">
          <motion.div
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.35, ease: EASE }}
            className="h-[2px] bg-[#191919]"
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: EASE }}
          className="space-y-8"
        >
          {step === 0 && (
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em]">
                What are you looking for?
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {(["Residential", "Commercial"] as const).map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      trackEvent("matchmaker_start", { category: item });
                      setCategory(item);
                      setConfiguration(item === "Residential" ? "2 BHK" : "Commercial Shop");
                      setStep(1);
                    }}
                    className={`p-6 text-left border cursor-pointer transition-colors ${
                      category === item
                        ? "bg-[#191919] text-[#FFFFFF] border-[#191919]"
                        : "bg-[#F5F4F0] text-[#191919] border-[#E7E5E0] hover:border-[#191919]"
                    }`}
                  >
                    <span className="font-display text-xl font-medium block">{item}</span>
                    <span className="text-xs opacity-75 mt-1.5 block">
                      {item === "Residential"
                        ? "1 BHK, 2 BHK & 3 BHK apartments"
                        : "Commercial shops"}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em]">
                Which configuration interests you?
              </h3>
              <div className="flex flex-wrap gap-3">
                {configOptions.map((cfg) => (
                  <button
                    key={cfg}
                    type="button"
                    onClick={() => {
                      setConfiguration(cfg);
                      setStep(2);
                    }}
                    className={`px-6 py-3.5 border text-sm cursor-pointer transition-colors ${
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
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em]">
                What is your primary purpose?
              </h3>
              <div className="flex flex-wrap gap-3">
                {["Self-use", "Investment", "Business use"].map((item) => (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setPurpose(item);
                      setStep(3);
                    }}
                    className={`px-6 py-3.5 border text-sm cursor-pointer transition-colors ${
                      purpose === item
                        ? "bg-[#191919] text-[#FFFFFF] border-[#191919]"
                        : "bg-[#F5F4F0] border-[#E7E5E0] hover:border-[#191919]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em]">
                What is your approximate budget range?
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Under ₹40L",
                  "₹40L – ₹60L",
                  "₹60L – ₹85L",
                  "₹85L+",
                  "Prefer to discuss",
                ].map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setBudgetRange(b);
                      setStep(4);
                    }}
                    className={`px-6 py-3.5 border text-sm cursor-pointer transition-colors ${
                      budgetRange === b
                        ? "bg-[#191919] text-[#FFFFFF] border-[#191919]"
                        : "bg-[#F5F4F0] border-[#E7E5E0] hover:border-[#191919]"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em]">
                When are you planning to purchase?
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Immediately",
                  "Within 3 months",
                  "Within 6 months",
                  "Just exploring",
                ].map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTimeline(t);
                      setStep(5);
                    }}
                    className={`px-6 py-3.5 border text-sm cursor-pointer transition-colors ${
                      timeline === t
                        ? "bg-[#191919] text-[#FFFFFF] border-[#191919]"
                        : "bg-[#F5F4F0] border-[#E7E5E0] hover:border-[#191919]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 5 && (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                className="sr-only"
                aria-hidden="true"
              />
              <div>
                <h3 className="font-display font-semibold text-2xl sm:text-3xl tracking-[-0.02em]">
                  Where should we send your matched details?
                </h3>
                <p className="mt-1.5 text-xs text-[#858585]">
                  {category} · {configuration} · {purpose} · {budgetRange} · {timeline}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="mm-name" className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2">
                    Full Name *
                  </label>
                  <input
                    id="mm-name"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full border-b border-[#E7E5E0] focus:border-[#191919] py-3 text-sm bg-transparent focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="mm-mobile" className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="mm-mobile"
                    required
                    type="tel"
                    inputMode="numeric"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="98797 00900"
                    className="w-full border-b border-[#E7E5E0] focus:border-[#191919] py-3 text-sm tabular-nums bg-transparent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="mm-email" className="block text-[11px] uppercase tracking-[0.1em] text-[#858585] mb-2">
                  Email (Optional)
                </label>
                <input
                  id="mm-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full border-b border-[#E7E5E0] focus:border-[#191919] py-3 text-sm bg-transparent focus:outline-none"
                />
              </div>

              <div className="space-y-2.5 pt-2">
                <label className="flex items-start gap-2.5 text-xs text-[#454545] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={consentWhatsApp}
                    onChange={(e) => setConsentWhatsApp(e.target.checked)}
                    className="mt-0.5 accent-[#191919]"
                  />
                  <span>Receive project details on WhatsApp (optional).</span>
                </label>
                <label className="flex items-start gap-2.5 text-xs text-[#454545] cursor-pointer">
                  <input
                    type="checkbox"
                    required
                    checked={consentTerms}
                    onChange={(e) => setConsentTerms(e.target.checked)}
                    className="mt-0.5 accent-[#191919]"
                  />
                  <span>I accept the privacy policy for this enquiry. *</span>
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
                className="px-8 py-4 bg-[#191919] text-[#FFFFFF] text-xs font-medium uppercase tracking-[0.1em] hover:bg-[#454545] disabled:opacity-50 cursor-pointer"
              >
                {submitting ? "Submitting..." : "Submit Consultation"}
              </button>
            </form>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex items-center justify-between pt-4 border-t border-[#E7E5E0]">
        <button
          type="button"
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          disabled={step === 0}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#454545] disabled:opacity-30 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
        {step < 5 && (
          <button
            type="button"
            onClick={() => setStep((s) => Math.min(5, s + 1))}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.08em] text-[#191919] font-medium cursor-pointer"
          >
            Next <ArrowRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
