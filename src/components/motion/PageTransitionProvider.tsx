"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface TransitionContextValue {
  navigate: (href: string) => void;
}

const PageTransitionContext = createContext<TransitionContextValue>({
  navigate: () => {},
});

export function usePageTransition() {
  return useContext(PageTransitionContext);
}

/**
 * Pure advancing 45-degree diagonal polygon sweeping smoothly from the
 * top-right corner (s = 0) across the main diagonal (s = 100) to full screen (s = 200).
 * Keeps 5 vertices throughout so CSS interpolation never glitches.
 */
function computeDiagonalPolygon(s: number): string {
  const clamped = Math.max(0, Math.min(200, s));
  if (clamped <= 100) {
    const a = (100 - clamped).toFixed(2);
    const b = clamped.toFixed(2);
    return `polygon(${a}% 0%, 100% 0%, 100% ${b}%, 100% ${b}%, ${a}% 0%)`;
  }
  const k = clamped - 100;
  const c = (100 - k).toFixed(2);
  const d = k.toFixed(2);
  return `polygon(0% 0%, 100% 0%, 100% 100%, ${c}% 100%, 0% ${d}%)`;
}

function stripDuplicateIds(root: HTMLElement) {
  root.removeAttribute("id");
  const withIds = root.querySelectorAll("[id]");
  for (const node of withIds) {
    node.removeAttribute("id");
  }
  // Prevent cloned iframes from re-fetching or flashing while frozen
  const iframes = root.querySelectorAll("iframe");
  for (const frame of iframes) {
    const placeholder = document.createElement("div");
    placeholder.style.width = "100%";
    placeholder.style.height = "100%";
    placeholder.style.background = "#ECEAE4";
    frame.replaceWith(placeholder);
  }
}

