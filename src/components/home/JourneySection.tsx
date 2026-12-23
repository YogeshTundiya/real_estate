"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import {
  CadFramePins,
  SplitLines,
  SWISS_EASE,
} from "@/components/motion/MotionPrimitives";

export interface JourneyStage {
  num: string;
  title: string;
  summary: string;
  detail: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
}

export const BUYER_JOURNEY_STAGES: JourneyStage[] = [
  {
    num: "01",
    title: "Discover",
    summary: "Understand the address and setting along Bhavnagar–Sidsar Road.",
    detail:
      "Begin by reviewing Prayag Elysium’s position beside ISKCON Temple near Leela Circle and whether residential apartments or commercial frontage aligns with your requirement.",
    image: "/images/hero-elysium.jpg",
    ctaLabel: "View Location",
    ctaHref: "/location",
  },
  {
    num: "02",
    title: "Explore",
    summary: "Compare 1 BHK, 2 BHK, 3 BHK, and Commercial Shop offerings.",
    detail:
      "Evaluate the property category suited for self-use, family living, business frontage, or long-term ownership without sifting through third-party portal clutter.",
    image: "/images/interior-living.jpg",
    ctaLabel: "Browse Residences",
    ctaHref: "/residential",
  },
  {
    num: "03",
    title: "Understand",
    summary: "Request official floor plans, brochures, and authorized cost sheets.",
    detail:
      "Rather than publishing unverified estimates online, our sales office shares sanctioned layout drawings and authorized cost sheets directly upon enquiry.",
    image: "/images/lobby-detail.jpg",
    ctaLabel: "How We Work",
    ctaHref: "/how-we-work",
  },
  {
    num: "04",
    title: "Visit",
    summary: "Experience the site and surrounding corridor in person.",
    detail:
      "Submit a preferred date and time slot in Asia/Kolkata time. Our sales team contacts you directly to confirm your appointment at Shop No. 4-5-6-7, Prayag Elysium.",
    image: "/images/commercial-retail.jpg",
    ctaLabel: "Schedule a Visit",
    ctaHref: "/schedule-visit",
  },
  {
    num: "05",
    title: "Decide",
    summary: "Move forward with verified documentation and direct advisory.",
    detail:
      "Review RERA registration documentation, current unit availability, and official terms directly with Eternal Realty India Private Limited before making a commitment.",
    image: "/images/amenities-courtyard.jpg",
    ctaLabel: "Speak With Advisory",
    ctaHref: "/contact",
  },
];

