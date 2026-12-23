import { readStore } from "@/lib/store";
import { ProjectQuickActions } from "@/components/interactive/ProjectQuickActions";
import { CadFramePins, SplitLines } from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Residential Apartments — 1, 2 & 3 BHK",
};

export const dynamic = "force-dynamic";

export default async function ResidentialPage() {
  const store = await readStore();
  const units = store.inventory.filter((u) => u.category === "Residential");

  return (
    <div className="bg-[#F5F4F0]">
      <section className="swiss-shell pt-28 md:pt-36 pb-20 px-6 md:px-12 space-y-12">
        <div className="max-w-3xl space-y-4">
          <SplitLines
            as="h1"
            immediate
            lines={["Residential", "Apartments."]}
            className="font-display text-[clamp(2.5rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.038em] uppercase"
          />
          <p className="text-[16px] text-[#454545] leading-relaxed">
            1 BHK, 2 BHK, and 3 BHK apartments at Prayag Elysium, Bhavnagar.
            Request verified floor plans and authorized cost sheets directly from
            our sales office.
          </p>
        </div>

        <div className="relative divide-y divide-[#E7E5E0] border border-[#E7E5E0] bg-[#FFFFFF]">
          <CadFramePins top bottom />
          {units.map((u) => (
            <div key={u.id} className="p-8 md:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-4 space-y-1.5">
                <span className="text-[11px] uppercase tracking-[0.12em] text-[#A88964]">
                  {u.status}
                </span>
                <h2 className="font-display text-3xl tracking-[-0.025em]">{u.name}</h2>
                <p className="text-xs text-[#858585]">{u.priceLabel}</p>
              </div>
              <p className="lg:col-span-5 text-sm text-[#454545] leading-relaxed">
                {u.description}
              </p>
              <div className="lg:col-span-3 flex lg:justify-end">
                <ProjectQuickActions configuration={u.configuration} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
