"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, CONCEPT_GALLERY } from "@/data/prayag-elysium";
import { SWISS_EASE } from "@/components/motion/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

const TOTAL = CONCEPT_GALLERY.length;

export function ArchitectureShowcaseRail() {
  const trackRef = useRef<HTMLElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !trackRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const ctx = gsap.context(() => {
        frameRefs.current.forEach((frame, i) => {
          if (!frame) return;
          gsap.set(frame, {
            clipPath: i === 0 ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
            zIndex: i + 1,
          });
        });
        imgRefs.current.forEach((img, i) => {
          if (!img) return;
          gsap.set(img, {
            scale: i === 0 ? 1.0 : 1.12,
            yPercent: i === 0 ? 0 : 6,
          });
        });

        // Uses CSS sticky instead of GSAP pin:true so React's DOM tree is never reparented
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: trackRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            onUpdate: (self) => {
              const idx = Math.min(
                TOTAL - 1,
                Math.max(0, Math.round(self.progress * (TOTAL - 1)))
              );
              setActiveIndex(idx);
              if (progressBarRef.current) {
                progressBarRef.current.style.transform = `scaleX(${self.progress})`;
              }
            },
          },
        });

        triggerRef.current = tl.scrollTrigger ?? null;

        for (let i = 1; i < TOTAL; i++) {
          const currFrame = frameRefs.current[i];
          const currImg = imgRefs.current[i];
          const prevImg = imgRefs.current[i - 1];
          const label = `step-${i}`;

          if (currFrame) {
            tl.to(
              currFrame,
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1,
                ease: "power2.inOut",
              },
              label
            );
          }
          if (currImg) {
            tl.to(
              currImg,
              {
                scale: 1,
                yPercent: 0,
                duration: 1,
                ease: "power2.out",
              },
              label
            );
          }
          if (prevImg) {
            tl.to(
              prevImg,
              {
                scale: 1.06,
                yPercent: -6,
                duration: 1,
                ease: "power2.inOut",
              },
              label
            );
          }
        }
      }, trackRef);

      return () => {
        triggerRef.current = null;
        ctx.revert();
      };
    });

    return () => mm.revert();
  }, []);

  const jumpToStudy = (idx: number) => {
    setActiveIndex(idx);
    const st = triggerRef.current;
    if (st && window.innerWidth >= 1024) {
      const targetScroll =
        st.start + (st.end - st.start) * (idx / (TOTAL - 1));
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number) => void } }).__lenis;
      if (lenis) {
        lenis.scrollTo(targetScroll);
      } else {
        window.scrollTo({ top: targetScroll, behavior: "smooth" });
      }
    }
  };

  const activeItem = CONCEPT_GALLERY[activeIndex] ?? CONCEPT_GALLERY[0];

  return (
    <section
      ref={trackRef}
      className="relative z-10 bg-[#FFFFFF] border-t border-b border-[#E7E5E0] lg:h-[380svh]"
    >
      {/* Pure CSS Sticky Stage — Immune to React removeChild Pin Errors */}
      <div className="lg:sticky lg:top-0 lg:h-[100svh] mx-auto max-w-[1680px] px-6 md:px-12 py-16 lg:py-0 flex flex-col justify-center">
        {/* Desktop Exhibition Stage */}
        <div className="hidden lg:grid grid-cols-12 gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="col-span-4 flex flex-col justify-between min-h-[540px] py-2">
            <div className="space-y-6">
              <h2 className="font-display text-[clamp(2.4rem,4vw,3.9rem)] leading-[0.98] tracking-[-0.038em] text-[#191919]">
                Spatial
                <br />
                Studies
              </h2>
              <p className="text-sm text-[#858585] max-w-xs leading-relaxed">
                Scroll or select a study below to step through Prayag Elysium’s
                architectural atmosphere.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-baseline justify-between border-b border-[#E7E5E0] pb-3">
                <span className="font-display text-3xl tracking-[-0.03em] text-[#191919] tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-[#858585] tabular-nums">
                  of {String(TOTAL).padStart(2, "0")}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: SWISS_EASE }}
                  className="space-y-2 min-h-[84px]"
                >
                  <h3 className="font-display text-2xl tracking-[-0.025em] text-[#191919]">
                    {activeItem.title}
                  </h3>
                  <p className="text-sm text-[#454545] leading-relaxed">
                    {activeItem.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="h-[1px] w-full bg-[#E7E5E0] overflow-hidden">
                <div
                  ref={progressBarRef}
                  style={{ transform: "scaleX(0)", transformOrigin: "left" }}
                  className="h-full bg-[#191919]"
                />
              </div>

              <div className="flex items-center justify-end pt-1">
                <Link
                  href="/gallery"
                  className="inline-flex items-center gap-1.5 text-sm text-[#454545] hover:text-[#191919] transition-colors"
                >
                  All studies <ArrowUpRight className="w-4 h-4 text-[#A88964]" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Full-Aperture Visual Stage */}
          <div className="col-span-8 space-y-5">
            <div className="relative w-full aspect-[16/10] max-h-[68svh] overflow-hidden bg-[#191919]">
              {CONCEPT_GALLERY.map((item, idx) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    frameRefs.current[idx] = el;
                  }}
                  className="absolute inset-0 overflow-hidden will-change-[clip-path]"
                >
                  <div
                    ref={(el) => {
                      imgRefs.current[idx] = el;
                    }}
                    className="relative w-full h-full will-change-transform"
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="66vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-3">
              {CONCEPT_GALLERY.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpToStudy(idx)}
                    aria-label={`View ${item.title}`}
                    className={`group relative aspect-[16/9] overflow-hidden bg-[#F5F4F0] cursor-pointer transition-opacity ${
                      isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt=""
                      fill
                      sizes="14vw"
                      className="object-cover"
                    />
                    <span
                      className={`absolute left-0 right-0 bottom-0 h-[2px] transition-colors ${
                        isActive ? "bg-[#A88964]" : "bg-transparent"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            <p className="text-xs text-[#858585]">
              {COMPANY_INFO.assetDisclaimer}
            </p>
          </div>
        </div>

        {/* Mobile / Tablet Clean Exhibition Stack */}
        <div className="lg:hidden space-y-10">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-4xl tracking-[-0.035em] text-[#191919]">
              Spatial Studies
            </h2>
            <Link
              href="/gallery"
              className="text-sm text-[#454545] underline underline-offset-4 shrink-0"
            >
              All
            </Link>
          </div>

          <div className="space-y-8">
            {CONCEPT_GALLERY.map((item, idx) => (
              <figure key={item.id} className="space-y-3">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#191919]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="94vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="flex items-baseline justify-between gap-4">
                  <span className="font-display text-xl text-[#191919]">
                    {item.title}
                  </span>
                  <span className="text-xs text-[#858585] tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="text-xs text-[#858585]">{COMPANY_INFO.assetDisclaimer}</p>
        </div>
      </div>
    </section>
  );
}
