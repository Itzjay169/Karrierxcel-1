"use client";

import React from "react";
import { m } from "motion/react";

/**
 * Fast, non-blocking route transition wrapper.
 * Keeps initial SSR opacity at 0.98 so first-paint LCP is never delayed.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <m.div
      initial={{ opacity: 0.98, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