export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const incomingStageRef = useRef<HTMLDivElement>(null);
  const outgoingHostRef = useRef<HTMLDivElement>(null);
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const safetyTimerRef = useRef<number | null>(null);
  const isTransitioningRef = useRef(false);
  const pendingPathRef = useRef<string | null>(null);
  const lastPathnameRef = useRef(pathname);

  const cleanupTransition = useCallback(() => {
    if (safetyTimerRef.current !== null) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = null;
    }
    if (activeTlRef.current) {
      activeTlRef.current.kill();
      activeTlRef.current = null;
    }

    const host = outgoingHostRef.current;
    if (host) {
      host.innerHTML = "";
      gsap.set(host, { clearProps: "transform,filter,opacity,willChange" });
      host.style.display = "none";
      host.style.visibility = "hidden";
    }

    const stage = incomingStageRef.current;
    if (stage) {
      gsap.set(stage, {
        clearProps:
          "clipPath,transform,willChange,position,zIndex,inset,top,left,width,height,overflow",
      });
    }

    document.body.style.overflow = "";
    const lenis = (window as unknown as { __lenis?: { start: () => void } }).__lenis;
    lenis?.start();

    isTransitioningRef.current = false;
    pendingPathRef.current = null;

    // Recalculate all ScrollTriggers and header contrast once sticky layout is restored cleanly
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      window.dispatchEvent(new Event("scroll"));
    });
  }, []);

  const freezeOutgoingSnapshot = useCallback(() => {
    const stage = incomingStageRef.current;
    const host = outgoingHostRef.current;
    if (!stage || !host) return false;

    const scrollY = window.scrollY;
    const clone = stage.cloneNode(true) as HTMLElement;
    stripDuplicateIds(clone);

    // Position frozen clone at exact visual scroll offset inside fixed viewport frame
    clone.style.position = "absolute";
    clone.style.top = `${-scrollY}px`;
    clone.style.left = "0";
    clone.style.width = "100%";
    clone.style.pointerEvents = "none";

    host.innerHTML = "";
    host.appendChild(clone);
    host.style.display = "block";
    host.style.visibility = "visible";
    gsap.set(host, {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      filter: "brightness(1)",
      willChange: "transform, filter",
    });

    // Immediately lock incoming stage to viewport-sized top-right corner before route swap
    gsap.set(stage, {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100svh",
      overflow: "hidden",
      zIndex: 30,
      clipPath: computeDiagonalPolygon(0),
      willChange: "clip-path, transform",
    });

    return true;
  }, []);

  const navigate = useCallback(
    (href: string) => {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      // Normalize target path for comparison
      let targetUrl: URL;
      try {
        targetUrl = new URL(href, window.location.origin);
      } catch {
        router.push(href);
        return;
      }

      if (targetUrl.origin !== window.location.origin) {
        window.location.href = href;
        return;
      }

      // Same-page anchor or exact same route — skip diagonal route transition
      if (targetUrl.pathname === pathname) {
        if (targetUrl.hash) {
          const anchor = document.querySelector(targetUrl.hash);
          anchor?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
        }
        return;
      }

      // Admin uses its own separate layout; navigate cleanly without public snapshot
      if (targetUrl.pathname.startsWith("/admin") || reduced) {
        router.push(targetUrl.pathname + targetUrl.search + targetUrl.hash);
        return;
      }

      // If another transition is already mid-flight, reset cleanly before starting the new one
      if (isTransitioningRef.current) {
        cleanupTransition();
      }

      isTransitioningRef.current = true;
      pendingPathRef.current = targetUrl.pathname;

      const lenis = (window as unknown as { __lenis?: { stop: () => void } }).__lenis;
      lenis?.stop();
      document.body.style.overflow = "hidden";

      freezeOutgoingSnapshot();

      // Safety fallback in case navigation fails or stalls
      safetyTimerRef.current = window.setTimeout(() => {
        cleanupTransition();
      }, 3600);

      // Slight 90ms tactile navigation response before triggering route swap
      window.setTimeout(() => {
        router.push(targetUrl.pathname + targetUrl.search + targetUrl.hash);
      }, 90);
    },
    [cleanupTransition, freezeOutgoingSnapshot, pathname, router]
  );

  // Global single-listener capture for all internal <a> / <Link> clicks
  useEffect(() => {
    const onDocumentClick = (e: MouseEvent) => {
      if (
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey ||
        e.altKey
      ) {
        return;
      }

      const target = e.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        anchor.hasAttribute("download") ||
        (anchor.target && anchor.target !== "_self")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (url.pathname === pathname) return;
      if (url.pathname.startsWith("/admin")) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      if (reduced) return;

      e.preventDefault();
      navigate(url.pathname + url.search + url.hash);
    };

    document.addEventListener("click", onDocumentClick, { capture: true });
    return () => {
      document.removeEventListener("click", onDocumentClick, { capture: true });
    };
  }, [navigate, pathname]);

  // Run the smooth diagonal corner-drop reveal as soon as the new pathname renders
  useEffect(() => {
    if (lastPathnameRef.current === pathname) return;
    lastPathnameRef.current = pathname;

    const stage = incomingStageRef.current;
    const host = outgoingHostRef.current;
    if (!stage) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) {
      cleanupTransition();
      return;
    }

    const isMobile = window.innerWidth < 768;
    const duration = isMobile ? 0.85 : 1.05;
    const dropX = isMobile ? 18 : 34;
    const dropY = isMobile ? -18 : -34;
    const hasOutgoingSnapshot = Boolean(host && host.childElementCount > 0);

    // Wait 2 animation frames so the incoming Next.js route is painted at scroll y = 0
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      raf2 = requestAnimationFrame(() => {
        const proxy = { s: 0 };

        gsap.set(stage, {
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100svh",
          overflow: "hidden",
          zIndex: 30,
          clipPath: computeDiagonalPolygon(0),
          x: dropX,
          y: dropY,
          willChange: "clip-path, transform",
        });

        const tl = gsap.timeline({
          onComplete: () => {
            cleanupTransition();
          },
        });

        // 1. Incoming page unfolds diagonally from top-right corner across full screen
        tl.to(
          proxy,
          {
            s: 200,
            duration,
            ease: "power3.inOut",
            onUpdate: () => {
              stage.style.clipPath = computeDiagonalPolygon(proxy.s);
            },
          },
          0
        );

        // 2. Incoming architectural sheet settles smoothly diagonally into natural position
        tl.to(
          stage,
          {
            x: 0,
            y: 0,
            duration: duration + 0.12,
            ease: "expo.out",
          },
          0
        );

        // 3. Outgoing page underneath responds smoothly in the opposite diagonal direction
        if (hasOutgoingSnapshot && host) {
          tl.to(
            host,
            {
              x: isMobile ? -16 : -32,
              y: isMobile ? 12 : 24,
              scale: 0.982,
              filter: "brightness(0.9)",
              duration,
              ease: "power3.inOut",
            },
            0
          );
        }

        activeTlRef.current = tl;
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [cleanupTransition, pathname]);

  return (
    <PageTransitionContext.Provider value={{ navigate }}>
      {/* Frozen Outgoing Page Layer (stays visible underneath while incoming page covers it) */}
      <div
        ref={outgoingHostRef}
        aria-hidden="true"
        style={{ display: "none", visibility: "hidden" }}
        className="fixed inset-0 z-20 overflow-hidden pointer-events-none"
      />

      {/* Active / Incoming Page Layer */}
      <div
        ref={incomingStageRef}
        className="relative z-10 flex-1 flex flex-col bg-[#F5F4F0]"
      >
        {children}
      </div>
    </PageTransitionContext.Provider>
  );
}
