"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { useEnquiryModal } from "@/components/interactive/EnquiryModalProvider";
import { COMPANY_INFO } from "@/data/prayag-elysium";
import { SWISS_EASE } from "@/components/motion/MotionPrimitives";

const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/projects/prayag-elysium", label: "Prayag Elysium" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [overDark, setOverDark] = useState(
    pathname === "/projects/prayag-elysium" || pathname === "/about"
  );
  const [scrolled, setScrolled] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { openEnquiry } = useEnquiryModal();

  useEffect(() => {
    const evaluateTheme = () => {
      setScrolled(window.scrollY > 40);
      const darkBands = document.querySelectorAll<HTMLElement>(
        "[data-header-theme='dark']"
      );
      let isDark = false;
      for (const el of darkBands) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 48 && rect.bottom >= 48) {
          isDark = true;
          break;
        }
      }
      setOverDark(isDark);
    };

    evaluateTheme();
    window.addEventListener("scroll", evaluateTheme, { passive: true });
    window.addEventListener("resize", evaluateTheme);
    return () => {
      window.removeEventListener("scroll", evaluateTheme);
      window.removeEventListener("resize", evaluateTheme);
    };
  }, [pathname]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const indicatorHref = hoveredHref ?? pathname;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
          menuOpen
            ? "bg-transparent text-[#F5F4F0] border-b border-transparent"
            : overDark
              ? scrolled
                ? "bg-[#111111]/94 text-[#FFFFFF] border-b border-[#F5F4F0]/12"
                : "bg-gradient-to-b from-[#0E0E0D]/80 via-[#0E0E0D]/38 to-transparent text-[#FFFFFF] border-b border-[#FFFFFF]/12"
              : scrolled
                ? "bg-[#F5F4F0]/96 backdrop-blur-md text-[#191919] border-b border-[#E7E5E0]"
                : "bg-transparent text-[#191919] border-b border-[#191919]/10"
        )}
      >
        <div className="mx-auto max-w-[1680px] px-6 md:px-12 h-[74px] md:h-[82px] flex items-center justify-between gap-8">
          {/* Clean Editorial Wordmark */}
          <Link
            href="/"
            className="inline-flex items-baseline gap-2 font-display font-semibold text-[16px] md:text-[18px] tracking-[0.04em] uppercase whitespace-nowrap shrink-0"
            aria-label="Eternal Realty Home"
          >
            <span>Eternal</span>
            <span className="font-normal opacity-92">Realty</span>
          </Link>

          {/* Spacious Centered Navigation with Sliding Underline Indicator */}
          <nav
            aria-label="Primary navigation"
            onMouseLeave={() => setHoveredHref(null)}
            className="hidden lg:flex items-center gap-9"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              const hasIndicator = indicatorHref === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  className={cn(
                    "relative py-1.5 text-[14px] tracking-[-0.01em] whitespace-nowrap transition-opacity duration-200",
                    isActive
                      ? "opacity-100 font-medium"
                      : "opacity-72 hover:opacity-100"
                  )}
                >
                  {link.label}
                  {hasIndicator && (
                    <motion.span
                      layoutId="header-active-line"
                      transition={{ duration: 0.32, ease: SWISS_EASE }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#A88964]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Calm Right Actions */}
          <div className="flex items-center gap-6 shrink-0">
            <button
              type="button"
              data-cursor="Open"
              onClick={() =>
                openEnquiry({
                  source: "Cost Sheet Request",
                  title: "Cost Sheet",
                  subtitle:
                    "Request authorized pricing and availability for Prayag Elysium directly from Eternal Realty.",
                })
              }
              className="hidden md:inline-flex items-center text-[13px] tracking-[0.01em] opacity-80 hover:opacity-100 cursor-pointer transition-opacity whitespace-nowrap"
            >
              Cost Sheet
            </button>

            <Link
              href="/schedule-visit"
              className={cn(
                "hidden sm:inline-flex items-center gap-2 px-5 h-10 text-[13px] font-medium transition-colors whitespace-nowrap",
                overDark && !menuOpen
                  ? "bg-[#FFFFFF] text-[#191919] hover:bg-[#F5F4F0]"
                  : "bg-[#191919] text-[#FFFFFF] hover:bg-[#353535]"
              )}
            >
              Book Visit
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((p) => !p)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className="lg:hidden w-10 h-10 flex flex-col items-end justify-center gap-1.5 cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <>
                  <span className="block w-6 h-[1.5px] bg-current" />
                  <span className="block w-4 h-[1.5px] bg-current" />
                </>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Spacious Full-Screen Mobile Navigation */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: 0.55, ease: SWISS_EASE }}
            className="fixed inset-0 z-40 bg-[#191919] text-[#F5F4F0] overflow-y-auto flex flex-col justify-between px-6 pt-28 pb-10"
          >
            <nav aria-label="Mobile navigation" className="divide-y divide-[#F5F4F0]/12 border-t border-b border-[#F5F4F0]/12">
              {[
                { href: "/", label: "Home" },
                ...NAV_LINKS,
                { href: "/residential", label: "Residential" },
                { href: "/commercial", label: "Commercial" },
              ].map((item, idx) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.45,
                    delay: 0.08 + idx * 0.04,
                    ease: SWISS_EASE,
                  }}
                >
                  <Link
                    href={item.href}
                    className="py-5 font-display text-[32px] leading-tight tracking-[-0.03em] flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-5 h-5 text-[#A88964]" />
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 space-y-5">
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    openEnquiry({
                      source: "Cost Sheet Request",
                      title: "Cost Sheet",
                    });
                  }}
                  className="h-12 border border-[#F5F4F0]/30 text-sm"
                >
                  Cost Sheet
                </button>
                <Link
                  href="/schedule-visit"
                  className="h-12 bg-[#A88964] text-[#191919] text-sm font-medium flex items-center justify-center"
                >
                  Book Visit
                </Link>
              </div>
              <div className="flex items-center justify-between text-xs text-[#858585]">
                <a href={`tel:${COMPANY_INFO.phoneTel}`} className="text-[#F5F4F0] tabular-nums">
                  {COMPANY_INFO.phoneDisplay}
                </a>
                <Link href="/admin">Admin</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
