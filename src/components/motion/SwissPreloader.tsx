"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const BRAND_PRIMARY = "ETERNAL".split("");
const BRAND_SECONDARY = "REALTY".split("");
const SHUTTER_COUNT = 5;

export function SwissPreloader() {
  const [mounted, setMounted] = useState(true);
  const rootRef = useRef<HTMLDivElement>(null);
  const solidVeilRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const lineTrackRef = useRef<HTMLDivElement>(null);
  const lineFillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      sessionStorage.setItem("er_preloader_seen", "1");
      setMounted(false);
      return;
    }

    const rootEl = rootRef.current;
    if (!rootEl) return;

    // Clear flag on fresh document load so HeroShowcase waits for our synchronized shutter reveal
    sessionStorage.removeItem("er_preloader_seen");

    let exitDispatched = false;
    const notifyHeroReveal = () => {
      if (exitDispatched) return;
      exitDispatched = true;
      sessionStorage.setItem("er_preloader_seen", "1");
      window.dispatchEvent(new CustomEvent("er:preloader-exit"));
    };

    const ctx = gsap.context(() => {
      const primaryChars = Array.from(
        rootEl.querySelectorAll<HTMLElement>(".er-loader-char-primary")
      );
      const secondaryChars = Array.from(
        rootEl.querySelectorAll<HTMLElement>(".er-loader-char-secondary")
      );
      const allChars = [...primaryChars, ...secondaryChars];
      const shutters = Array.from(
        rootEl.querySelectorAll<HTMLElement>(".er-loader-shutter")
      );

      gsap.set(allChars, {
        y: 0,
        yPercent: 122,
        rotateZ: 2.5,
        transformOrigin: "left bottom",
      });

      if (lineTrackRef.current) {
        gsap.set(lineTrackRef.current, { opacity: 1 });
      }
      if (lineFillRef.current) {
        gsap.set(lineFillRef.current, {
          scaleX: 0,
          transformOrigin: "left center",
        });
      }

      const tl = gsap.timeline({
        onComplete: () => {
          notifyHeroReveal();
          setMounted(false);
        },
      });

      // Act I: Staggered dual-weight kinetic wordmark entrance + continuous bronze filament
      tl.to(
        primaryChars,
        {
          y: 0,
          yPercent: 0,
          rotateZ: 0,
          duration: 0.64,
          stagger: 0.03,
          ease: "expo.out",
        },
        0.06
      )
        .to(
          secondaryChars,
          {
            y: 0,
            yPercent: 0,
            rotateZ: 0,
            duration: 0.64,
            stagger: 0.03,
            ease: "expo.out",
          },
          0.18
        )
        .to(
          lineFillRef.current,
          {
            scaleX: 1,
            duration: 0.82,
            ease: "power2.inOut",
          },
          0.08
        );

      // Act II: Crisp asymmetric upward character exit roll + filament retraction
      tl.to(
        allChars,
        {
          y: 0,
          yPercent: -124,
          duration: 0.38,
          stagger: 0.014,
          ease: "power3.in",
        },
        0.94
      )
        .set(
          lineFillRef.current,
          { transformOrigin: "right center" },
          0.96
        )
        .to(
          lineFillRef.current,
          {
            scaleX: 0,
            duration: 0.3,
            ease: "power3.in",
          },
          0.96
        )
        .to(
          lineTrackRef.current,
          {
            opacity: 0,
            duration: 0.22,
            ease: "power2.out",
          },
          1.06
        );

      // Act III: Center-out 5-column architectural shutter reveal synchronized with Hero entrance
      tl.add(() => {
        if (solidVeilRef.current) {
          solidVeilRef.current.style.opacity = "0";
        }
        if (stageRef.current) {
          stageRef.current.style.opacity = "0";
        }
        notifyHeroReveal();
      }, 1.12).to(
        shutters,
        {
          yPercent: -102,
          duration: 0.8,
          stagger: {
            each: 0.055,
            from: "center",
          },
          ease: "expo.inOut",
        },
        1.12
      );
    }, rootRef);

    return () => {
      ctx.revert();
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-[120] pointer-events-none overflow-hidden select-none"
    >
      {/* Solid Anti-Seam Obsidian Base Veil During Wordmark Sequence */}
      <div
        ref={solidVeilRef}
        className="absolute inset-0 bg-[#131311]"
      />

      {/* 5 Precision Architectural Vertical Shutters (Parting Center-Out in Act III) */}
      <div className="absolute inset-0 grid grid-cols-5">
        {Array.from({ length: SHUTTER_COUNT }).map((_, idx) => (
          <div
            key={idx}
            className="er-loader-shutter relative h-full bg-[#131311] border-r border-[#F5F4F0]/[0.045] last:border-r-0 -mr-px last:mr-0 will-change-transform"
          />
        ))}
      </div>

      {/* Centered Minimalist Kinetic Wordmark Stage */}
      <div
        ref={stageRef}
        className="relative z-10 h-full w-full flex flex-col items-center justify-center px-6"
      >
        <div className="flex flex-wrap items-baseline justify-center gap-x-[0.55em] gap-y-1 font-display uppercase text-[clamp(1.45rem,3.2vw,2.75rem)] leading-none tracking-[0.22em]">
          {/* ETERNAL — Crisp Warm Ivory SemiBold */}
          <span className="inline-flex text-[#F5F4F0] font-semibold">
            {BRAND_PRIMARY.map((char, idx) => (
              <span
                key={`p-${idx}`}
                className="inline-block overflow-hidden py-[0.14em] -my-[0.14em]"
              >
                <span
                  style={{ transform: "translate3d(0, 124%, 0)" }}
                  className="er-loader-char-primary inline-block will-change-transform"
                >
                  {char}
                </span>
              </span>
            ))}
          </span>

          {/* REALTY — Luminous Champagne-Bronze Light */}
          <span className="inline-flex text-[#C8AE8C] font-light">
            {BRAND_SECONDARY.map((char, idx) => (
              <span
                key={`s-${idx}`}
                className="inline-block overflow-hidden py-[0.14em] -my-[0.14em]"
              >
                <span
                  style={{ transform: "translate3d(0, 124%, 0)" }}
                  className="er-loader-char-secondary inline-block will-change-transform"
                >
                  {char}
                </span>
              </span>
            ))}
          </span>
        </div>

        {/* Continuous Bronze Architectural Progress Filament */}
        <div
          ref={lineTrackRef}
          className="mt-6 w-36 md:w-48 h-px bg-[#F5F4F0]/12 overflow-hidden"
        >
          <div
            ref={lineFillRef}
            style={{ transform: "scaleX(0)", transformOrigin: "left center" }}
            className="h-full w-full bg-[#A88964] will-change-transform"
          />
        </div>
      </div>
    </div>
  );
}
