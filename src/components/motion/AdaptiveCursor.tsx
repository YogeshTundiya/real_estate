"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

type CursorMode = "default" | "rect" | "label";

export function AdaptiveCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [label, setLabel] = useState("");
  const hoveredElRef = useRef<HTMLElement | null>(null);

  const rawX = useMotionValue(-120);
  const rawY = useMotionValue(-120);
  const rawW = useMotionValue(10);
  const rawH = useMotionValue(10);
  const rawR = useMotionValue(999);

  const posSpring = { stiffness: 460, damping: 36, mass: 0.28 };
  const sizeSpring = { stiffness: 420, damping: 34, mass: 0.32 };

  const x = useSpring(rawX, posSpring);
  const y = useSpring(rawY, posSpring);
  const width = useSpring(rawW, sizeSpring);
  const height = useSpring(rawH, sizeSpring);
  const borderRadius = useSpring(rawR, sizeSpring);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);

    const resetToDefault = (clientX: number, clientY: number) => {
      hoveredElRef.current = null;
      setMode("default");
      setLabel("");
      rawW.set(10);
      rawH.set(10);
      rawR.set(999);
      rawX.set(clientX);
      rawY.set(clientY);
    };

    const syncRect = (el: HTMLElement) => {
      const rect = el.getBoundingClientRect();
      const pad = 8;
      rawW.set(rect.width + pad);
      rawH.set(rect.height + pad);
      rawR.set(0);
      rawX.set(rect.left + rect.width / 2);
      rawY.set(rect.top + rect.height / 2);
    };

    const onMove = (e: MouseEvent) => {
      setVisible(true);
      const target = e.target as HTMLElement | null;

      // Contextual image / gallery cursor
      const labeled = target?.closest<HTMLElement>("[data-cursor]");
      if (labeled) {
        hoveredElRef.current = labeled;
        const text = labeled.getAttribute("data-cursor") || "View";
        const size = text.length > 5 ? 76 : 66;
        setMode("label");
        setLabel(text);
        rawW.set(size);
        rawH.set(size);
        rawR.set(999);
        rawX.set(e.clientX);
        rawY.set(e.clientY);
        return;
      }

      // Snap cleanly to the actual outer box of any button/link/tab
      const interactive = target?.closest<HTMLElement>(
        "[data-cursor-box], a, button, [role='tab']"
      );
      if (interactive) {
        const rect = interactive.getBoundingClientRect();
        if (rect.width >= 20 && rect.width <= 380 && rect.height >= 24 && rect.height <= 96) {
          hoveredElRef.current = interactive;
          setMode("rect");
          setLabel("");
          syncRect(interactive);
          return;
        }
      }

      resetToDefault(e.clientX, e.clientY);
    };

    const onLeave = () => setVisible(false);

    const onScroll = () => {
      if (hoveredElRef.current && hoveredElRef.current.isConnected) {
        // Keep rect locked smoothly during subtle scroll or release
        setMode("default");
        rawW.set(10);
        rawH.set(10);
        rawR.set(999);
        hoveredElRef.current = null;
      }
    };

    const onClick = (e: MouseEvent) => {
      // Release contextual pill cleanly when triggering drawers or route transitions
      resetToDefault(e.clientX, e.clientY);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("click", onClick, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("click", onClick);
    };
  }, [rawH, rawR, rawW, rawX, rawY]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x,
        y,
        width,
        height,
        borderRadius,
        translateX: "-50%",
        translateY: "-50%",
        opacity: visible ? 1 : 0,
      }}
      className={`fixed top-0 left-0 z-[130] pointer-events-none flex items-center justify-center transition-opacity duration-200 ${
        mode === "label"
          ? "bg-[#191919] text-[#F5F4F0] border border-[#A88964]/75"
          : mode === "rect"
            ? "border-[1.5px] border-[#A88964] bg-transparent"
            : "bg-[#A88964] mix-blend-difference"
      }`}
    >
      {mode === "label" && (
        <span className="text-[10px] uppercase tracking-[0.14em] font-medium select-none">
          {label}
        </span>
      )}
    </motion.div>
  );
}
