import { HeroShowcase } from "@/components/home/HeroShowcase";
import {
  BrandIntroSection,
  FeaturedProjectSection,
  FinalStatementSection,
  LocationSection,
  PhilosophySection,
  PropertyDiscoverySection,
} from "@/components/home/HomeSections";
import { JourneySection } from "@/components/home/JourneySection";
import { ArchitectureShowcaseRail } from "@/components/home/ArchitectureShowcaseRail";
import { readStore } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const store = await readStore();

  return (
    <>
      <HeroShowcase />
      <BrandIntroSection />
      <PhilosophySection />
      <JourneySection />
      <FeaturedProjectSection />
      <PropertyDiscoverySection units={store.inventory} />
      <ArchitectureShowcaseRail />
      <LocationSection />
      <FinalStatementSection />
    </>
  );
}
