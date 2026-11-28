"use client";

import React, { useEffect, useRef, useState } from "react";

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function MotionReveal({
  children,
  className = "",
  delayMs = 0,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let timer: ReturnType<typeof setTimeout> | undefined;
    let revealed = false;

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      observer.disconnect();
      if (delayMs > 0) {
        timer = setTimeout(() => setVisible(true), delayMs);
      } else {
        setVisible(true);
      }
    };

    // Use IntersectionObserver's boundingClientRect (no forced synchronous layout reflow)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        const viewHeight =
          entry.rootBounds?.height || window.innerHeight || 800;
        if (
          entry.isIntersecting ||
          entry.boundingClientRect.top <= viewHeight * 0.98
        ) {
          reveal();
        } else {
          setVisible(false);
        }
      },
      { threshold: 0.02, rootMargin: "0px 0px 40px 0px" },
    );

    observer.observe(el);

    return () => {
      if (timer) clearTimeout(timer);
      observer.disconnect();
    };
  }, [delayMs]);

  return (
    <div
      ref={ref}
      className={`transition-all duration-500 ease-out will-change-transform ${
        visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}
