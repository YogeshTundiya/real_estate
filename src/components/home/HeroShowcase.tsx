"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { useEnquiryModal } from "@/components/interactive/EnquiryModalProvider";

gsap.registerPlugin(ScrollTrigger);

export function HeroShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const apertureRef = useRef<HTMLDivElement>(null);
  const cameraStageRef = useRef<HTMLDivElement>(null);
  const skyTitleScrollRef = useRef<HTMLDivElement>(null);
  const skyTitleParallaxRef = useRef<HTMLDivElement>(null);
  const wordOneRef = useRef<HTMLSpanElement>(null);
  const wordTwoRef = useRef<HTMLSpanElement>(null);
  const ruleRef = useRef<HTMLDivElement>(null);
  const copyGroupRef = useRef<HTMLDivElement>(null);
  const ctaGroupRef = useRef<HTMLDivElement>(null);
  const { openEnquiry } = useEnquiryModal();

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    let fallbackTimer: number | undefined;
    let pointerCleanup: (() => void) | undefined;

    const ctx = gsap.context(() => {
      // Set poised initial states before entrance plays (content stays visible if JS disabled)
      if (apertureRef.current) {
        gsap.set(apertureRef.current, {
          clipPath: "inset(3.5% 2.2% 3.5% 2.2%)",
        });
      }
      if (cameraStageRef.current) {
        gsap.set(cameraStageRef.current, {
          scale: 1.085,
          transformOrigin: "50% 42%",
        });
      }
      if (wordOneRef.current && wordTwoRef.current) {
        gsap.set([wordOneRef.current, wordTwoRef.current], {
          yPercent: 126,
          opacity: 0.01,
        });
      }
      if (ruleRef.current) {
        gsap.set(ruleRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
        });
      }
      if (copyGroupRef.current) {
        gsap.set(copyGroupRef.current, { opacity: 0, y: 18 });
      }
      if (ctaGroupRef.current) {
        gsap.set(ctaGroupRef.current, { opacity: 0, y: 16 });
      }

      const entranceTl = gsap.timeline({
        paused: true,
        defaults: { ease: "expo.out" },
      });

      if (apertureRef.current) {
        entranceTl.to(
          apertureRef.current,
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            onComplete: () => {
              if (apertureRef.current) {
                gsap.set(apertureRef.current, { clearProps: "clipPath" });
              }
            },
          },
          0
        );
      }

      if (cameraStageRef.current) {
        entranceTl.to(
          cameraStageRef.current,
          {
            scale: 1,
            duration: 1.48,
            ease: "expo.out",
          },
          0
        );
      }

      // Monumental sky headline rises upward from behind the building's alpha-cutout stone crown
      if (wordOneRef.current && wordTwoRef.current) {
        entranceTl.to(
          [wordOneRef.current, wordTwoRef.current],
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.16,
            stagger: 0.1,
            ease: "expo.out",
          },
          0.18
        );
      }

      if (ruleRef.current) {
        entranceTl.to(
          ruleRef.current,
          {
            scaleX: 1,
            duration: 0.9,
            ease: "expo.out",
          },
          0.36
        );
      }

      if (copyGroupRef.current) {
        entranceTl.to(
          copyGroupRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power3.out",
          },
          0.44
        );
      }

      if (ctaGroupRef.current) {
        entranceTl.to(
          ctaGroupRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.82,
            ease: "power3.out",
          },
          0.52
        );
      }

      let played = false;
      const playEntrance = (delaySec = 0.04) => {
        if (played) return;
        played = true;
        if (fallbackTimer !== undefined) {
          window.clearTimeout(fallbackTimer);
        }
        gsap.delayedCall(delaySec, () => {
          entranceTl.play();
        });
      };

      const preloaderAlreadySeen =
        sessionStorage.getItem("er_preloader_seen") === "1";

      if (preloaderAlreadySeen) {
        playEntrance(0.05);
      } else {
        const onPreloaderExit = () => playEntrance(0.08);
        window.addEventListener("er:preloader-exit", onPreloaderExit, {
          once: true,
        });
        fallbackTimer = window.setTimeout(() => playEntrance(0), 1350);
      }

      // Vertical-only depth scroll choreography (never shifts sideways)
      if (skyTitleScrollRef.current) {
        gsap.to(skyTitleScrollRef.current, {
          yPercent: 48,
          ease: "none",
          scrollTrigger: {
            trigger: sectionEl,
            start: "top top",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      }

      if (cameraStageRef.current) {
        gsap.fromTo(
          cameraStageRef.current,
          { yPercent: 0 },
          {
            yPercent: 5,
            ease: "none",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionEl,
              start: "top top",
              end: "bottom top",
              scrub: 0.65,
            },
          }
        );
      }

      // Subtle fine-pointer optical parallax on sky typography relative to the foreground building crown
      const finePointer = window.matchMedia("(pointer: fine)").matches;
      if (finePointer && skyTitleParallaxRef.current) {
        const xTo = gsap.quickTo(skyTitleParallaxRef.current, "x", {
          duration: 0.85,
          ease: "power3.out",
        });
        const yTo = gsap.quickTo(skyTitleParallaxRef.current, "y", {
          duration: 0.85,
          ease: "power3.out",
        });

        const handleMove = (e: PointerEvent) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          xTo(nx * -8);
          yTo(ny * -4);
        };

        const handleLeave = () => {
          xTo(0);
          yTo(0);
        };

        sectionEl.addEventListener("pointermove", handleMove, { passive: true });
        sectionEl.addEventListener("pointerleave", handleLeave);
        pointerCleanup = () => {
          sectionEl.removeEventListener("pointermove", handleMove);
          sectionEl.removeEventListener("pointerleave", handleLeave);
        };
      }
    }, sectionRef);

    return () => {
      if (fallbackTimer !== undefined) {
        window.clearTimeout(fallbackTimer);
      }
      pointerCleanup?.();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 w-full h-[100svh] min-h-[640px] max-h-[1180px] bg-[#F5F4F0] overflow-hidden border-b border-[#E7E5E0]"
    >
      {/* Full-Viewport Architectural Aperture (Centered, Zero Sideways Drift) */}
      <div ref={apertureRef} className="relative w-full h-full overflow-hidden">
        {/* Unified Camera Stage Locking Base Sky Plate (z-10) & Alpha Building Cutout (z-30) in 1:1 Registration */}
        <div
          ref={cameraStageRef}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
          {/* Layer 1 (z-10): Extended-Sky Architectural Master Plate */}
          <div className="absolute inset-0 z-10">
            <Image
              src="/images/hero-elysium-stage.jpg"
              alt="Prayag Elysium residential and commercial architecture on Bhavnagar–Sidsar Road"
              fill
              priority
              quality={92}
              sizes="100vw"
              className="object-cover object-[48%_38%] md:object-[50%_36%]"
            />
          </div>

          {/* Layer 2 (z-20): Monumental Sculptural Display Typography Tucked Behind the Building Crown */}
          <div
            ref={skyTitleScrollRef}
            className="absolute inset-x-0 top-[78px] sm:top-[86px] md:top-[clamp(96px,11svh,132px)] 2xl:top-[clamp(86px,9.6svh,114px)] z-20 px-4 md:px-10 pointer-events-none select-none will-change-transform"
          >
            <div ref={skyTitleParallaxRef} className="mx-auto max-w-[1720px]">
              <h1 className="flex flex-col md:flex-row items-center justify-center md:gap-[0.25em] font-display font-semibold uppercase text-[#191919] tracking-[-0.04em] leading-[0.86] text-[clamp(2.55rem,12.4vw,3.85rem)] md:text-[clamp(4.1rem,8.6vw,9.8rem)]">
                <span className="block overflow-hidden pt-[0.06em] pb-[0.12em] -mt-[0.06em] -mb-[0.12em]">
                  <span
                    ref={wordOneRef}
                    className="block will-change-transform"
                  >
                    Prayag
                  </span>
                </span>
                <span className="block overflow-hidden pt-[0.06em] pb-[0.12em] -mt-[0.06em] -mb-[0.12em]">
                  <span
                    ref={wordTwoRef}
                    className="block will-change-transform"
                  >
                    Elysium
                  </span>
                </span>
              </h1>
            </div>
          </div>

          {/* Layer 3 (z-30): Exact 1:1 Alpha-Matte Building Cutout Occluding the Lower Sky Typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-30 pointer-events-none"
          >
            <Image
              src="/images/hero-elysium-cutout.webp"
              alt=""
              fill
              priority
              quality={94}
              sizes="100vw"
              className="object-cover object-[48%_38%] md:object-[50%_36%]"
            />
          </div>
        </div>

        {/* Localized Plaza Horizon Scrim — Shades Only the Lower Stone Pavement, Preserving Full Facade & Sky Luminosity */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[50%] md:h-[36%] bg-gradient-to-t from-[#0D0D0C]/94 via-[#0D0D0C]/62 md:via-[#0D0D0C]/50 to-transparent"
        />

        {/* Layer 4 (z-40): Grounded Editorial Ledger & Conversion Actions */}
        <div className="relative z-40 h-full flex flex-col justify-end pointer-events-none">
          <div className="mx-auto w-full max-w-[1680px] px-6 md:px-12 pb-[76px] md:pb-10 lg:pb-12 pointer-events-auto">
            <div
              ref={ruleRef}
              aria-hidden="true"
              className="h-px w-full bg-[#F5F4F0]/24 mb-5 md:mb-6 will-change-transform"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-end">
              <div ref={copyGroupRef} className="lg:col-span-7 space-y-1.5">
                <p className="font-display font-medium text-[clamp(1.4rem,2.3vw,2.15rem)] leading-[1.1] tracking-[-0.03em] text-[#F5F4F0]">
                  Spaces that shape life.
                </p>
                <p className="text-[14px] md:text-[15px] leading-[1.56] text-[#F5F4F0]/84 max-w-[54ch]">
                  1, 2 &amp; 3 BHK residences and commercial shops by Eternal
                  Realty, beside ISKCON Temple on Bhavnagar–Sidsar Road.
                </p>
              </div>

              <div
                ref={ctaGroupRef}
                className="lg:col-span-5 flex flex-wrap items-center lg:justify-end gap-x-6 gap-y-3"
              >
                <Link
                  href="/projects/prayag-elysium"
                  data-cursor-box="true"
                  className="inline-flex items-center gap-2 px-6 h-11 bg-[#F5F4F0] text-[#191919] text-[13.5px] font-medium hover:bg-[#FFFFFF] transition-colors duration-200 whitespace-nowrap"
                >
                  Explore Prayag Elysium
                  <ArrowUpRight className="w-4 h-4" />
                </Link>

                <button
                  type="button"
                  data-cursor="Open"
                  onClick={() =>
                    openEnquiry({
                      source: "Cost Sheet Request",
                      title: "Cost Sheet",
                      subtitle:
                        "Request authorized pricing and availability directly from Eternal Realty.",
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#F5F4F0] border-b border-[#F5F4F0]/45 hover:border-[#F5F4F0] pb-0.5 cursor-pointer transition-colors duration-200 whitespace-nowrap"
                >
                  Request Cost Sheet
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#D6B892]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
