"use client";

import React, { useEffect, useState } from "react";
import {
  domAnimation,
  LazyMotion,
  MotionConfig,
  m,
  useMotionValue,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUp } from "lucide-react";

/**
 * Top thin Crimson -> Gold -> Navy scroll progress bar (GPU scaleX transform).
 */
function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[3px] origin-left bg-gradient-to-r from-[var(--red-600)] via-[var(--gold)] to-[var(--navy)]"
    />
  );
}

/**
 * Desktop-only (pointer: fine, hover: hover) subtle custom cursor follower.
 * Uses MotionValues (zero React re-renders) and hides under prefers-reduced-motion.
 */
function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverInteractive, setHoverInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const springX = useSpring(cursorX, { stiffness: 420, damping: 32 });
  const springY = useSpring(cursorY, { stiffness: 420, damping: 32 });

  useEffect(() => {
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!finePointer || reducedMotion) {
      return;
    }

    const rafEnable = requestAnimationFrame(() => setEnabled(true));

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest(
          'a, button, [role="button"], [role="tab"], input, select, textarea, label',
        ),
      );
      setHoverInteractive(isInteractive);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      cancelAnimationFrame(rafEnable);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [cursorX, cursorY]);

  if (!enabled || !visible) {
    return null;
  }

  return (
    <m.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
      }}
      className={`pointer-events-none fixed left-0 top-0 z-50 -ml-4 -mt-4 hidden h-8 w-8 rounded-full border transition-[transform,border-color,background-color] duration-150 lg:block ${
        hoverInteractive
          ? "scale-125 border-[var(--red-600)]/60 bg-[var(--red-600)]/10"
          : "border-[var(--navy)]/30 bg-transparent"
      }`}
    />
  );
}

/**
 * Floating Back-to-Top button appearing cleanly above WhatsApp button after scrolling.
 */
function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      type="button"
      onClick={() => {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
      }}
      aria-label="Back to top"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
      className={`fixed bottom-[76px] right-5 z-30 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[var(--navy)] text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-600)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--navy)] ${
        show
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}

/**
 * Global lean motion wrapper using LazyMotion (domAnimation) + OS reduced-motion support.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <LazyMotion features={domAnimation}>
      <MotionConfig reducedMotion="user">
        <ScrollProgressBar />
        <CustomCursor />
        {children}
        <BackToTopButton />
      </MotionConfig>
    </LazyMotion>
  );
}
