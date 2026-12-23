import { COMPANY_INFO, VERIFIED_LANDMARKS } from "@/data/prayag-elysium";
import {
  CadFramePins,
  ModularAction,
  SplitLines,
} from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Location — Prayag Elysium",
};

export default function LocationPage() {
  return (
    <div className="bg-[#F5F4F0]">
      <section className="swiss-shell pt-28 md:pt-36 pb-20 px-6 md:px-12 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8 space-y-4">
            <SplitLines
              as="h1"
              immediate
              lines={["Location &", "Landmarks."]}
              className="font-display text-[clamp(2.5rem,5.5vw,4.8rem)] leading-[0.95] tracking-[-0.038em] uppercase"
            />
            <p className="text-[16px] text-[#454545] leading-relaxed max-w-2xl">
              {COMPANY_INFO.address}
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <ModularAction
              label="Get Directions"
              href={COMPANY_INFO.mapsSearchUrl}
              external
              variant="dark"
            />
          </div>
        </div>

        <div className="relative w-full aspect-[16/8] min-h-[320px] bg-[#FFFFFF] border border-[#E7E5E0] overflow-hidden">
          <iframe
            title="Prayag Elysium Corridor Map — Bhavnagar"
            src="https://www.openstreetmap.org/export/embed.html?bbox=72.10%2C21.72%2C72.20%2C21.79&layer=mapnik&marker=21.755%2C72.148"
            className="w-full h-full grayscale-[0.8] border-0"
            loading="lazy"
          />
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-px bg-[#E7E5E0] border border-[#E7E5E0]">
          <CadFramePins top bottom />
          {VERIFIED_LANDMARKS.map((item) => (
            <div key={item.name} className="bg-[#FFFFFF] p-7 space-y-1.5">
              <h2 className="font-display text-xl tracking-[-0.02em]">{item.name}</h2>
              <p className="text-sm text-[#858585]">{item.relation}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
