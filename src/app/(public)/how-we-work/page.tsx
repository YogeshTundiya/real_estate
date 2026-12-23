import Image from "next/image";
import { COMPANY_INFO, PROJECT_FAQS } from "@/data/prayag-elysium";
import {
  CadFramePins,
  ClipRevealFrame,
  ModularAction,
  SplitLines,
} from "@/components/motion/MotionPrimitives";
import { JourneySection, type JourneyStage } from "@/components/home/JourneySection";
import { SwissAccordion } from "@/components/interactive/SwissAccordion";

export const metadata = {
  title: "How We Work",
  description:
    "How Eternal Realty India Private Limited guides buyers from first discovery through official documentation and site visits at Prayag Elysium, Bhavnagar.",
};

const HOW_WE_WORK_STAGES: JourneyStage[] = [
  {
    num: "01",
    title: "Discover",
    summary: "Begin with verified location and project fundamentals.",
    detail:
      "Review Prayag Elysium’s address beside ISKCON Temple on Bhavnagar–Sidsar Road near Leela Circle and understand the mix of 1, 2 & 3 BHK residences and commercial shops.",
    image: "/images/hero-elysium.jpg",
    ctaLabel: "Explore Project",
    ctaHref: "/projects/prayag-elysium",
  },
  {
    num: "02",
    title: "Explore",
    summary: "Narrow down the configuration suited to your purpose.",
    detail:
      "Use our interactive selector or Guided Property Matchmaker to compare 1 BHK, 2 BHK, 3 BHK, and Commercial Shop options for self-use, business frontage, or investment.",
    image: "/images/interior-living.jpg",
    ctaLabel: "Open Matchmaker",
    ctaHref: "/matchmaker",
  },
  {
    num: "03",
    title: "Understand",
    summary: "Receive official brochures, floor plans, and authorized cost sheets.",
    detail:
      "Every enquiry is logged so our sales desk can share accurate sanctioned layout sheets and official pricing breakdowns rather than unverified third-party portal numbers.",
    image: "/images/lobby-detail.jpg",
    ctaLabel: "Request Details",
    ctaHref: "/contact",
  },
  {
    num: "04",
    title: "Experience",
    summary: "Walk the site in Bhavnagar with a scheduled appointment.",
    detail:
      "Submit your preferred date and Asia/Kolkata time slot online. Our advisory team calls to confirm your appointment at Shop No. 4-5-6-7, Prayag Elysium.",
    image: "/images/commercial-retail.jpg",
    ctaLabel: "Schedule Visit",
    ctaHref: "/schedule-visit",
  },
  {
    num: "05",
    title: "Connect",
    summary: "Proceed directly with Eternal Realty India Private Limited.",
    detail:
      "Review RERA registration documentation, current unit availability, and official terms directly with our sales office — zero middleman ambiguity.",
    image: "/images/amenities-courtyard.jpg",
    ctaLabel: "Contact Office",
    ctaHref: "/contact",
  },
];

const COMPARISON_ROWS = [
  {
    aspect: "Project Information",
    thirdParty: "Scattered listings with outdated or unverified figures",
    direct: "Verified offerings directly from Eternal Realty India Pvt. Ltd.",
  },
  {
    aspect: "Pricing & Cost Sheets",
    thirdParty: "Informal estimates or unapproved calculators",
    direct: "Authorized cost sheets shared directly upon validated enquiry",
  },
  {
    aspect: "Floor Plans",
    thirdParty: "Compressed or redrawn third-party sketches",
    direct: "Official layout documentation shared by the sales office",
  },
  {
    aspect: "Site Visits",
    thirdParty: "Unconfirmed walk-ins without advisor coordination",
    direct: "Tracked request-to-confirmation appointment workflow (IST)",
  },
  {
    aspect: "Follow-Up Communication",
    thirdParty: "Unsolicited calls from multiple brokers",
    direct: "Consent-recorded direct advisory via phone or WhatsApp",
  },
];

