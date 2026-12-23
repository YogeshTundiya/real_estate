import Image from "next/image";
import { COMPANY_INFO } from "@/data/prayag-elysium";
import {
  CadFramePins,
  ModularAction,
  SplitLines,
} from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "About Eternal Realty",
  description:
    "About Eternal Realty India Private Limited — real estate development in Bhavnagar, Gujarat, presenting Prayag Elysium.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#F5F4F0]">
      {/* Dark Architectural Editorial Hero */}
      <section
        data-header-theme="dark"
        className="relative min-h-[72svh] bg-[#111111] text-[#FFFFFF] overflow-hidden"
      >
        <Image
          src="/images/lobby-detail.jpg"
          alt="Illustrative architectural interior concept for Eternal Realty"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#111111]/70 via-[#111111]/45 to-[#111111]/90"
        />
        <div className="relative z-10 swiss-shell-dark min-h-[72svh] px-6 md:px-12 pt-28 pb-12 flex flex-col justify-between">
          <p className="text-[11px] uppercase tracking-[0.14em] text-[#FFFFFF]/70">
            {COMPANY_INFO.legalName}
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <SplitLines
                as="h1"
                immediate
                lines={["Clarity in Design.", "Integrity in Advisory."]}
                className="font-display text-[clamp(2.6rem,6.2vw,5.4rem)] leading-[0.95] tracking-[-0.038em] uppercase"
              />
            </div>
            <p className="lg:col-span-4 text-[15px] text-[#FFFFFF]/85 leading-relaxed">
              Developing residential homes and commercial shop opportunities in
              Bhavnagar, Gujarat.
            </p>
          </div>
        </div>
      </section>

      {/* Editorial Company Statement */}
      <section className="swiss-shell bg-[#FFFFFF] border-b border-[#E7E5E0] p-6 md:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl tracking-[-0.03em]">
              Who We Are
            </h2>
            <p className="text-[16px] text-[#454545] leading-relaxed">
              {COMPANY_INFO.legalName} is a Bhavnagar-based real estate company
              dedicated to delivering thoughtfully located residential and
              commercial spaces. Our flagship offering, Prayag Elysium, is
              situated beside ISKCON Temple along Bhavnagar–Sidsar Road, near
              Leela Circle.
            </p>
          </div>
          <div className="lg:col-span-6 space-y-5">
            <h2 className="font-display text-3xl md:text-4xl tracking-[-0.03em]">
              Our Commitment to Buyers
            </h2>
            <p className="text-[16px] text-[#454545] leading-relaxed">
              We believe buying an apartment or commercial shop should be
              straightforward. Rather than overwhelming visitors with unverified
              claims, our sales office shares official brochures, sanctioned
              floor plans, RERA documentation, and authorized cost sheets
              directly with every serious enquirer.
            </p>
          </div>
        </div>
      </section>

      {/* 3-Cell Verified Identity Ledger */}
      <section className="swiss-shell bg-[#F5F4F0] p-6 md:p-14 space-y-12">
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E7E5E0] border border-[#E7E5E0]">
          <CadFramePins top bottom />
          <div className="bg-[#FFFFFF] p-8 space-y-3">
            <span className="text-xs text-[#A88964] tabular-nums">01</span>
            <h3 className="font-display text-2xl tracking-[-0.02em]">
              Registered Entity
            </h3>
            <p className="text-sm text-[#454545] leading-relaxed">
              {COMPANY_INFO.legalName}, operating from Bhavnagar, Gujarat.
            </p>
          </div>
          <div className="bg-[#FFFFFF] p-8 space-y-3">
            <span className="text-xs text-[#A88964] tabular-nums">02</span>
            <h3 className="font-display text-2xl tracking-[-0.02em]">
              Flagship Address
            </h3>
            <p className="text-sm text-[#454545] leading-relaxed">
              {COMPANY_INFO.address}
            </p>
          </div>
          <div className="bg-[#FFFFFF] p-8 space-y-3">
            <span className="text-xs text-[#A88964] tabular-nums">03</span>
            <h3 className="font-display text-2xl tracking-[-0.02em]">
              Direct Sales Desk
            </h3>
            <p className="text-sm text-[#454545] leading-relaxed">
              Reach our team directly on {COMPANY_INFO.phoneDisplay} for verified
              project information and private site visits.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <ModularAction
            label="Explore Prayag Elysium"
            href="/projects/prayag-elysium"
            variant="dark"
          />
          <ModularAction
            label="How We Work"
            href="/how-we-work"
            variant="outline-dark"
          />
        </div>
      </section>
    </div>
  );
}
