import { COMPANY_INFO } from "@/data/prayag-elysium";
import { SplitLines } from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Privacy Policy & Regulatory Disclosures",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-[#F5F4F0]">
      <section className="swiss-shell pt-28 md:pt-36 pb-20 px-6 md:px-12">
        <div className="max-w-3xl space-y-12">
          <SplitLines
            as="h1"
            immediate
            lines={["Privacy Policy", "& Disclosures."]}
            className="font-display text-[clamp(2.4rem,5vw,4.3rem)] leading-[0.96] tracking-[-0.038em] uppercase text-[#191919]"
          />

          <div className="space-y-8 divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0] bg-[#FFFFFF] p-6 md:p-10">
            <section className="space-y-2 pb-6">
              <h2 className="font-display text-xl">1. Entity &amp; Project</h2>
              <p className="text-sm text-[#454545] leading-relaxed">
                This website is operated for {COMPANY_INFO.legalName}, located
                at {COMPANY_INFO.address}
              </p>
            </section>

            <section className="space-y-2 pt-6 pb-6">
              <h2 className="font-display text-xl">2. RERA Registration</h2>
              <p className="text-sm text-[#454545] leading-relaxed">
                {COMPANY_INFO.reraNote}
              </p>
            </section>

            <section className="space-y-2 pt-6 pb-6">
              <h2 className="font-display text-xl">
                3. Pricing, Specifications &amp; Visuals
              </h2>
              <p className="text-sm text-[#454545] leading-relaxed">
                No property prices, unit areas, availability figures, or
                amenities are fabricated on this website. Authorized cost sheets
                and sanctioned layout drawings are issued directly by our sales
                office. {COMPANY_INFO.assetDisclaimer}
              </p>
            </section>

            <section className="space-y-2 pt-6">
              <h2 className="font-display text-xl">
                4. Data Collection &amp; WhatsApp Consent
              </h2>
              <p className="text-sm text-[#454545] leading-relaxed">
                Contact information submitted via forms is stored to respond to
                your enquiry and coordinate site visits. Optional WhatsApp
                updates are sent only when explicitly opted into, and you may
                opt out at any time by contacting {COMPANY_INFO.phoneDisplay}.
              </p>
            </section>
          </div>
        </div>
      </section>
    </div>
  );
}
