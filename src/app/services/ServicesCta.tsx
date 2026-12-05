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
      ? "group btn-3d-red btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white"
      : "group btn-3d-white btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-white/80 px-7 py-3 text-sm font-semibold text-[var(--red-700)]";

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
