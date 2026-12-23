"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export const SWISS_EASE: [number, number, number, number] = [0.11, 0.72, 0, 1];

export function CadFramePins({
  top = true,
  bottom = true,
}: {
  top?: boolean;
  bottom?: boolean;
}) {
  return (
    <>
      {top && (
        <>
          <span className="cad-pin cad-pin-tl" aria-hidden="true" />
          <span className="cad-pin cad-pin-tr" aria-hidden="true" />
        </>
      )}
      {bottom && (
        <>
          <span className="cad-pin cad-pin-bl" aria-hidden="true" />
          <span className="cad-pin cad-pin-br" aria-hidden="true" />
        </>
      )}
    </>
  );
}

export function RevealBlock({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.75, delay, ease: SWISS_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Line-by-line architectural mask reveal using GSAP ScrollTrigger + clean unmount.
 */
export function SplitLines({
  lines,
  as: Tag = "h2",
  className,
  delay = 0,
  immediate = false,
}: {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const innerLines = containerRef.current?.querySelectorAll(".split-line-inner");
      if (!innerLines || innerLines.length === 0) return;

      if (immediate) {
        gsap.fromTo(
          innerLines,
          { yPercent: 138 },
          {
            yPercent: 0,
            duration: 0.92,
            stagger: 0.09,
            delay,
            ease: "power4.out",
          }
        );
      } else {
        gsap.fromTo(
          innerLines,
          { yPercent: 138 },
          {
            yPercent: 0,
            duration: 0.88,
            stagger: 0.08,
            delay,
            ease: "power4.out",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 86%",
              once: true,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, [delay, immediate, lines]);

  return (
    <Tag
      ref={containerRef as React.RefObject<HTMLHeadingElement>}
      className={className}
    >
      {lines.map((line, idx) => (
        <span
          key={idx}
          className="block overflow-hidden pt-[0.06em] pb-[0.24em] -mt-[0.06em] -mb-[0.16em] last:mb-0"
        >
          <span className="split-line-inner block will-change-transform">
            {line}
          </span>
        </span>
      ))}
    </Tag>
  );
}

/**
 * Word-by-word scroll-scrubbed ink illumination for editorial statements.
 */
export function ScrubStatement({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      const spans = ref.current?.querySelectorAll(".scrub-word");
      if (!spans || spans.length === 0) return;

      gsap.fromTo(
        spans,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top 82%",
            end: "bottom 48%",
            scrub: 0.5,
          },
        }
      );
    }, ref);

    return () => ctx.revert();
  }, [text]);

  return (
    <h2 ref={ref} className={className}>
      {words.map((word, idx) => (
        <span key={idx} className="scrub-word inline-block mr-[0.26em]">
          {word}
        </span>
      ))}
    </h2>
  );
}

/**
 * Clip-path + subtle scale-down architectural image frame on scroll.
 */
export function ClipRevealFrame({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      const inner = wrapRef.current?.querySelector(".clip-inner");
      gsap.fromTo(
        wrapRef.current,
        { clipPath: "inset(10% 4% 10% 4%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.05,
          ease: "power3.out",
          scrollTrigger: {
            trigger: wrapRef.current,
            start: "top 85%",
            once: true,
          },
        }
      );

      if (inner) {
        gsap.fromTo(
          inner,
          { scale: 1.1 },
          {
            scale: 1,
            ease: "none",
            scrollTrigger: {
              trigger: wrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.7,
            },
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className={cn("relative overflow-hidden", className)}>
      <div className="clip-inner relative w-full h-full will-change-transform">
        {children}
      </div>
    </div>
  );
}

/**
 * Modular Swiss Dual-Piece Action Button ([LABEL] + [↗]) with subtle magnetic tracking.
 */
export function ModularAction({
  label,
  href,
  onClick,
  variant = "dark",
  external = false,
  className,
}: {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "dark" | "light" | "outline-dark" | "outline-light" | "bronze";
  external?: boolean;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 24, mass: 0.4 });
  const y = useSpring(rawY, { stiffness: 260, damping: 24, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!wrapRef.current) return;
    const rect = wrapRef.current.getBoundingClientRect();
    rawX.set((e.clientX - (rect.left + rect.width / 2)) * 0.14);
    rawY.set((e.clientY - (rect.top + rect.height / 2)) * 0.14);
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const labelStyles = {
    dark: "bg-[#191919] text-[#FFFFFF] group-hover:bg-[#303030]",
    light: "bg-[#FFFFFF] text-[#191919] group-hover:bg-[#F5F4F0]",
    bronze: "bg-[#A88964] text-[#191919] group-hover:bg-[#ba9b75]",
    "outline-dark":
      "border border-[#191919] text-[#191919] bg-transparent group-hover:bg-[#191919] group-hover:text-[#FFFFFF]",
    "outline-light":
      "border border-[#FFFFFF]/45 text-[#FFFFFF] bg-transparent group-hover:bg-[#FFFFFF] group-hover:text-[#191919]",
  }[variant];

  const iconStyles = {
    dark: "bg-[#191919] text-[#A88964] group-hover:bg-[#A88964] group-hover:text-[#191919]",
    light: "bg-[#FFFFFF] text-[#191919] group-hover:bg-[#A88964] group-hover:text-[#191919]",
    bronze: "bg-[#191919] text-[#FFFFFF] group-hover:bg-[#303030]",
    "outline-dark":
      "border border-[#191919] text-[#191919] group-hover:bg-[#A88964] group-hover:border-[#A88964]",
    "outline-light":
      "border border-[#FFFFFF]/45 text-[#FFFFFF] group-hover:bg-[#FFFFFF] group-hover:text-[#191919]",
  }[variant];

  const inner = (
    <span className="inline-flex items-stretch gap-[3px] group">
      <span
        className={cn(
          "px-6 h-11 inline-flex items-center text-[12px] uppercase tracking-[0.09em] font-medium transition-colors duration-300",
          labelStyles
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "w-11 h-11 inline-flex items-center justify-center transition-colors duration-300",
          iconStyles
        )}
        aria-hidden="true"
      >
        <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </span>
    </span>
  );

  return (
    <motion.div
      ref={wrapRef}
      style={{ x, y }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={cn("inline-flex align-middle", className)}
    >
      {href ? (
        external ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-box="true"
            className="inline-flex items-stretch"
          >
            {inner}
          </a>
        ) : (
          <Link
            href={href}
            data-cursor-box="true"
            className="inline-flex items-stretch"
          >
            {inner}
          </Link>
        )
      ) : (
        <button
          type="button"
          onClick={onClick}
          data-cursor-box="true"
          className="inline-flex items-stretch cursor-pointer"
        >
          {inner}
        </button>
      )}
    </motion.div>
  );
}

/**
 * Top Scroll Progress Hairline (adaptive cursor now lives in AdaptiveCursor.tsx).
 */
export function ArchitecturalHud() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] z-[90] pointer-events-none"
    >
      <div
        style={{ transform: `scaleX(${progress})`, transformOrigin: "left" }}
        className="h-full bg-[#A88964] transition-transform duration-75"
      />
    </div>
  );
}
