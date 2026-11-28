"use client";

import { ArrowRight } from "lucide-react";
import { useQuoteModal } from "@/components/QuoteModalContext";
import { MagneticWrapper } from "@/components/MagneticButton";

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
      ? "group btn-press btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--red-600)] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--red-700)] hover:shadow-md"
      : "group btn-press btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--navy)] shadow-sm hover:bg-[var(--ivory)] hover:shadow-md";

  return (
    <MagneticWrapper>
      <button
        type="button"
        onClick={() => openQuoteModal(serviceTitle)}
        className={classes}
      >
        <span>{label}</span>
        <ArrowRight
          className={`h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 ${
            variant === "on-light" ? "text-white" : "text-[var(--red-600)]"
          }`}
          aria-hidden="true"
        />
      </button>
    </MagneticWrapper>
  );
}
