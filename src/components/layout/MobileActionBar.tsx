"use client";

import Link from "next/link";
import { CalendarDays, MessageCircle, Phone } from "lucide-react";
import { COMPANY_INFO } from "@/data/prayag-elysium";
import { trackEvent } from "@/lib/analytics";

export function MobileActionBar() {
  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Eternal Realty, I would like information about Prayag Elysium in Bhavnagar."
  )}`;

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-[#191919] text-[#FFFFFF] border-t border-[#F5F4F0]/16 grid grid-cols-3"
      role="region"
      aria-label="Quick enquiry actions"
    >
      <a
        href={`tel:${COMPANY_INFO.phoneTel}`}
        className="flex flex-col items-center justify-center py-3 gap-1 text-[11px] uppercase tracking-[0.06em] border-r border-[#F5F4F0]/14"
      >
        <Phone className="w-4 h-4 text-[#A88964]" />
        <span>Call</span>
      </a>
      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackEvent("whatsapp_click", { location: "mobile_bar" })}
        className="flex flex-col items-center justify-center py-3 gap-1 text-[11px] uppercase tracking-[0.06em] border-r border-[#F5F4F0]/14"
      >
        <MessageCircle className="w-4 h-4 text-[#A88964]" />
        <span>WhatsApp</span>
      </a>
      <Link
        href="/schedule-visit"
        className="flex flex-col items-center justify-center py-3 gap-1 text-[11px] uppercase tracking-[0.06em] bg-[#A88964] text-[#191919] font-medium"
      >
        <CalendarDays className="w-4 h-4" />
        <span>Visit</span>
      </Link>
    </div>
  );
}
