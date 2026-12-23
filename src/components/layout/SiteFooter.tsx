"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/prayag-elysium";
import { useEnquiryModal } from "@/components/interactive/EnquiryModalProvider";
import { trackEvent } from "@/lib/analytics";

export function SiteFooter() {
  const { openEnquiry } = useEnquiryModal();
  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Eternal Realty, I would like information about Prayag Elysium in Bhavnagar."
  )}`;

  return (
    <footer
      id="er-footer"
      data-header-theme="dark"
      className="relative bg-[#111111] text-[#F5F4F0] border-t border-[#F5F4F0]/14 overflow-hidden"
    >
      <div className="swiss-shell-dark pt-20 pb-28 md:pb-12 px-6 md:px-10">
        {/* Top 50/50 Editorial Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#F5F4F0]/14">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[0.98] tracking-[-0.035em] max-w-lg">
              Begin a Direct Conversation With Eternal Realty.
            </h2>
            <p className="text-sm text-[#B5B5B5] max-w-md leading-relaxed">
              Speak directly with our Bhavnagar sales office for verified Prayag
              Elysium brochures, authorized cost sheets, and site appointments.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() =>
                  openEnquiry({
                    source: "Brochure Request",
                    title: "Request Prayag Elysium Brochure",
                    subtitle:
                      "Our sales desk will share the official brochure and floor plan information.",
                  })
                }
                className="px-6 h-11 bg-[#A88964] text-[#191919] text-xs uppercase tracking-[0.09em] font-medium hover:bg-[#ba9b75] transition-colors cursor-pointer"
              >
                Request Brochure
              </button>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent("whatsapp_click", { location: "footer" })}
                className="inline-flex items-center gap-2 px-6 h-11 border border-[#F5F4F0]/25 text-[#F5F4F0] text-xs uppercase tracking-[0.09em] hover:bg-[#F5F4F0]/10 transition-colors"
              >
                WhatsApp Us <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#858585]">
                Platform
              </p>
              <ul className="space-y-2.5 text-[#D8D6D0]">
                <li><Link href="/" className="hover:text-[#FFFFFF]">Home</Link></li>
                <li><Link href="/how-we-work" className="hover:text-[#FFFFFF]">How We Work</Link></li>
                <li><Link href="/projects" className="hover:text-[#FFFFFF]">Projects</Link></li>
                <li><Link href="/projects/prayag-elysium" className="hover:text-[#FFFFFF]">Prayag Elysium</Link></li>
                <li><Link href="/about" className="hover:text-[#FFFFFF]">About Us</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#858585]">
                Offerings
              </p>
              <ul className="space-y-2.5 text-[#D8D6D0]">
                <li><Link href="/residential" className="hover:text-[#FFFFFF]">1, 2 &amp; 3 BHK</Link></li>
                <li><Link href="/commercial" className="hover:text-[#FFFFFF]">Commercial Shops</Link></li>
                <li><Link href="/schedule-visit" className="hover:text-[#FFFFFF]">Schedule Visit</Link></li>
                <li><Link href="/matchmaker" className="hover:text-[#FFFFFF]">Matchmaker</Link></li>
                <li><Link href="/contact" className="hover:text-[#FFFFFF]">Contact</Link></li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#858585]">
                Sales Office
              </p>
              <p className="text-xs text-[#B5B5B5] leading-relaxed">
                {COMPANY_INFO.address}
              </p>
              <a
                href={`tel:${COMPANY_INFO.phoneTel}`}
                className="block font-display text-base text-[#FFFFFF] hover:text-[#A88964] tabular-nums pt-1"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <Link
                href="/admin"
                className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.1em] text-[#A88964] hover:text-[#FFFFFF] pt-2"
              >
                CRM Console <ArrowUpRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        </div>

        {/* Monumental Oversized Brand Lockup — Final Scene Signature */}
        <div className="py-10 md:py-14 border-b border-[#F5F4F0]/14 overflow-hidden">
          <p
            aria-hidden="true"
            className="font-display text-[clamp(3.1rem,11.6vw,11.5rem)] leading-[0.86] tracking-[-0.045em] uppercase text-[#F5F4F0]/[0.92] select-none whitespace-nowrap"
          >
            Eternal Realty
          </p>
        </div>

        {/* Regulatory & Legal Ledger */}
        <div className="pt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-[#858585]">
          <div className="space-y-1 max-w-3xl">
            <p>{COMPANY_INFO.reraNote}</p>
            <p>{COMPANY_INFO.assetDisclaimer}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6 shrink-0">
            <Link href="/privacy-policy" className="hover:text-[#FFFFFF] transition-colors">
              Privacy Policy
            </Link>
            <span>© {new Date().getFullYear()} {COMPANY_INFO.legalName}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
