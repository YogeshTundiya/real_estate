import { SiteVisitForm } from "@/components/interactive/SiteVisitForm";
import { COMPANY_INFO } from "@/data/prayag-elysium";
import { SplitLines } from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Schedule a Site Visit",
  description:
    "Request a private site visit at Prayag Elysium, Besides ISKCON Temple, Bhavnagar–Sidsar Road, Near Leela Circle, Bhavnagar.",
};

export default function ScheduleVisitPage() {
  return (
    <div className="bg-[#F5F4F0]">
      <section className="swiss-shell pt-28 md:pt-36 pb-20 px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
          <SplitLines
            as="h1"
            immediate
            lines={["Schedule a", "Site Visit."]}
            className="font-display text-[clamp(2.4rem,4.8vw,4.3rem)] leading-[0.96] tracking-[-0.038em] uppercase text-[#191919]"
          />
          <p className="text-[15px] text-[#454545] leading-relaxed">
            {COMPANY_INFO.address}
          </p>
          <div className="border-t border-[#E7E5E0] pt-5 space-y-2 text-xs text-[#858585] leading-relaxed">
            <p>
              <strong className="text-[#191919] uppercase tracking-[0.08em]">
                Confirmation Policy:
              </strong>{" "}
              Submitting this form creates a visit <em>Request</em> in{" "}
              {COMPANY_INFO.timezone} time. An appointment is confirmed only
              after our sales desk speaks with you.
            </p>
          </div>
        </div>
        <div className="lg:col-span-7">
          <SiteVisitForm />
        </div>
      </section>
    </div>
  );
}
