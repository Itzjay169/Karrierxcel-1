"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";
import { FAQS } from "@/data/content";
import { MotionReveal } from "./MotionReveal";

/**
 * Accessible FAQ accordion rendered across Home and Services pages.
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
            <div className="rounded-xl border border-[var(--border)] bg-white shadow-xs">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                id={btnId}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--red-700)]"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[var(--red-600)] transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={panelId}
                role="region"
                aria-labelledby={btnId}
                hidden={!isOpen}
                className={isOpen ? "px-5 pb-5" : "hidden"}
              >
                <p className="text-sm leading-relaxed text-[var(--text)]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}
