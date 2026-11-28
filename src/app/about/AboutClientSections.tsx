"use client";

import { useQuoteModal } from "@/components/QuoteModalContext";

export function AboutClientSections() {
  const { openQuoteModal } = useQuoteModal();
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
