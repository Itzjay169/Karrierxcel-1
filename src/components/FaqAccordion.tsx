"use client";

import { useId, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Plus } from "lucide-react";
import { FAQS } from "@/data/content";
import { MotionReveal } from "./MotionReveal";

/**
 * Height-animated accessible FAQ accordion rendered across Home and Services pages.
 */
export function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const instanceId = useId();

  return (
    <div
      className="space-y-3"
      role="region"
      aria-label="Frequently Asked Questions"
    >
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        const btnId = `${instanceId}-btn-${faq.id}`;
        const panelId = `${instanceId}-panel-${faq.id}`;

        return (
          <MotionReveal key={faq.id}>
            <div
              className={`overflow-hidden rounded-xl border bg-white shadow-xs transition-colors duration-200 ${
                isOpen
                  ? "border-[var(--red-600)]/40 shadow-sm"
                  : "border-[var(--border)] hover:border-[var(--navy)]/30"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                id={btnId}
                className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-[var(--ink)] transition-colors duration-200 hover:text-[var(--red-700)]"
              >
                <span>{faq.question}</span>
                <span
                  className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors duration-200 ${
                    isOpen
                      ? "bg-[var(--red-600)] text-white"
                      : "bg-[var(--ivory)] text-[var(--navy)]"
                  }`}
                  aria-hidden="true"
                >
                  <Plus
                    className={`h-4 w-4 transition-transform duration-200 ${
                      isOpen ? "rotate-45" : "rotate-0"
                    }`}
                  />
                </span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <m.div
                    key="faq-content"
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-[var(--border)]/60 px-5 pb-5 pt-3 text-sm leading-relaxed text-[var(--text)]">
                      {faq.answer}
                    </p>
                  </m.div>
                )}
              </AnimatePresence>
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}
