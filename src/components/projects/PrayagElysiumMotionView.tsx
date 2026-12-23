"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import {
  COMPANY_INFO,
  PROJECT_FAQS,
  VERIFIED_LANDMARKS,
} from "@/data/prayag-elysium";
import type { InventoryUnit } from "@/lib/types";
import {
  ClipRevealFrame,
  RevealBlock,
  ScrubStatement,
  SplitLines,
  SWISS_EASE,
} from "@/components/motion/MotionPrimitives";
import { ArchitectureShowcaseRail } from "@/components/home/ArchitectureShowcaseRail";
import { PrayagConfigurationExplorer } from "@/components/projects/PrayagConfigurationExplorer";
import { PrayagBrochureLink } from "@/components/projects/PrayagBrochureLink";
import { SiteVisitForm } from "@/components/interactive/SiteVisitForm";
import { SwissAccordion } from "@/components/interactive/SwissAccordion";

gsap.registerPlugin(ScrollTrigger);

export function PrayagElysiumMotionView({
  units,
}: {
  units: InventoryUnit[];
}) {
  const heroStageRef = useRef<HTMLElement>(null);
  const heroImgRef = useRef<HTMLDivElement>(null);
  const heroContentRef = useRef<HTMLDivElement>(null);
  const factsListRef = useRef<HTMLDListElement>(null);
  const landmarksRef = useRef<HTMLDivElement>(null);

  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Eternal Realty, I would like information about Prayag Elysium in Bhavnagar."
  )}`;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero cinematic settle + subtle scroll parallax depth
      if (heroImgRef.current && heroStageRef.current) {
        gsap.fromTo(
          heroImgRef.current,
          { scale: 1.09 },
          { scale: 1.0, duration: 1.35, ease: "power3.out" }
        );

        gsap.to(heroImgRef.current, {
          yPercent: 10,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: heroStageRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.65,
          },
        });
      }

      if (heroContentRef.current && heroStageRef.current) {
        gsap.to(heroContentRef.current, {
          yPercent: -10,
          opacity: 0.3,
          ease: "none",
          scrollTrigger: {
            trigger: heroStageRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      }

      // 2. Overview facts ledger stagger reveal
      if (factsListRef.current) {
        const rows = factsListRef.current.querySelectorAll(".fact-row");
        gsap.fromTo(
          rows,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: factsListRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );
      }

      // 3. Verified landmarks stagger reveal
      if (landmarksRef.current) {
        const items = landmarksRef.current.querySelectorAll(".landmark-row");
        gsap.fromTo(
          items,
          { opacity: 0, x: -16 },
          {
            opacity: 1,
            x: 0,
            duration: 0.68,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: landmarksRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#F5F4F0]">
      {/* 1. Sticky Full-Bleed Architectural Hero with Parallax Depth */}
      <section
        ref={heroStageRef}
        data-header-theme="dark"
        className="sticky top-0 z-0 min-h-[94svh] h-[94svh] bg-[#111111] text-[#FFFFFF] overflow-hidden flex flex-col justify-end"
      >
        <div
          ref={heroImgRef}
          className="absolute inset-0 w-full h-[112%] -top-[6%] will-change-transform"
        >
          <Image
            src="/images/hero-elysium.jpg"
            alt="Prayag Elysium architectural visualization in Bhavnagar"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#111111]/45 via-transparent to-[#111111]/86"
        />

        <div
          ref={heroContentRef}
          className="relative z-10 mx-auto max-w-[1680px] w-full px-6 md:px-12 pt-36 pb-14 md:pb-20 will-change-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-8">
              <h1 className="font-display font-medium text-[clamp(3.3rem,8.6vw,7.4rem)] leading-[0.98] tracking-[-0.04em]">
                <span className="block overflow-hidden pt-[0.06em] pb-[0.24em] -mt-[0.06em] -mb-[0.15em]">
                  <motion.span
                    initial={{ y: "136%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.92, delay: 0.12, ease: SWISS_EASE }}
                    className="block"
                  >
                    Prayag
                  </motion.span>
                </span>
                <span className="block overflow-hidden pt-[0.06em] pb-[0.24em] -mt-[0.06em]">
                  <motion.span
                    initial={{ y: "136%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.96, delay: 0.22, ease: SWISS_EASE }}
                    className="block font-light text-[#FFFFFF]/82"
                  >
                    Elysium.
                  </motion.span>
                </span>
              </h1>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.36, ease: SWISS_EASE }}
              className="lg:col-span-4 space-y-7 lg:pb-2"
            >
              <p className="text-[16px] text-[#FFFFFF]/88 leading-[1.55] max-w-sm">
                1, 2 &amp; 3 BHK residences and commercial shops beside ISKCON
                Temple, Bhavnagar–Sidsar Road.
              </p>
              <div className="flex flex-wrap items-center gap-6">
                <a
                  href="#book-visit"
                  className="inline-flex items-center gap-2 px-6 h-12 bg-[#FFFFFF] text-[#191919] text-sm font-medium hover:bg-[#F5F4F0] transition-colors"
                >
                  Book a Site Visit
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <a
                  href="#configurations"
                  className="inline-flex items-center gap-2 text-sm text-[#FFFFFF]/85 hover:text-[#FFFFFF] transition-colors"
                >
                  Configurations
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Overview Sliding Over Sticky Hero: Scroll-Scrubbed Statement + Staggered Fact Ledger */}
      <section className="relative z-10 bg-[#FFFFFF] border-t border-b border-[#E7E5E0]">
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-36 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-7 space-y-7">
            <ScrubStatement
              text="Residences and street-level shops at one Bhavnagar address."
              className="font-display font-medium text-[clamp(2.2rem,4.4vw,3.9rem)] leading-[1.0] tracking-[-0.04em] text-[#191919] max-w-2xl"
            />
            <RevealBlock delay={0.08}>
              <p className="text-[17px] text-[#454545] leading-[1.65] max-w-xl">
                Developed by {COMPANY_INFO.legalName}, Prayag Elysium combines
                family apartments with road-facing commercial shops along the
                Bhavnagar–Sidsar Road corridor near Leela Circle.
              </p>
            </RevealBlock>
            <RevealBlock delay={0.14} className="pt-2">
              <PrayagBrochureLink label="Request Project Brochure" />
            </RevealBlock>
          </div>

          <dl
            ref={factsListRef}
            className="lg:col-span-5 divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0] text-sm"
          >
            <div className="fact-row py-4 flex justify-between gap-6">
              <dt className="text-[#858585]">Developer</dt>
              <dd className="font-medium text-right text-[#191919]">
                {COMPANY_INFO.legalName}
              </dd>
            </div>
            <div className="fact-row py-4 flex justify-between gap-6">
              <dt className="text-[#858585]">Residential</dt>
              <dd className="font-medium text-[#191919]">1, 2 &amp; 3 BHK</dd>
            </div>
            <div className="fact-row py-4 flex justify-between gap-6">
              <dt className="text-[#858585]">Commercial</dt>
              <dd className="font-medium text-[#191919]">Commercial Shops</dd>
            </div>
            <div className="fact-row py-4 flex justify-between gap-6">
              <dt className="text-[#858585]">Compliance</dt>
              <dd className="font-medium text-[#191919]">RERA Registered</dd>
            </div>
            <div className="fact-row py-4 flex justify-between gap-6">
              <dt className="text-[#858585]">Direct Sales</dt>
              <dd className="font-medium tabular-nums text-[#191919]">
                <a
                  href={`tel:${COMPANY_INFO.phoneTel}`}
                  className="hover:text-[#A88964] transition-colors"
                >
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Unified Interactive Configuration Explorer */}
      <section
        id="configurations"
        className="relative z-10 bg-[#F5F4F0] border-b border-[#E7E5E0]"
      >
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-32">
          <PrayagConfigurationExplorer units={units} />
        </div>
      </section>

      {/* 4. Architectural Spatial Studies (CSS-Sticky GSAP Aperture Exhibition) */}
      <ArchitectureShowcaseRail />

      {/* 5. Location, Verified Landmarks & Clip-Path Map Reveal */}
      <section className="relative z-10 bg-[#FFFFFF] border-b border-[#E7E5E0]">
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <SplitLines
                lines={["Location"]}
                className="font-display font-medium text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.0] tracking-[-0.04em] text-[#191919]"
              />
              <RevealBlock delay={0.08}>
                <p className="text-[16px] text-[#454545] leading-relaxed">
                  {COMPANY_INFO.address}
                </p>
              </RevealBlock>
            </div>

            <div
              ref={landmarksRef}
              className="divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0]"
            >
              {VERIFIED_LANDMARKS.map((l) => (
                <div
                  key={l.name}
                  className="landmark-row py-4 flex items-baseline justify-between gap-4 text-sm"
                >
                  <span className="font-medium text-[#191919]">{l.name}</span>
                  <span className="text-[#858585] text-right">{l.relation}</span>
                </div>
              ))}
            </div>

            <RevealBlock delay={0.12} className="space-y-5">
              <p className="text-sm text-[#454545] leading-relaxed">
                Sanctioned floor plans, verified specifications, and authorized
                cost sheets are issued directly by our sales office rather than
                published as estimates online.
              </p>

              <a
                href={COMPANY_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="swiss-link text-sm font-medium text-[#191919]"
              >
                Open in Google Maps
                <ArrowUpRight className="w-4 h-4 text-[#A88964]" />
              </a>
            </RevealBlock>
          </div>

          <div className="lg:col-span-7">
            <ClipRevealFrame className="aspect-[16/10] min-h-[320px] border border-[#E7E5E0] bg-[#F5F4F0]">
              <iframe
                title="Prayag Elysium Location Map"
                src="https://www.openstreetmap.org/export/embed.html?bbox=72.10%2C21.72%2C72.20%2C21.79&layer=mapnik&marker=21.755%2C72.148"
                className="w-full h-full grayscale-[0.8] border-0"
                loading="lazy"
              />
            </ClipRevealFrame>
          </div>
        </div>
      </section>

      {/* 6. Private Site Visit Booking */}
      <section
        id="book-visit"
        className="relative z-10 bg-[#F5F4F0] border-b border-[#E7E5E0]"
      >
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-32 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <SplitLines
              lines={["Walk the Site", "in Person."]}
              className="font-display font-medium text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[0.98] tracking-[-0.04em] text-[#191919]"
            />
            <RevealBlock delay={0.1}>
              <p className="text-[16px] text-[#454545] leading-relaxed max-w-sm">
                Choose a preferred date and time slot (IST). Submitting logs a
                request that our Bhavnagar sales office confirms by phone.
              </p>
            </RevealBlock>
            <RevealBlock
              delay={0.16}
              className="pt-4 border-t border-[#E7E5E0] max-w-sm space-y-2 text-sm"
            >
              <p className="text-[#858585]">Prefer a quick message first?</p>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="swiss-link font-medium text-[#191919]"
              >
                WhatsApp {COMPANY_INFO.phoneDisplay}
                <ArrowUpRight className="w-4 h-4 text-[#A88964]" />
              </a>
            </RevealBlock>
          </div>

          <RevealBlock delay={0.12} className="lg:col-span-7">
            <SiteVisitForm />
          </RevealBlock>
        </div>
      </section>

      {/* 7. Common Questions */}
      <section className="relative z-10 bg-[#FFFFFF]">
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-28 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 space-y-4">
            <SplitLines
              lines={["Common Questions"]}
              className="font-display font-medium text-3xl tracking-[-0.03em] text-[#191919]"
            />
            <RevealBlock delay={0.1}>
              <p className="text-xs text-[#858585] leading-relaxed">
                {COMPANY_INFO.reraNote}
              </p>
            </RevealBlock>
          </div>
          <RevealBlock delay={0.12} className="lg:col-span-8">
            <SwissAccordion items={PROJECT_FAQS} />
          </RevealBlock>
        </div>
      </section>
    </div>
  );
}