export default function HowWeWorkPage() {
  return (
    <div className="bg-[#F5F4F0]">
      {/* Editorial White Split Hero + Full-Bleed Architectural Frame */}
      <section className="swiss-shell pt-28 md:pt-36 bg-[#FFFFFF] border-b border-[#E7E5E0]">
        <div className="px-6 md:px-12 pb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <SplitLines
              as="h1"
              immediate
              lines={["From First Look", "To Direct Clarity."]}
              className="font-display text-[clamp(2.7rem,6.4vw,5.5rem)] leading-[0.95] tracking-[-0.038em] uppercase text-[#191919]"
            />
          </div>
          <div className="lg:col-span-4 space-y-4">
            <p className="text-[15px] md:text-[16px] text-[#454545] leading-relaxed">
              How {COMPANY_INFO.legalName} helps prospective homebuyers and
              commercial buyers evaluate Prayag Elysium with verified facts.
            </p>
            <ModularAction
              label="Schedule a Visit"
              href="/schedule-visit"
              variant="dark"
            />
          </div>
        </div>

        <div className="px-6 md:px-12 pb-10">
          <ClipRevealFrame className="aspect-[16/8] min-h-[260px] w-full bg-[#191919]">
            <Image
              src="/images/commercial-retail.jpg"
              alt="Illustrative architectural promenade study for Prayag Elysium"
              fill
              priority
              sizes="96vw"
              className="object-cover"
            />
          </ClipRevealFrame>
          <p className="mt-2.5 text-[11px] text-[#858585]">
            {COMPANY_INFO.assetDisclaimer}
          </p>
        </div>
      </section>

      {/* 01 – 05 Interactive Book-Spine / Mobile Ledger Sequence */}
      <JourneySection
        stages={HOW_WE_WORK_STAGES}
        headingLines={["Five Stages of", "Property Exploration."]}
      />

      {/* 3-Column Swiss Comparison Ledger */}
      <section className="swiss-shell py-20 md:py-28 px-6 md:px-12 bg-[#F5F4F0] border-b border-[#E7E5E0]">
        <div className="max-w-2xl mb-12 space-y-3">
          <SplitLines
            lines={["Why Direct Advisory", "Matters."]}
            className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.035em] text-[#191919]"
          />
          <p className="text-[15px] text-[#454545] leading-relaxed">
            Engaging directly through Eternal Realty’s official platform ensures
            every figure and document comes from an authorized source.
          </p>
        </div>

        <div className="relative border border-[#E7E5E0] bg-[#FFFFFF]">
          <CadFramePins top bottom />
          <div className="grid grid-cols-1 md:grid-cols-12 border-b border-[#E7E5E0] text-xs uppercase tracking-[0.12em]">
            <div className="md:col-span-3 p-5 text-[#858585] md:border-r border-[#E7E5E0]">
              Stage
            </div>
            <div className="hidden md:block md:col-span-4 p-5 text-[#858585] md:border-r border-[#E7E5E0]">
              Generic Portal Browsing
            </div>
            <div className="md:col-span-5 p-5 bg-[#191919] text-[#F5F4F0] font-medium">
              Direct With Eternal Realty
            </div>
          </div>

          <div className="divide-y divide-[#E7E5E0]">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.aspect}
                className="grid grid-cols-1 md:grid-cols-12 text-sm"
              >
                <div className="md:col-span-3 p-5 font-display text-lg tracking-[-0.02em] text-[#191919] md:border-r border-[#E7E5E0]">
                  {row.aspect}
                </div>
                <div className="md:col-span-4 p-5 text-[#858585] md:border-r border-[#E7E5E0]">
                  {row.thirdParty}
                </div>
                <div className="md:col-span-5 p-5 text-[#191919] bg-[#F5F4F0]/45 flex items-start gap-2.5">
                  <span className="text-[#A88964] font-bold">✓</span>
                  <span>{row.direct}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sticky-Left 50/50 FAQ Accordion */}
      <section className="swiss-shell py-20 md:py-28 px-6 md:px-12 bg-[#FFFFFF]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
            <SplitLines
              lines={["What to Know", "Before You Visit."]}
              className="font-display text-[clamp(2rem,4vw,3.4rem)] leading-[0.98] tracking-[-0.035em] text-[#191919]"
            />
            <p className="text-sm text-[#454545] leading-relaxed max-w-sm">
              Clear answers regarding Prayag Elysium configurations, RERA
              status, pricing documents, and site appointments.
            </p>
          </div>
          <div className="lg:col-span-7">
            <SwissAccordion items={PROJECT_FAQS} />
          </div>
        </div>
      </section>
    </div>
  );
}
