"use client";

import { ArrowUpRight } from "lucide-react";
import { useQuoteModal } from "@/components/QuoteModalContext";
import { ProcessStepper } from "@/components/ProcessStepper";
import { FaqAccordion } from "@/components/FaqAccordion";
import { MagneticWrapper } from "@/components/MagneticButton";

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
      <MagneticWrapper>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="group btn-press btn-shimmer bg-crimson-btn inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg"
        >
          <span>Get Free Quote</span>
          <span
            aria-hidden="true"
            className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-white/20 text-white transition-transform duration-200 group-hover:rotate-45"
          >
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </MagneticWrapper>
    );
  }

  if (variant === "services-cta") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="group btn-press btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--green-700)] shadow-sm hover:bg-[var(--ivory)] hover:shadow-md"
      >
        <span>Get Free Quote</span>
        <ArrowUpRight
          className="h-4 w-4 text-[var(--red-600)] transition-transform duration-200 group-hover:rotate-45"
          aria-hidden="true"
        />
      </button>
    );
  }

  if (variant === "final-cta") {
    return (
      <MagneticWrapper>
        <button
          type="button"
          onClick={() => openQuoteModal()}
          className="group btn-press btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--green-700)] shadow-sm hover:bg-[var(--ivory)] hover:shadow-md"
        >
          <span>Get Free Quote</span>
          <ArrowUpRight
            className="h-4 w-4 text-[var(--red-600)] transition-transform duration-200 group-hover:rotate-45"
            aria-hidden="true"
          />
        </button>
      </MagneticWrapper>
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
