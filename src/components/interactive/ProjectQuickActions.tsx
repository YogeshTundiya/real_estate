"use client";

import { useEnquiryModal } from "./EnquiryModalProvider";
import { ModularAction } from "@/components/motion/MotionPrimitives";
import { trackEvent } from "@/lib/analytics";

export function ProjectQuickActions({
  configuration,
}: {
  configuration?: string;
}) {
  const { openEnquiry } = useEnquiryModal();

  return (
    <div className="flex flex-wrap gap-3">
      <ModularAction
        label="Request Brochure"
        variant="dark"
        onClick={() => {
          trackEvent("brochure_request", {
            configuration: configuration || "All",
          });
          openEnquiry({
            source: "Brochure Request",
            configuration,
            title: "Request Prayag Elysium Brochure",
            subtitle:
              "Receive the official project brochure directly from Eternal Realty India Private Limited.",
          });
        }}
      />
      <ModularAction
        label="Request Cost Sheet"
        variant="bronze"
        onClick={() => {
          trackEvent("cost_sheet_request", {
            configuration: configuration || "All",
          });
          openEnquiry({
            source: "Cost Sheet Request",
            configuration,
            title: "Request Authorized Cost Sheet",
            subtitle:
              "Official pricing is shared exclusively through verified cost sheets issued by our sales office.",
          });
        }}
      />
    </div>
  );
}
