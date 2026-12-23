import { PropertyMatchmaker } from "@/components/interactive/PropertyMatchmaker";
import { SplitLines } from "@/components/motion/MotionPrimitives";

export const metadata = {
  title: "Property Matchmaker",
};

export default function MatchmakerPage() {
  return (
    <div className="bg-[#F5F4F0]">
      <section className="swiss-shell pt-28 md:pt-36 pb-20 px-6 md:px-12 space-y-12">
        <div className="max-w-2xl space-y-4">
          <SplitLines
            as="h1"
            immediate
            lines={["Guided Property", "Matchmaker."]}
            className="font-display text-[clamp(2.5rem,5.2vw,4.5rem)] leading-[0.96] tracking-[-0.038em] uppercase"
          />
          <p className="text-[15px] text-[#454545] leading-relaxed">
            Six concise steps to match your requirement with Prayag Elysium’s 1
            BHK, 2 BHK, 3 BHK, or Commercial Shop offerings.
          </p>
        </div>
        <PropertyMatchmaker />
      </section>
    </div>
  );
}
