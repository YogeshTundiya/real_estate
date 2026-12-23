"use client";

import { ArrowUpRight } from "lucide-react";
import { useEnquiryModal } from "@/components/interactive/EnquiryModalProvider";
import { trackEvent } from "@/lib/analytics";

export function PrayagBrochureLink({
  label = "Request Project Brochure",
}: {
  label?: string;
}) {
  const { openEnquiry } = useEnquiryModal();

  return (
    <button
      type="button"
      data-cursor="Open"
      onClick={() => {
        trackEvent("brochure_request", { configuration: "All" });
        openEnquiry({
          source: "Brochure Request",
          title: "Prayag Elysium Brochure",
          subtitle:
            "Receive the official brochure, verified specifications, and layout drawings from Eternal Realty.",
        });
      }}
      className="swiss-link text-sm font-medium text-[#191919] cursor-pointer"
    >
      {label}
      <ArrowUpRight className="w-4 h-4 text-[#A88964]" />
    </button>
  );
}
