"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { CONCEPT_GALLERY } from "@/data/prayag-elysium";
import { SWISS_EASE } from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const TOTAL = CONCEPT_GALLERY.length;

export function DiagonalGalleryShowcase() {
  const trackRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !trackRef.current || !railRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        const rail = railRef.current;
        if (!rail) return;

        // Glide only the diagonal track smoothly from bottom-left to top-right.
        // Images stay static at 100% fill inside their frames — zero black edge gaps.
        gsap.fromTo(
          rail,
          { xPercent: 2, yPercent: 18 },
          {
            xPercent: -64,
            yPercent: -24,
            ease: "none",
            scrollTrigger: {
              trigger: trackRef.current,
              start: "top top",
              end: "bottom bottom",
              scrub: 0.85,
              onUpdate: (self) => {
                const idx = Math.min(
                  TOTAL - 1,
                  Math.max(0, Math.round(self.progress * (TOTAL - 1)))
                );
                setActiveIdx(idx);
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${self.progress})`;
                }
              },
            },
          }
        );
      }, trackRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  const activeItem = CONCEPT_GALLERY[activeIdx] ?? CONCEPT_GALLERY[0];

  return (
    <div className="bg-[#F5F4F0]">
      {/* Centered Editorial Heading */}
      <section className="mx-auto max-w-[1440px] px-6 md:px-12 pt-32 md:pt-40 pb-12 text-center space-y-4">
        <h1 className="font-display font-medium text-[clamp(2.8rem,6.4vw,5.6rem)] leading-[0.96] tracking-[-0.045em] text-[#191919]">
          Spaces in{" "}
          <span className="font-light text-[#A88964]">Perspective</span>
        </h1>
        <p className="text-[16px] md:text-[17px] text-[#454545] max-w-md mx-auto leading-relaxed">
          Architectural studies for Prayag Elysium, Bhavnagar.
        </p>
      </section>

      {/* Desktop: Pure CSS Sticky Diagonal Track (No GSAP pin:true, No Lightbox) */}
      <section
        ref={trackRef}
        className="hidden lg:block relative h-[280svh] bg-[#F5F4F0]"
      >
        <div className="sticky top-0 h-[92svh] overflow-hidden flex flex-col justify-end px-12 pb-10">
          <div className="absolute inset-0 flex items-center pointer-events-none">
            <div
              ref={railRef}
              className="flex items-center gap-12 pl-[10vw] will-change-transform"
            >
              {CONCEPT_GALLERY.map((item, idx) => (
                <figure
                  key={item.id}
                  style={{
                    marginTop: `${(TOTAL - 1 - idx) * 70 - 120}px`,
                  }}
                  className="shrink-0 w-[44vw] max-w-[660px]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECEAE4]">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="48vw"
                      priority={idx < 2}
                      className="object-cover object-center"
                    />
                  </div>
                  <figcaption className="mt-3.5 flex items-baseline justify-between gap-4">
                    <span className="font-display text-lg tracking-[-0.02em] text-[#191919]">
                      {item.title}
                    </span>
                    <span className="text-sm font-display font-light text-[#858585] tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="relative z-20 space-y-3">
            <div className="flex items-baseline justify-between gap-6">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.28, ease: SWISS_EASE }}
                  className="font-display font-medium text-lg tracking-[-0.02em] text-[#191919]"
                >
                  {activeItem.title}
                </motion.p>
              </AnimatePresence>
              <span className="font-display text-sm text-[#454545] tabular-nums">
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(TOTAL).padStart(2, "0")}
              </span>
            </div>

            <div className="h-[1px] w-full bg-[#E7E5E0] overflow-hidden">
              <div
                ref={progressRef}
                style={{ transform: "scaleX(0)", transformOrigin: "left" }}
                className="h-full bg-[#191919]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mobile / Tablet Clean Vertical Stack */}
      <section className="lg:hidden px-6 pb-20 pt-6 space-y-10">
        {CONCEPT_GALLERY.map((item, idx) => (
          <figure key={item.id} className="space-y-3">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#ECEAE4]">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="94vw"
                className="object-cover object-center"
              />
            </div>
            <figcaption className="flex items-baseline justify-between gap-4">
              <span className="font-display text-xl tracking-[-0.02em] text-[#191919]">
                {item.title}
              </span>
              <span className="text-sm font-display font-light text-[#858585] tabular-nums">
                {String(idx + 1).padStart(2, "0")}
              </span>
            </figcaption>
          </figure>
        ))}
      </section>
    </div>
  );
}
