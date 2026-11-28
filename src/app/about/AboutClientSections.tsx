"use client";

import { ArrowRight } from "lucide-react";
import { useQuoteModal } from "@/components/QuoteModalContext";
import { MagneticWrapper } from "@/components/MagneticButton";

export function AboutClientSections() {
  const { openQuoteModal } = useQuoteModal();
  return (
    <MagneticWrapper>
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="group btn-press btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--navy)] shadow-sm hover:bg-[var(--ivory)] hover:shadow-md"
      >
        <span>Get Free Quote</span>
        <ArrowRight
          className="h-4 w-4 text-[var(--red-600)] transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      </button>
    </MagneticWrapper>
  );
}
