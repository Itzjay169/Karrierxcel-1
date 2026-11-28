"use client";

import { useQuoteModal } from "@/components/QuoteModalContext";
import { ProcessStepper } from "@/components/ProcessStepper";
import { FaqAccordion } from "@/components/FaqAccordion";

type Variant =
  | "hero-cta"
  | "services-cta"
  | "final-cta"
  | "process-stepper"
  | "faq-accordion";

export function HomeClientSections({ variant }: { variant: Variant }) {
  const { openQuoteModal } = useQuoteModal();

  if (variant === "hero-cta") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--red-600)] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-700)] hover:shadow-lg"
      >
        Get Free Quote
      </button>
    );
  }

  if (variant === "services-cta") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--red-600)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        Get Free Quote
      </button>
    );
  }

  if (variant === "final-cta") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--red-600)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        Get Free Quote
      </button>
    );
  }

  if (variant === "process-stepper") {
    return <ProcessStepper />;
  }

  if (variant === "faq-accordion") {
    return <FaqAccordion />;
  }

  return null;
}
