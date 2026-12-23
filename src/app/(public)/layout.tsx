import { LenisProvider } from "@/components/motion/LenisProvider";
import { SwissPreloader } from "@/components/motion/SwissPreloader";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import { AdaptiveCursor } from "@/components/motion/AdaptiveCursor";
import { ArchitecturalHud } from "@/components/motion/MotionPrimitives";
import { EnquiryModalProvider } from "@/components/interactive/EnquiryModalProvider";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MobileActionBar } from "@/components/layout/MobileActionBar";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <EnquiryModalProvider>
      <SwissPreloader />
      <AdaptiveCursor />
      <ArchitecturalHud />
      <LenisProvider>
        <div className="min-h-screen flex flex-col bg-[#F5F4F0] text-[#191919]">
          <SiteHeader />
          <PageTransitionProvider>
            <main
              id="er-main-content"
              className="relative flex-1 bg-[#F5F4F0]"
            >
              {children}
            </main>
            <SiteFooter />
          </PageTransitionProvider>
          <MobileActionBar />
        </div>
      </LenisProvider>
    </EnquiryModalProvider>
  );
}