export function JourneySection({
  stages = BUYER_JOURNEY_STAGES,
  headingLines = ["From First Look", "To Informed Decision."],
}: {
  stages?: JourneyStage[];
  headingLines?: string[];
}) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <section
      data-header-theme="dark"
      className="relative z-10 bg-[#191919] text-[#F5F4F0] border-b border-[#F5F4F0]/14"
    >
      <div className="swiss-shell-dark">
        {/* Asymmetric 50/50 Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border-b border-[#F5F4F0]/14">
          <div className="lg:col-span-6 p-6 md:p-12 lg:border-r border-[#F5F4F0]/14 flex flex-col justify-between gap-8">
            <SplitLines
              lines={headingLines}
              className="font-display text-[clamp(2.2rem,4.5vw,3.9rem)] leading-[0.98] tracking-[-0.035em]"
            />
          </div>
          <div className="lg:col-span-6 p-6 md:p-12 flex items-end">
            <p className="text-[16px] text-[#B5B5B5] leading-relaxed max-w-lg">
              A transparent five-stage path designed to help residential and
              commercial buyers evaluate Prayag Elysium at their own pace — with
              verified facts at every step.
            </p>
          </div>
        </div>

        {/* Desktop: 5-Stage Horizontal Architectural Book-Spine Accordion */}
        <div className="hidden lg:flex relative min-h-[540px] divide-x divide-[#F5F4F0]/14">
          <CadFramePins top bottom />
          {stages.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <motion.div
                key={stage.num}
                layout
                transition={{ duration: 0.55, ease: SWISS_EASE }}
                onClick={() => setActiveIdx(idx)}
                onMouseEnter={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className={`relative overflow-hidden transition-colors cursor-pointer ${
                  isActive
                    ? "flex-[1_1_0%] bg-[#141414]"
                    : "w-[76px] shrink-0 bg-[#191919] hover:bg-[#222222]"
                }`}
              >
                {!isActive ? (
                  <div className="h-full py-8 flex flex-col items-center justify-between">
                    <span className="font-display text-2xl tabular-nums text-[#858585]">
                      {stage.num}
                    </span>
                    <span
                      style={{ writingMode: "vertical-rl" }}
                      className="rotate-180 text-xs uppercase tracking-[0.18em] text-[#B5B5B5]"
                    >
                      {stage.title}
                    </span>
                    <span className="w-1.5 h-1.5 bg-[#F5F4F0]/25" />
                  </div>
                ) : (
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={stage.num}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.35 }}
                      className="h-full p-10 grid grid-cols-12 gap-8 items-stretch"
                    >
                      <div className="col-span-6 flex flex-col justify-between gap-8">
                        <div className="flex items-baseline justify-between">
                          <span className="font-display text-6xl tracking-[-0.04em] text-[#A88964] tabular-nums">
                            {stage.num}
                          </span>
                          <span className="text-[11px] uppercase tracking-[0.14em] text-[#858585]">
                            Stage {idx + 1} of {stages.length}
                          </span>
                        </div>

                        <div className="space-y-4">
                          <h3 className="font-display text-4xl tracking-[-0.03em] text-[#FFFFFF]">
                            {stage.title}
                          </h3>
                          <p className="text-[16px] text-[#E0DFDB] leading-snug">
                            {stage.summary}
                          </p>
                          <p className="text-sm text-[#9E9E9E] leading-relaxed">
                            {stage.detail}
                          </p>
                        </div>

                        <div className="flex items-center gap-6 pt-2">
                          <Link
                            href={stage.ctaHref}
                            className="inline-flex items-center gap-2 px-5 h-10 bg-[#A88964] text-[#191919] text-xs uppercase tracking-[0.09em] font-medium hover:bg-[#ba9b75] transition-colors"
                          >
                            {stage.ctaLabel} <ArrowRight className="w-3.5 h-3.5" />
                          </Link>
                          {idx < stages.length - 1 && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveIdx(idx + 1);
                              }}
                              className="text-xs uppercase tracking-[0.1em] text-[#858585] hover:text-[#FFFFFF] cursor-pointer"
                            >
                              Next: {stages[idx + 1].title} →
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="col-span-6 flex flex-col justify-between">
                        <div className="relative w-full h-full min-h-[340px] overflow-hidden editorial-grade-wrap bg-[#111111]">
                          <Image
                            src={stage.image}
                            alt={`Concept visual illustrating ${stage.title} stage`}
                            fill
                            sizes="40vw"
                            className="object-cover editorial-grade-img"
                          />
                          <div className="absolute inset-0 editorial-warm-wash pointer-events-none" />
                        </div>
                        <p className="text-[10px] text-[#858585] pt-2">
                          Concept visual placeholder
                        </p>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Mobile & Tablet (<lg): Unpinned Vertical Swiss Ledger with Progress Rules */}
        <div className="lg:hidden divide-y divide-[#F5F4F0]/14">
          {stages.map((stage) => (
            <div key={stage.num} className="relative p-6 sm:p-8 space-y-5">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.75, ease: SWISS_EASE }}
                style={{ transformOrigin: "left" }}
                className="absolute top-0 left-0 right-0 h-[1.5px] bg-[#A88964]"
              />
              <div className="flex items-baseline justify-between">
                <span className="font-display text-4xl text-[#A88964] tabular-nums">
                  {stage.num}
                </span>
                <Link
                  href={stage.ctaHref}
                  className="text-xs uppercase tracking-[0.1em] text-[#F5F4F0] underline underline-offset-4"
                >
                  {stage.ctaLabel}
                </Link>
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl tracking-[-0.02em]">
                  {stage.title}
                </h3>
                <p className="text-sm text-[#D8D6D0] leading-relaxed">
                  {stage.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
