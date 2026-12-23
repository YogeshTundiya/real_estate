"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { SWISS_EASE } from "@/components/motion/MotionPrimitives";

export interface AccordionItem {
  q: string;
  a: string;
}

export function SwissAccordion({ items }: { items: AccordionItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0] bg-[#FFFFFF]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-6 md:px-8 py-6 flex items-center justify-between gap-6 text-left cursor-pointer hover:bg-[#F5F4F0]/60 transition-colors"
            >
              <div className="flex items-baseline gap-5">
                <span className="text-xs text-[#A88964] tabular-nums shrink-0">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-lg md:text-xl tracking-[-0.02em] text-[#191919]">
                  {item.q}
                </span>
              </div>
              <Plus
                className={`w-4 h-4 text-[#191919] shrink-0 transition-transform duration-300 ${
                  isOpen ? "rotate-45 text-[#A88964]" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: SWISS_EASE }}
                  className="overflow-hidden"
                >
                  <p className="px-6 md:px-8 pb-6 pl-14 md:pl-16 text-sm text-[#454545] leading-relaxed max-w-2xl">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
