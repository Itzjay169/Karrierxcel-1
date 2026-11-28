"use client";

import { useQuoteModal } from "@/components/QuoteModalContext";

type Variant = "get-quote" | "cta-quote";

export function ServicesClientSections({
  variant,
  serviceTitle,
}: {
  variant: Variant;
  serviceTitle?: string;
}) {
  const { openQuoteModal } = useQuoteModal();

  if (variant === "get-quote") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal(serviceTitle)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--red-600)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-700)] hover:shadow-md"
      >
        Get Quote
      </button>
    );
  }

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
