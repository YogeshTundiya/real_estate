import { PRAYAG_CONFIGURATIONS } from "@/data/prayag-elysium";
import { ProjectQuickActions } from "@/components/interactive/ProjectQuickActions";
import { CadFramePins, SplitLines } from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Floor Plans",
};

export default function FloorPlansPage() {
  return (
    <div className="bg-[#F5F4F0]">
      <section className="swiss-shell pt-28 md:pt-36 pb-20 px-6 md:px-12 space-y-12">
        <div className="max-w-3xl space-y-4">
          <SplitLines
            as="h1"
            immediate
            lines={["Sanctioned", "Floor Plans."]}
            className="font-display text-[clamp(2.5rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.038em] uppercase"
          />
          <p className="text-[16px] text-[#454545] leading-relaxed">
            Official floor plans for Prayag Elysium are not approximated online.
            Request verified PDF layout sheets directly from Eternal Realty India
            Private Limited.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-px bg-[#E7E5E0] border border-[#E7E5E0]">
          <CadFramePins top bottom />
          {PRAYAG_CONFIGURATIONS.map((cfg) => (
            <div key={cfg.id} className="bg-[#FFFFFF] p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-[11px] uppercase tracking-[0.12em] text-[#858585]">
                  {cfg.category}
                </p>
                <h2 className="font-display text-2xl tracking-[-0.02em]">{cfg.name}</h2>
                <p className="text-sm text-[#454545]">
                  Official layout sheet shared directly upon validated enquiry.
                </p>
              </div>
              <ProjectQuickActions configuration={cfg.configuration} />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
