"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { InventoryUnit } from "@/lib/types";
import { useEnquiryModal } from "@/components/interactive/EnquiryModalProvider";
import { trackEvent } from "@/lib/analytics";
import {
  SplitLines,
  SWISS_EASE,
} from "@/components/motion/MotionPrimitives";

export function PrayagConfigurationExplorer({
  units,
}: {
  units: InventoryUnit[];
}) {
  const [selectedId, setSelectedId] = useState(units[0]?.id ?? "");
  const { openEnquiry } = useEnquiryModal();
  const active = units.find((u) => u.id === selectedId) ?? units[0];

  if (!active) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      {/* Left: Clean Selectable Configuration Index (Zero Card Clutter) */}
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-3">
          <SplitLines
            lines={["Select a", "Configuration."]}
            className="font-display font-medium text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] tracking-[-0.04em] text-[#191919]"
          />
          <p className="text-[15px] text-[#454545] leading-relaxed max-w-sm">
            Compare residential and commercial offerings. Your selection carries
            directly into the cost sheet request.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Prayag Elysium configurations"
          className="divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0]"
        >
          {units.map((unit, idx) => {
            const isSelected = unit.id === active.id;
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setSelectedId(unit.id);
                  trackEvent("configuration_select", {
                    configuration: unit.configuration,
                  });
                }}
                className="relative w-full py-5 pl-5 pr-2 text-left flex items-baseline justify-between gap-4 cursor-pointer group transition-colors"
              >
                {isSelected && (
                  <motion.span
                    layoutId="prayag-config-bar"
                    transition={{ duration: 0.35, ease: SWISS_EASE }}
                    className="absolute left-0 top-3 bottom-3 w-[2px] bg-[#A88964]"
                  />
                )}

                <div className="flex items-baseline gap-4">
                  <span
                    className={`text-xs tabular-nums transition-colors ${
                      isSelected ? "text-[#A88964]" : "text-[#858585]"
                    }`}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`font-display text-xl md:text-2xl tracking-[-0.025em] transition-colors ${
                      isSelected
                        ? "text-[#191919] font-medium"
                        : "text-[#858585] group-hover:text-[#191919]"
                    }`}
                  >
                    {unit.name}
                  </span>
                </div>

                <span className="text-xs text-[#858585] shrink-0">
                  {unit.category}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right: Contextual Active Configuration Stage & Single Primary CTA */}
      <div className="lg:col-span-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.38, ease: SWISS_EASE }}
            className="space-y-8"
          >
            <motion.div
              initial={{ clipPath: "inset(8% 0% 8% 0%)", scale: 1.04 }}
              animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1 }}
              transition={{ duration: 0.65, ease: SWISS_EASE }}
              className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEAE4]"
            >
              <Image
                src={active.image}
                alt={`Architectural study for ${active.name}`}
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-7 space-y-3">
                <h3 className="font-display font-medium text-2xl md:text-3xl tracking-[-0.03em] text-[#191919]">
                  {active.name}
                </h3>
                <p className="text-[15px] text-[#454545] leading-relaxed">
                  {active.description}
                </p>
              </div>

              <div className="md:col-span-5 flex flex-col items-start md:items-end gap-4 pt-1">
                <button
                  type="button"
                  data-cursor="Open"
                  onClick={() => {
                    trackEvent("cost_sheet_request", {
                      configuration: active.configuration,
                    });
                    openEnquiry({
                      source: "Cost Sheet Request",
                      configuration: active.configuration,
                      title: `Cost Sheet — ${active.name}`,
                      subtitle:
                        "Official pricing and availability are shared directly by our Bhavnagar sales office.",
                    });
                  }}
                  className="w-full md:w-auto px-6 h-12 bg-[#191919] text-[#FFFFFF] text-sm font-medium inline-flex items-center justify-center gap-2 hover:bg-[#353535] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Request {active.configuration} Cost Sheet
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    trackEvent("brochure_request", {
                      configuration: active.configuration,
                    });
                    openEnquiry({
                      source: "Brochure Request",
                      configuration: active.configuration,
                      title: `Brochure & Floor Plan — ${active.name}`,
                      subtitle:
                        "Receive the official brochure and sanctioned floor plan for this configuration.",
                    });
                  }}
                  className="swiss-link text-sm text-[#454545] hover:text-[#191919] cursor-pointer"
                >
                  Request {active.configuration} floor plan &amp; brochure
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
