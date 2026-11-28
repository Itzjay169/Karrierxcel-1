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
  priority?: boolean;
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
 * Manifest-backed service/category image with 4:3 container, automatic SVG `unoptimized` handling,
 * and an accessible Lucide fallback tile + dev warning if a client asset file is missing.
 */
export function ServiceImage({
  src,
  alt,
  slug,
  categoryKey,
  priority = false,
  sizes = "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw",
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
      width={800}
      height={600}
      priority={priority}
      loading={priority ? undefined : "lazy"}
      sizes={sizes}
      unoptimized={isSvg}
      onError={() => {
        if (process.env.NODE_ENV === "development") {
          console.warn(
            `[ServiceImage] Missing or unreadable service image: "${src}" (slug="${slug ?? categoryKey ?? "unknown"}"). Falling back to service icon tile.`,
          );
        }
        setFailedSrc(src);
      }}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}
