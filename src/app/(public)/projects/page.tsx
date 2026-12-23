import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/prayag-elysium";
import {
  CadFramePins,
  ModularAction,
  SplitLines,
} from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Projects",
  description:
    "Explore Prayag Elysium — the flagship residential and commercial development by Eternal Realty India Private Limited in Bhavnagar, Gujarat.",
};

export default function ProjectsPage() {
  return (
    <div className="bg-[#F5F4F0]">
      <section className="swiss-shell pt-28 md:pt-36 pb-20 px-6 md:px-12 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#E7E5E0] pb-10">
          <div className="lg:col-span-8">
            <SplitLines
              as="h1"
              immediate
              lines={["Selected", "Developments."]}
              className="font-display text-[clamp(2.7rem,6.2vw,5.4rem)] leading-[0.95] tracking-[-0.038em] uppercase text-[#191919]"
            />
          </div>
          <p className="lg:col-span-4 text-[15px] text-[#454545] leading-relaxed">
            Residential apartments and commercial retail spaces by{" "}
            {COMPANY_INFO.legalName} in Bhavnagar, Gujarat.
          </p>
        </div>

        <div className="relative bg-[#FFFFFF] border border-[#E7E5E0]">
          <CadFramePins top bottom />
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <Link
              href="/projects/prayag-elysium"
              className="group lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[#191919] block"
            >
              <Image
                src="/images/hero-elysium.jpg"
                alt="Concept visual for Prayag Elysium"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover editorial-grade-img group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 editorial-warm-wash pointer-events-none" />
            </Link>

            <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-between gap-8">
              <div className="space-y-4">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.12em] text-[#A88964]">
                  <span>Flagship Development</span>
                  <span>RERA Registered</span>
                </div>
                <h2 className="font-display text-4xl tracking-[-0.03em] text-[#191919]">
                  Prayag Elysium
                </h2>
                <p className="text-sm text-[#454545] leading-relaxed">
                  {COMPANY_INFO.address}
                </p>
              </div>

              <div className="divide-y divide-[#E7E5E0] border-t border-b border-[#E7E5E0] text-xs">
                <div className="py-3 flex justify-between">
                  <span className="text-[#858585]">Residential</span>
                  <span className="font-medium text-[#191919]">1, 2 &amp; 3 BHK Apartments</span>
                </div>
                <div className="py-3 flex justify-between">
                  <span className="text-[#858585]">Commercial</span>
                  <span className="font-medium text-[#191919]">Commercial Shops</span>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4">
                <ModularAction
                  label="View Project"
                  href="/projects/prayag-elysium"
                  variant="dark"
                />
                <Link
                  href="/schedule-visit"
                  className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.09em] text-[#454545] hover:text-[#191919]"
                >
                  Schedule Visit <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
