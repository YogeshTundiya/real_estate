import { COMPANY_INFO } from "@/data/prayag-elysium";
import { ContactCallbackForm } from "@/components/interactive/ContactCallbackForm";
import {
  CadFramePins,
  ModularAction,
  SplitLines,
} from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Contact Eternal Realty",
  description:
    "Contact Eternal Realty India Private Limited at Shop No. 4-5-6-7, Prayag Elysium, Besides ISKCON Temple, Bhavnagar–Sidsar Road, Near Leela Circle, Bhavnagar, Gujarat 364002.",
};

export default function ContactPage() {
  const waHref = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(
    "Hello Eternal Realty, I would like to connect regarding Prayag Elysium."
  )}`;

  return (
    <div className="bg-[#F5F4F0]">
      {/* 50/50 Minimalist Swiss Form Band */}
      <section className="swiss-shell pt-28 md:pt-36 pb-16 px-6 md:px-12 bg-[#FFFFFF] border-b border-[#E7E5E0]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <SplitLines
              as="h1"
              immediate
              lines={["Connect With", "Our Sales Desk."]}
              className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.96] tracking-[-0.038em] uppercase text-[#191919]"
            />
            <p className="text-[15px] text-[#454545] leading-relaxed max-w-md">
              Reach {COMPANY_INFO.legalName} directly for Prayag Elysium
              brochures, authorized cost sheets, floor plans, or site visit
              appointments.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <ModularAction
                label="WhatsApp Direct"
                href={waHref}
                external
                variant="bronze"
              />
              <ModularAction
                label="Schedule Visit"
                href="/schedule-visit"
                variant="outline-dark"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactCallbackForm />
          </div>
        </div>
      </section>

      {/* 4-Column Swiss Contact Ledger */}
      <section className="swiss-shell bg-[#F5F4F0] border-b border-[#E7E5E0] p-6 md:p-12">
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#E7E5E0] border border-[#E7E5E0]">
          <CadFramePins top bottom />
          <div className="bg-[#FFFFFF] p-7 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#858585] block">
              Site &amp; Sales Office
            </span>
            <p className="text-sm text-[#191919] leading-relaxed">
              {COMPANY_INFO.address}
            </p>
          </div>
          <div className="bg-[#FFFFFF] p-7 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#858585] block">
              Phone
            </span>
            <a
              href={`tel:${COMPANY_INFO.phoneTel}`}
              className="font-display text-2xl tracking-[-0.02em] text-[#191919] hover:text-[#A88964] tabular-nums block"
            >
              {COMPANY_INFO.phoneDisplay}
            </a>
          </div>
          <div className="bg-[#FFFFFF] p-7 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#858585] block">
              WhatsApp Advisory
            </span>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-display text-xl tracking-[-0.02em] text-[#191919] hover:text-[#A88964] block"
            >
              Start Chat →
            </a>
          </div>
          <div className="bg-[#FFFFFF] p-7 space-y-2">
            <span className="text-[11px] uppercase tracking-[0.12em] text-[#858585] block">
              Business Timezone
            </span>
            <p className="font-display text-xl tracking-[-0.02em] text-[#191919]">
              Asia / Kolkata (IST)
            </p>
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="swiss-shell bg-[#FFFFFF] p-6 md:p-12">
        <div className="relative w-full aspect-[16/7] min-h-[280px] border border-[#E7E5E0] overflow-hidden">
          <iframe
            title="Eternal Realty Office Location — Bhavnagar"
            src="https://www.openstreetmap.org/export/embed.html?bbox=72.10%2C21.72%2C72.20%2C21.79&layer=mapnik&marker=21.755%2C72.148"
            className="w-full h-full grayscale-[0.8] border-0"
            loading="lazy"
          />
        </div>
      </section>
    </div>
  );
}
