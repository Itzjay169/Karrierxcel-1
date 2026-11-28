"use client";

import { useQuoteModal } from "@/components/QuoteModalContext";

interface ServicesCtaProps {
  serviceTitle?: string;
  label?: string;
  variant?: "on-red" | "on-light";
}

export function ServicesCta({
  serviceTitle,
  label = "Get Free Quote",
  variant = "on-red",
}: ServicesCtaProps) {
  const { openQuoteModal } = useQuoteModal();

  const classes =
    variant === "on-light"
      ? "inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--red-600)] px-7 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-700)] hover:shadow-md"
      : "inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--red-600)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md";

  return (
    <button
      type="button"
      onClick={() => openQuoteModal(serviceTitle)}
      className={classes}
    >
      {label}
    </button>
  );
}
