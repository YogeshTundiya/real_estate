"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, VERIFIED_LANDMARKS } from "@/data/prayag-elysium";
import type { InventoryUnit } from "@/lib/types";
import { trackEvent } from "@/lib/analytics";
import { useEnquiryModal } from "@/components/interactive/EnquiryModalProvider";
import { PropertyMatchmaker } from "@/components/interactive/PropertyMatchmaker";
import {
  ClipRevealFrame,
  RevealBlock,
  ScrubStatement,
  SplitLines,
  SWISS_EASE,
} from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

/**
 * Full-screen Editorial Brand Statement + Elevated "Find Your Fit" Matchmaker
 * directly beneath it, followed by Grounded in Bhavnagar.
 */
export function BrandIntroSection() {
  return (
    <section className="relative z-10 bg-[#F5F4F0] border-t border-[#E7E5E0]">
      <div className="mx-auto max-w-[1680px] px-6 md:px-12">
        {/* Editorial Statement */}
        <div className="pt-28 pb-20 md:pt-36 md:pb-24 border-b border-[#E7E5E0]">
          <ScrubStatement
            text="We believe the right space changes everything."
            className="font-display font-medium text-[clamp(2.6rem,6vw,5.6rem)] leading-[0.98] tracking-[-0.042em] text-[#191919] max-w-5xl"
          />
        </div>

        {/* Elevated Asymmetric "Find Your Fit." Section Directly Below Statement */}
        <div className="py-20 md:py-28 border-b border-[#E7E5E0] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <h2 className="font-display font-medium text-[clamp(2.4rem,4.6vw,4.1rem)] leading-[0.96] tracking-[-0.042em] text-[#191919]">
              Find Your{" "}
              <span className="font-light text-[#A88964]">Fit.</span>
            </h2>
            <p className="text-[16px] md:text-[17px] text-[#454545] leading-[1.6] max-w-sm">
              Tell us what you are looking for and our sales office will share
              matching Prayag Elysium configurations and official details.
            </p>
            <div className="pt-4 border-t border-[#E7E5E0] max-w-sm flex items-baseline justify-between text-xs text-[#858585]">
              <span>1, 2 &amp; 3 BHK · Commercial Shops</span>
              <span>Bhavnagar</span>
            </div>
          </div>

          <div className="lg:col-span-7">
            <PropertyMatchmaker />
          </div>
        </div>

        {/* Grounded in Bhavnagar */}
        <div className="min-h-[74svh] py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-8">
            <h3 className="font-display text-3xl md:text-4xl leading-[1.06] tracking-[-0.03em] text-[#191919]">
              Grounded in Bhavnagar.
            </h3>
            <p className="text-[17px] text-[#454545] leading-[1.65] max-w-md">
              Eternal Realty India Private Limited develops residential homes
              and commercial shop spaces on Bhavnagar–Sidsar Road, near ISKCON
              Temple and Leela Circle.
            </p>
            <Link
              href="/about"
              className="swiss-link text-sm font-medium text-[#191919]"
            >
              About Eternal Realty <ArrowUpRight className="w-4 h-4 text-[#A88964]" />
            </Link>
          </div>

          <div className="lg:col-span-7">
            <ClipRevealFrame className="aspect-[16/10] w-full bg-[#E7E5E0]">
              <Image
                src="/images/lobby-detail.jpg"
                alt="Architectural interior study for Prayag Elysium"
                fill
                sizes="(max-width: 1024px) 100vw, 56vw"
                className="object-cover"
              />
            </ClipRevealFrame>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Calm, spacious architectural principles (no card soup, no tiny labels).
 */
const PRINCIPLES = [
  {
    title: "Spaces built for daily use",
    copy: "1, 2 & 3 BHK apartments and commercial shops shaped around natural light and practical circulation.",
  },
  {
    title: "Direct location access",
    copy: "Beside ISKCON Temple on Bhavnagar–Sidsar Road, near Leela Circle in Bhavnagar.",
  },
  {
    title: "Official documents only",
    copy: "Sanctioned floor plans, RERA disclosures, and authorized cost sheets come directly from our sales office.",
  },
  {
    title: "Home and commerce together",
    copy: "Private residential living paired with street-facing commercial frontage at one address.",
  },
];

export function PhilosophySection() {
  return (
    <section className="relative z-10 bg-[#FFFFFF] border-t border-b border-[#E7E5E0]">
      <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-36 space-y-20">
        <SplitLines
          lines={["How We Approach", "Every Development."]}
          className="font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[0.98] tracking-[-0.035em] text-[#191919] max-w-3xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-14 border-t border-[#E7E5E0] pt-14">
          {PRINCIPLES.map((item, idx) => (
            <RevealBlock
              key={item.title}
              delay={idx * 0.06}
              className="space-y-3 pb-10 border-b border-[#E7E5E0]"
            >
              <h3 className="font-display text-2xl md:text-3xl tracking-[-0.025em] text-[#191919]">
                {item.title}
              </h3>
              <p className="text-[16px] text-[#454545] leading-relaxed max-w-md">
                {item.copy}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Full-screen Featured Project Showcase (Prayag Elysium).
 */
export function FeaturedProjectSection() {
  return (
    <section className="relative z-10 bg-[#FFFFFF] border-b border-[#E7E5E0]">
      <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-32 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="font-display font-medium text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.95] tracking-[-0.045em] text-[#191919]">
            Prayag{" "}
            <span className="font-light text-[#A88964]">Elysium</span>
          </h2>
          <Link
            href="/projects/prayag-elysium"
            data-cursor="Explore"
            className="inline-flex items-center gap-2 px-6 h-12 bg-[#191919] text-[#FFFFFF] text-sm font-medium hover:bg-[#353535] transition-colors self-start md:self-end"
          >
            View Project <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <Link href="/projects/prayag-elysium" data-cursor="Explore" className="block">
          <ClipRevealFrame className="aspect-[16/9] min-h-[300px] w-full bg-[#191919]">
            <Image
              src="/images/hero-elysium.jpg"
              alt="Prayag Elysium architectural concept visual"
              fill
              sizes="96vw"
              className="object-cover"
            />
          </ClipRevealFrame>
        </Link>

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2 text-sm text-[#454545]">
          <p>{COMPANY_INFO.address}</p>
          <p className="text-[#858585] shrink-0">
            1, 2 &amp; 3 BHK Apartments · Commercial Shops · RERA Registered
          </p>
        </div>
      </div>
    </section>
  );
}

/**
 * Interactive Property Discovery (1 BHK, 2 BHK, 3 BHK, Commercial).
 */
export function PropertyDiscoverySection({ units }: { units: InventoryUnit[] }) {
  const [selectedId, setSelectedId] = useState(units[0]?.id ?? "");
  const { openEnquiry } = useEnquiryModal();
  const active = units.find((u) => u.id === selectedId) ?? units[0];

  if (!active) return null;

  return (
    <section className="relative z-10 bg-[#F5F4F0] border-b border-[#E7E5E0]">
      <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-36 space-y-14">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#E7E5E0] pb-8">
          <SplitLines
            lines={["Explore Configurations."]}
            className="font-display text-[clamp(2.3rem,4.8vw,4.1rem)] leading-[0.98] tracking-[-0.035em] text-[#191919]"
          />

          <div
            role="tablist"
            aria-label="Property configurations"
            className="flex flex-wrap gap-6"
          >
            {units.map((u) => {
              const isSelected = u.id === active.id;
              const label =
                u.configuration === "Commercial Shop"
                  ? "Commercial"
                  : u.configuration;
              return (
                <button
                  key={u.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setSelectedId(u.id);
                    trackEvent("configuration_select", {
                      configuration: u.configuration,
                    });
                  }}
                  className={`relative pb-2.5 text-sm cursor-pointer transition-colors ${
                    isSelected
                      ? "text-[#191919] font-medium"
                      : "text-[#858585] hover:text-[#191919]"
                  }`}
                >
                  {label}
                  {isSelected && (
                    <motion.span
                      layoutId="discovery-underline"
                      transition={{ duration: 0.3, ease: SWISS_EASE }}
                      className="absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#191919]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease: SWISS_EASE }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center"
          >
            <div className="lg:col-span-7">
              <div
                data-cursor="View"
                className="relative aspect-[16/10] w-full overflow-hidden editorial-grade-wrap bg-[#191919]"
              >
                <Image
                  src={active.image}
                  alt={`Concept visual for ${active.name}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="object-cover editorial-grade-img"
                />
                <div className="absolute inset-0 editorial-warm-wash pointer-events-none" />
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <h3 className="font-display text-3xl md:text-4xl tracking-[-0.03em] text-[#191919]">
                {active.name}
              </h3>
              <p className="text-[16px] text-[#454545] leading-relaxed">
                {active.description}
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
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
                        "Receive authorized pricing and availability from our Bhavnagar sales office.",
                    });
                  }}
                  className="px-6 h-12 bg-[#191919] text-[#FFFFFF] text-sm font-medium hover:bg-[#353535] transition-colors cursor-pointer"
                >
                  Request Cost Sheet
                </button>
                <button
                  type="button"
                  data-cursor="Open"
                  onClick={() => {
                    trackEvent("brochure_request", {
                      configuration: active.configuration,
                    });
                    openEnquiry({
                      source: "Brochure Request",
                      configuration: active.configuration,
                      title: `Brochure — ${active.name}`,
                      subtitle:
                        "Receive the official brochure and floor plans directly.",
                    });
                  }}
                  className="px-6 h-12 border border-[#191919] text-[#191919] text-sm hover:bg-[#FFFFFF] transition-colors cursor-pointer"
                >
                  Request Brochure
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}

/**
 * Location section with verified landmarks only.
 */
export function LocationSection() {
  return (
    <section className="relative z-10 bg-[#F5F4F0] border-b border-[#E7E5E0]">
      <div className="mx-auto max-w-[1680px] px-6 md:px-12 py-24 md:py-36 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-5 space-y-8">
          <SplitLines
            lines={["Bhavnagar–Sidsar", "Road."]}
            className="font-display text-[clamp(2.3rem,4.6vw,4rem)] leading-[0.98] tracking-[-0.035em] text-[#191919]"
          />
          <p className="text-[16px] text-[#454545] leading-relaxed">
            {COMPANY_INFO.address}
          </p>

          <div className="divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0]">
            {VERIFIED_LANDMARKS.map((landmark) => (
              <div
                key={landmark.name}
                className="py-4 flex items-baseline justify-between gap-4 text-sm"
              >
                <span className="font-medium text-[#191919]">{landmark.name}</span>
                <span className="text-[#858585] text-right">{landmark.relation}</span>
              </div>
            ))}
          </div>

          <a
            href={COMPANY_INFO.mapsSearchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 h-12 bg-[#191919] text-[#FFFFFF] text-sm font-medium hover:bg-[#353535] transition-colors"
          >
            Get Directions <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-7">
          <div className="relative w-full aspect-[16/10] min-h-[320px] bg-[#FFFFFF] border border-[#E7E5E0] overflow-hidden">
            <iframe
              title="Prayag Elysium Corridor Map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=72.10%2C21.72%2C72.20%2C21.79&layer=mapnik&marker=21.755%2C72.148"
              className="w-full h-full grayscale-[0.8] contrast-[0.96] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Guided Consultation / Matchmaker chapter.
 */
export function ConversionExperienceSection() {
  return (
    <section className="relative z-10 bg-[#FFFFFF] border-b border-[#E7E5E0]">
      <div className="mx-auto max-w-[1160px] px-6 md:px-12 py-24 md:py-36 space-y-12">
        <div className="space-y-4 max-w-2xl">
          <SplitLines
            lines={["Find Your Fit."]}
            className="font-display text-[clamp(2.4rem,5vw,4.2rem)] leading-[0.98] tracking-[-0.035em] text-[#191919]"
          />
          <p className="text-[16px] text-[#454545] leading-relaxed">
            Share what you are looking for and our sales office will respond
            with matching Prayag Elysium details.
          </p>
        </div>

        <PropertyMatchmaker />
      </div>
    </section>
  );
}

/**
 * Full-screen closing cinematic statement.
 */
export function FinalStatementSection() {
  const bannerRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Eternal Realty, I would like information about Prayag Elysium in Bhavnagar."
  )}`;

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !bannerRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { scale: 1.1 },
        {
          scale: 1.0,
          ease: "none",
          scrollTrigger: {
            trigger: bannerRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        }
      );
    }, bannerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={bannerRef}
      data-header-theme="dark"
      className="relative z-10 min-h-[82svh] bg-[#111111] text-[#FFFFFF] overflow-hidden flex items-center"
    >
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        <Image
          src="/images/amenities-courtyard.jpg"
          alt="Prayag Elysium evening concept visual"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-0 bg-[#111111]/68" />

      <div className="relative z-10 mx-auto max-w-[1680px] w-full px-6 md:px-12 py-28 space-y-10">
        <h2 className="font-display font-medium text-[clamp(2.9rem,7vw,6.2rem)] leading-[0.95] tracking-[-0.045em] text-[#FFFFFF] max-w-4xl">
          <span className="block">The Next Chapter</span>
          <span className="block font-light text-[#FFFFFF]/80">
            Starts Here.
          </span>
        </h2>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/schedule-visit"
            className="inline-flex items-center gap-2 px-7 h-12 bg-[#FFFFFF] text-[#191919] text-sm font-medium hover:bg-[#F5F4F0] transition-colors"
          >
            Schedule a Visit <ArrowUpRight className="w-4 h-4" />
          </Link>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 h-12 border border-[#FFFFFF]/45 text-[#FFFFFF] text-sm hover:bg-[#FFFFFF]/12 transition-colors"
          >
            WhatsApp {COMPANY_INFO.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
