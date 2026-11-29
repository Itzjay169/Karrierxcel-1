"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, m } from "motion/react";
import { X } from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import { QuoteForm } from "./QuoteForm";
import { useQuoteModal } from "./QuoteModalContext";

export function QuoteModal() {
  const { isOpen, defaultService, closeQuoteModal } = useQuoteModal();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 25);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeQuoteModal();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        const visible = Array.from(focusable).filter(
          (el) => !el.closest(".sr-only"),
        );
        if (visible.length === 0) return;

        const first = visible[0];
        const last = visible[visible.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen, closeQuoteModal]);

  return (
    <AnimatePresence>
      {isOpen && (
        <m.div
          key="quote-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              closeQuoteModal();
            }
          }}
        >
          <m.div
            key="quote-modal-dialog"
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="quote-modal-title"
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative max-h-[92dvh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[var(--border)] bg-white p-4 shadow-2xl sm:p-7"
          >
            <div className="mb-5 flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-3">
                <Image
                  src={SITE_CONFIG.logo.src}
                  alt={SITE_CONFIG.brandName}
                  width={SITE_CONFIG.logo.width}
                  height={SITE_CONFIG.logo.height}
                  className="h-9 w-auto shrink-0"
                />
                <div>
                  <h2
                    id="quote-modal-title"
                    className="text-lg font-bold text-[var(--ink)] sm:text-xl"
                  >
                    Get a Free Consultation &amp; Quote
                  </h2>
                  <p className="text-xs text-[var(--text)]">
                    Select a service and share your goals—our team responds quickly.
                  </p>
                </div>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeQuoteModal}
                aria-label="Close quote modal"
                className="btn-press inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--red-600)] hover:bg-[var(--red-100)] hover:text-[var(--red-700)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <QuoteForm
              defaultService={defaultService}
              source="quote-modal"
              compact
            />
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
