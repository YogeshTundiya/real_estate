"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import gsap from "gsap";
import { CheckCircle2, X } from "lucide-react";
import type { LeadSource } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";

interface EnquiryOptions {
  source: LeadSource;
  title?: string;
  subtitle?: string;
  configuration?: string;
  budgetRange?: string;
  timeline?: string;
  purchasePurpose?: string;
}

interface EnquiryContextValue {
  openEnquiry: (options: EnquiryOptions) => void;
  closeEnquiry: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiryModal() {
  const ctx = useContext(EnquiryContext);
  if (!ctx) {
    throw new Error("useEnquiryModal must be used inside EnquiryModalProvider");
  }
  return ctx;
}

const CONFIG_OPTIONS = ["1 BHK", "2 BHK", "3 BHK", "Commercial Shop"];
const BUDGET_OPTIONS = [
  "Under ₹40L",
  "₹40L – ₹60L",
  "₹60L – ₹85L",
  "₹85L+",
  "Prefer to discuss",
];
const TIMELINE_OPTIONS = [
  "Immediately",
  "Within 3 months",
  "Within 6 months",
  "Just exploring",
];

// Liquid elastic SVG edge curves (viewBox="0 0 80 1000")
const FLAT_PATH = "M80 0 Q80 500 80 1000 L80 1000 L80 0 Z";
const CURVED_PATH = "M80 0 Q0 500 80 1000 L80 1000 L80 0 Z";

function getPagePushTargets(): HTMLElement[] {
  const targets: HTMLElement[] = [];
  const main = document.getElementById("er-main-content");
  const footer = document.getElementById("er-footer");
  if (main) targets.push(main);
  if (footer) targets.push(footer);
  return targets;
}

function getShiftAmount(): number {
  const w = window.innerWidth;
  if (w > 1024) return -Math.round(Math.min(260, 0.18 * w));
  if (w > 640) return -Math.round(Math.min(180, 0.22 * w));
  return -Math.round(0.22 * w);
}

export function EnquiryModalProvider({ children }: { children: ReactNode }) {
  const [options, setOptions] = useState<EnquiryOptions | null>(null);
  const [isRendered, setIsRendered] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [configuration, setConfiguration] = useState("2 BHK");
  const [budgetRange, setBudgetRange] = useState("");
  const [timeline, setTimeline] = useState("");
  const [purchasePurpose, setPurchasePurpose] = useState("");
  const [notes, setNotes] = useState("");
  const [consentWhatsApp, setConsentWhatsApp] = useState(false);
  const [consentTerms, setConsentTerms] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const rootRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const curvePathRef = useRef<SVGPathElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const isClosingRef = useRef(false);
  const triggerElRef = useRef<HTMLElement | null>(null);

  const openEnquiry = useCallback((opts: EnquiryOptions) => {
    isClosingRef.current = false;
    triggerElRef.current = document.activeElement as HTMLElement | null;
    setOptions(opts);
    setConfiguration(opts.configuration || "2 BHK");
    setBudgetRange(opts.budgetRange || "");
    setTimeline(opts.timeline || "");
    setPurchasePurpose(opts.purchasePurpose || "");
    setStep(1);
    setError(null);
    setSuccessMessage(null);
    setIsRendered(true);
  }, []);

  const closeEnquiry = useCallback(() => {
    if (isClosingRef.current) return;
    isClosingRef.current = true;

    const panel = panelRef.current;
    const scrim = scrimRef.current;
    const pathEl = curvePathRef.current;
    const pushTargets = getPagePushTargets();
    const lenis = (window as unknown as { __lenis?: { start: () => void } }).__lenis;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    document.body.style.overflow = "";
    lenis?.start();

    if (!panel || !scrim || reduced) {
      if (pushTargets.length) {
        gsap.set(pushTargets, { clearProps: "transform,willChange" });
      }
      setIsRendered(false);
      setOptions(null);
      isClosingRef.current = false;
      triggerElRef.current?.focus();
      return;
    }

    tlRef.current?.kill();

    const items = panel.querySelectorAll<HTMLElement>("[data-drawer-item]");
    const closeTl = gsap.timeline({
      overwrite: "auto",
      onComplete: () => {
        if (pushTargets.length) {
          gsap.set(pushTargets, { clearProps: "transform,willChange" });
        }
        setIsRendered(false);
        setOptions(null);
        isClosingRef.current = false;
        triggerElRef.current?.focus();
      },
    });

    if (items.length) {
      closeTl.to(
        items,
        { x: 20, opacity: 0, duration: 0.24, ease: "power2.in" },
        0
      );
    }

    if (pathEl && window.innerWidth > 820) {
      closeTl
        .to(pathEl, { attr: { d: CURVED_PATH }, duration: 0.24, ease: "power2.in" }, 0)
        .to(pathEl, { attr: { d: FLAT_PATH }, duration: 0.26, ease: "power2.out" }, 0.24);
    }

    closeTl.to(
      panel,
      { xPercent: 100, duration: 0.5, ease: "expo.inOut" },
      0.02
    );

    if (pushTargets.length) {
      closeTl.to(
        pushTargets,
        { x: 0, duration: 0.52, ease: "expo.inOut" },
        0.02
      );
    }

    closeTl.to(
      scrim,
      { opacity: 0, duration: 0.4, ease: "power2.out" },
      0.06
    );

    tlRef.current = closeTl;
  }, []);

  // Opening GSAP Choreography: Liquid SVG Curve + Expo-Out Slide + Horizontal Page Push
  useEffect(() => {
    if (!isRendered || !panelRef.current || !scrimRef.current) return;

    const panel = panelRef.current;
    const scrim = scrimRef.current;
    const pathEl = curvePathRef.current;
    const pushTargets = getPagePushTargets();
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = panel.querySelectorAll<HTMLElement>("[data-drawer-item]");

    document.body.style.overflow = "hidden";
    lenis?.stop();

    if (reduced) {
      gsap.set(scrim, { opacity: 1 });
      gsap.set(panel, { xPercent: 0 });
      if (pathEl) pathEl.setAttribute("d", FLAT_PATH);
      if (items.length) gsap.set(items, { x: 0, opacity: 1 });
      return () => {
        document.body.style.overflow = "";
        lenis?.start();
      };
    }

    const showCurve = window.innerWidth > 820;
    const shiftX = getShiftAmount();

    if (pushTargets.length) {
      gsap.set(pushTargets, { willChange: "transform" });
    }
    gsap.set(scrim, { opacity: 0 });
    gsap.set(panel, { xPercent: 100 });
    if (pathEl) {
      pathEl.setAttribute("d", showCurve ? CURVED_PATH : FLAT_PATH);
    }

    const openTl = gsap.timeline({ overwrite: "auto" });

    openTl.to(scrim, { opacity: 1, duration: 0.48, ease: "power2.out" }, 0);

    if (pushTargets.length) {
      openTl.to(
        pushTargets,
        { x: shiftX, duration: 0.68, ease: "expo.out" },
        0
      );
    }

    openTl.to(panel, { xPercent: 0, duration: 0.68, ease: "expo.out" }, 0);

    if (pathEl && showCurve) {
      openTl.to(
        pathEl,
        { attr: { d: FLAT_PATH }, duration: 0.72, ease: "expo.out" },
        0.06
      );
    }

    if (items.length) {
      openTl.fromTo(
        items,
        { x: 34, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.52,
          stagger: 0.032,
          ease: "expo.out",
        },
        0.14
      );
    }

    tlRef.current = openTl;

    return () => {
      openTl.kill();
      document.body.style.overflow = "";
      lenis?.start();
      if (pushTargets.length) {
        gsap.set(pushTargets, { clearProps: "transform,willChange" });
      }
    };
  }, [isRendered]);

  useEffect(() => {
    if (!isRendered) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeEnquiry();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isRendered, closeEnquiry]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!options || submitting) return;

    if (fullName.trim().length < 2 || mobile.trim().length < 10) {
      setStep(1);
      setError("Please enter your full name and valid 10-digit mobile number.");
      return;
    }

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
          timeline,
          purchasePurpose,
          source: options.source,
          notes,
          consentWhatsApp,
          consentTerms,
          website,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review your details and try again.");
      } else {
        trackEvent("lead_submit", { source: options.source, configuration });
        setSuccessMessage(
          data.message || "Your enquiry has been received by Eternal Realty."
        );
        setFullName("");
        setMobile("");
        setEmail("");
        setNotes("");
      }
    } catch {
      setError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <EnquiryContext.Provider value={{ openEnquiry, closeEnquiry }}>
      {children}

      {isRendered && options && (
        <div
          ref={rootRef}
          className="fixed inset-0 z-[105] flex justify-end"
        >
          {/* Dim + Subtle Blur Scrim */}
          <div
            ref={scrimRef}
            onClick={closeEnquiry}
            aria-hidden="true"
            className="fixed inset-0 bg-[#191919]/35 backdrop-blur-[2px]"
          />

          {/* Liquid Curved-Edge Architectural Side Drawer */}
          <aside
            ref={panelRef}
            data-lenis-prevent
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-drawer-title"
            className="relative z-10 w-[min(90vw,500px)] bg-[#FFFFFF] text-[#191919] h-full border-l border-[#E7E5E0] shadow-[-28px_0_64px_rgba(25,25,25,0.22)] will-change-transform"
          >
            {/* Attached Elastic SVG Leading Edge (1px overlap prevents subpixel seam) */}
            <svg
              aria-hidden="true"
              viewBox="0 0 80 1000"
              preserveAspectRatio="none"
              className="hidden md:block absolute top-0 bottom-0 -left-[79px] w-[80px] h-full fill-[#FFFFFF] pointer-events-none"
            >
              <path ref={curvePathRef} d={FLAT_PATH} />
            </svg>

            <div className="h-full overflow-y-auto overscroll-contain px-7 sm:px-11 py-9 sm:py-11 flex flex-col justify-between gap-10">
              <div className="space-y-9">
                <div
                  data-drawer-item
                  className="flex items-start justify-between gap-6"
                >
                  <div className="space-y-2.5">
                    <h2
                      id="enquiry-drawer-title"
                      className="font-display font-medium text-3xl sm:text-4xl tracking-[-0.035em] leading-[1.02]"
                    >
                      {options.title || options.source}
                    </h2>
                    <p className="text-[15px] text-[#454545] leading-relaxed max-w-sm">
                      {options.subtitle ||
                        "Authorized Prayag Elysium documents are shared directly by our Bhavnagar sales office."}
                    </p>
                  </div>
                  <button
                    type="button"
                    data-cursor="Close"
                    onClick={closeEnquiry}
                    aria-label="Close enquiry drawer"
                    className="w-11 h-11 border border-[#E7E5E0] hover:border-[#191919] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {successMessage ? (
                  <div
                    data-drawer-item
                    className="py-12 space-y-6 border-t border-[#E7E5E0]"
                  >
                    <CheckCircle2 className="w-9 h-9 text-[#191919]" />
                    <h3 className="font-display text-3xl tracking-[-0.025em]">
                      Request Received
                    </h3>
                    <p className="text-[#454545] leading-relaxed text-[15px]">
                      {successMessage}
                    </p>
                    <button
                      type="button"
                      onClick={closeEnquiry}
                      className="px-7 h-12 bg-[#191919] text-[#FFFFFF] text-sm cursor-pointer hover:bg-[#353535] transition-colors"
                    >
                      Back to Website
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-7">
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="sr-only"
                      aria-hidden="true"
                    />

                    <div
                      data-drawer-item
                      className="flex items-center gap-8 border-b border-[#E7E5E0] text-sm"
                    >
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className={`pb-3 border-b-2 -mb-[1px] cursor-pointer transition-colors ${
                          step === 1
                            ? "border-[#191919] text-[#191919] font-medium"
                            : "border-transparent text-[#858585] hover:text-[#191919]"
                        }`}
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className={`pb-3 border-b-2 -mb-[1px] cursor-pointer transition-colors ${
                          step === 2
                            ? "border-[#191919] text-[#191919] font-medium"
                            : "border-transparent text-[#858585] hover:text-[#191919]"
                        }`}
                      >
                        Preferences
                      </button>
                    </div>

                    {step === 1 ? (
                      <div className="space-y-6">
                        <div data-drawer-item>
                          <label
                            htmlFor="enq-name"
                            className="block text-sm text-[#454545] mb-1.5"
                          >
                            Full name
                          </label>
                          <input
                            id="enq-name"
                            required
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Aarav Patel"
                            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-base focus:border-[#191919] focus:outline-none transition-colors"
                          />
                        </div>

                        <div data-drawer-item>
                          <label
                            htmlFor="enq-mobile"
                            className="block text-sm text-[#454545] mb-1.5"
                          >
                            Phone or WhatsApp
                          </label>
                          <input
                            id="enq-mobile"
                            required
                            type="tel"
                            inputMode="numeric"
                            value={mobile}
                            onChange={(e) => setMobile(e.target.value)}
                            placeholder="98797 00900"
                            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-base tabular-nums focus:border-[#191919] focus:outline-none transition-colors"
                          />
                        </div>

                        <div data-drawer-item>
                          <span className="block text-sm text-[#454545] mb-2.5">
                            Configuration
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {CONFIG_OPTIONS.map((cfg) => (
                              <button
                                key={cfg}
                                type="button"
                                onClick={() => setConfiguration(cfg)}
                                className={`px-4 h-10 text-sm border cursor-pointer transition-colors ${
                                  configuration === cfg
                                    ? "bg-[#191919] text-[#FFFFFF] border-[#191919]"
                                    : "bg-[#F5F4F0] border-[#E7E5E0] text-[#191919] hover:border-[#191919]"
                                }`}
                              >
                                {cfg}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div data-drawer-item>
                          <label
                            htmlFor="enq-email"
                            className="block text-sm text-[#454545] mb-1.5"
                          >
                            Email (optional)
                          </label>
                          <input
                            id="enq-email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-base focus:border-[#191919] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-6">
                        <div data-drawer-item>
                          <span className="block text-sm text-[#454545] mb-2.5">
                            Budget range
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {BUDGET_OPTIONS.map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => setBudgetRange(b)}
                                className={`px-4 h-10 text-sm border cursor-pointer transition-colors ${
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

                        <div data-drawer-item>
                          <span className="block text-sm text-[#454545] mb-2.5">
                            Purchase timeline
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {TIMELINE_OPTIONS.map((t) => (
                              <button
                                key={t}
                                type="button"
                                onClick={() => setTimeline(t)}
                                className={`px-4 h-10 text-sm border cursor-pointer transition-colors ${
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

                        <div data-drawer-item>
                          <label
                            htmlFor="enq-purpose"
                            className="block text-sm text-[#454545] mb-1.5"
                          >
                            Purpose
                          </label>
                          <select
                            id="enq-purpose"
                            value={purchasePurpose}
                            onChange={(e) => setPurchasePurpose(e.target.value)}
                            className="w-full bg-transparent border-b border-[#E7E5E0] py-3 text-base focus:border-[#191919] focus:outline-none"
                          >
                            <option value="">Select purpose</option>
                            <option value="Self-use">Self-use</option>
                            <option value="Investment">Investment</option>
                            <option value="Business use">Business use</option>
                          </select>
                        </div>

                        <div data-drawer-item>
                          <label
                            htmlFor="enq-notes"
                            className="block text-sm text-[#454545] mb-1.5"
                          >
                            Message
                          </label>
                          <textarea
                            id="enq-notes"
                            rows={2}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder="Any specific question for our sales office"
                            className="w-full bg-transparent border-b border-[#E7E5E0] py-2 text-base focus:border-[#191919] focus:outline-none resize-none"
                          />
                        </div>
                      </div>
                    )}

                    <div
                      data-drawer-item
                      className="space-y-3 pt-4 border-t border-[#E7E5E0]"
                    >
                      <label className="flex items-start gap-3 text-xs text-[#454545] leading-relaxed cursor-pointer">
                        <input
                          type="checkbox"
                          checked={consentWhatsApp}
                          onChange={(e) => setConsentWhatsApp(e.target.checked)}
                          className="mt-1 accent-[#191919]"
                        />
                        <span>
                          Send requested documents and updates on WhatsApp (optional).
                        </span>
                      </label>
                      <label className="flex items-start gap-3 text-xs text-[#454545] leading-relaxed cursor-pointer">
                        <input
                          type="checkbox"
                          required
                          checked={consentTerms}
                          onChange={(e) => setConsentTerms(e.target.checked)}
                          className="mt-1 accent-[#191919]"
                        />
                        <span>
                          I accept the privacy policy and agree to follow-up from Eternal Realty.
                        </span>
                      </label>
                    </div>

                    {error && (
                      <p
                        role="alert"
                        className="text-sm text-[#9B2C2C] bg-[#9B2C2C]/8 px-4 py-3"
                      >
                        {error}
                      </p>
                    )}

                    <div
                      data-drawer-item
                      className="flex items-center gap-3 pt-1"
                    >
                      {step === 1 ? (
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="px-5 h-12 border border-[#E7E5E0] text-sm cursor-pointer hover:border-[#191919] transition-colors"
                        >
                          Preferences
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="px-5 h-12 border border-[#E7E5E0] text-sm cursor-pointer hover:border-[#191919] transition-colors"
                        >
                          Back
                        </button>
                      )}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="flex-1 h-12 bg-[#191919] text-[#FFFFFF] text-sm font-medium hover:bg-[#353535] transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        {submitting ? "Submitting..." : "Submit Request"}
                      </button>
                    </div>
                  </form>
                )}
              </div>

              <p
                data-drawer-item
                className="text-xs text-[#858585] border-t border-[#E7E5E0] pt-5"
              >
                Eternal Realty India Private Limited · Bhavnagar
              </p>
            </div>
          </aside>
        </div>
      )}
    </EnquiryContext.Provider>
  );
}
