"use client";

import { createElement, useState } from "react";
import Image from "next/image";
import { Layers } from "lucide-react";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryKey,
} from "@/data/services";

interface ServiceImageProps {
  src: string;
  alt: string;
  slug?: string;
  categoryKey?: ServiceCategoryKey;
  eager?: boolean;
  sizes?: string;
  className?: string;
}

const SERVICE_ICON_BY_SLUG = new Map(SERVICES.map((s) => [s.slug, s.icon]));
const CATEGORY_ICON_BY_KEY = new Map(SERVICE_CATEGORIES.map((c) => [c.key, c.icon]));

function renderFallbackGlyph(slug?: string, categoryKey?: ServiceCategoryKey) {
  const Icon =
    (slug ? SERVICE_ICON_BY_SLUG.get(slug) : undefined) ??
    (categoryKey ? CATEGORY_ICON_BY_KEY.get(categoryKey) : undefined) ??
    Layers;
  return createElement(Icon, { className: "h-7 w-7", "aria-hidden": true });
}

/**
 * Manifest-backed responsive service/category poster image rendered inside an explicit
 * `relative aspect-[3/4]` container using `fill` + `object-contain` so full vertical
 * posters remain uncropped across all viewports, with an accessible icon fallback.
 */
export function ServiceImage({
  src,
  alt,
  slug,
  categoryKey,
  eager = false,
  sizes = "(max-width: 640px) calc(100vw - 64px), (max-width: 1024px) calc(50vw - 48px), 360px",
  className = "",
}: ServiceImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = !src || failedSrc === src;
  const isSvg = src.toLowerCase().endsWith(".svg");

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[var(--ivory)] via-[var(--navy-100)] to-[var(--red-100)] p-6 text-center ${className}`}
      >
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[var(--border)] bg-white text-[var(--red-600)] shadow-sm">
          {renderFallbackGlyph(slug, categoryKey)}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager ? "high" : undefined}
      sizes={sizes}
      unoptimized={isSvg ? true : undefined}
      onError={() => {
        if (process.env.NODE_ENV === "development") {
          console.warn(
            `[ServiceImage] Missing or unreadable service image: "${src}" (slug="${slug ?? categoryKey ?? "unknown"}"). Falling back to service icon tile.`,
          );
        }
        setFailedSrc(src);
      }}
      className={`object-contain p-1.5 ${className}`}
    />
  );
}
