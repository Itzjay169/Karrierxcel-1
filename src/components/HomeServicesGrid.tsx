"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { ServiceImage } from "@/components/ServiceImage";
import { TiltCard3D } from "@/components/TiltCard3D";
import { MAIN_SERVICE_CATEGORIES } from "@/data/services";

/**
 * Responsive 6-category Services showcase:
 * - Mobile (< 640px): horizontal side-by-side snap carousel with prev/next & dot controls
 * - Tablet (640px–1023px): 2-column balanced grid
 * - Desktop (1024px+): 3-column balanced grid
 */
export function HomeServicesGrid() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = MAIN_SERVICE_CATEGORIES.length;

  const scrollToIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(total - 1, nextIdx));
    const track = trackRef.current;
    const item = itemRefs.current[clamped];
    if (!track || !item) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    track.scrollTo({
      left: item.offsetLeft - track.offsetLeft,
      behavior: reducedMotion ? "auto" : "smooth",
    });
    setActiveIndex(clamped);
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const currentLeft = track.scrollLeft + track.offsetLeft;
    let closest = 0;
    let minDiff = Infinity;

    itemRefs.current.forEach((node, idx) => {
      if (!node) return;
      const diff = Math.abs(node.offsetLeft - currentLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closest = idx;
      }
    });

    if (closest !== activeIndex) {
      setActiveIndex(closest);
    }
  };

  return (
    <div className="mt-10 sm:mt-12">
      <div
        ref={trackRef}
        onScroll={handleTrackScroll}
        className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 lg:grid-cols-3"
      >
        {MAIN_SERVICE_CATEGORIES.map((cat, idx) => {
          const CatIcon = cat.icon;
          return (
            <div
              key={cat.key}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className="w-[78vw] max-w-[290px] shrink-0 snap-start min-[460px]:w-[47%] min-[460px]:max-w-none sm:w-auto sm:max-w-none"
            >
              <MotionReveal delayMs={(idx % 3) * 60} className="h-full">
                <TiltCard3D className="h-full rounded-2xl">
                  <article className="group card-hover-lift flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-4 shadow-xs hover:border-[var(--green-100)] hover:shadow-lg sm:p-5">
                    <div className="relative mb-4 aspect-[3/4] max-h-[340px] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--cool-grey)] sm:max-h-[420px] lg:max-h-none">
                      <ServiceImage
                        src={cat.image}
                        alt={cat.imageAlt}
                        categoryKey={cat.key}
                        eager={idx < 3}
                        sizes="(max-width: 459px) 78vw, (max-width: 639px) 47vw, (max-width: 1024px) 48vw, 360px"
                        className="transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      <span
                        className="absolute bottom-2.5 left-2.5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--green-100)] bg-white/95 text-[var(--green-700)] shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-600)] group-hover:text-white sm:bottom-3 sm:left-3 sm:h-11 sm:w-11"
                        aria-hidden="true"
                      >
                        <CatIcon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </span>
                      <Link
                        href={`/services?category=${cat.key}#${cat.key}`}
                        aria-label={`View all services in ${cat.label}`}
                        className="btn-press absolute right-2.5 top-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--red-600)] text-white shadow-sm hover:bg-[var(--red-700)] sm:right-3 sm:top-3"
                      >
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>

                    <h3 className="text-base font-bold text-[var(--ink)] sm:text-lg">
                      {cat.label}
                    </h3>
                    <span
                      className="mt-2 h-0.5 w-8 rounded-full bg-gradient-to-r from-[var(--red-600)] to-[var(--green-600)] transition-all duration-200 group-hover:w-12"
                      aria-hidden="true"
                    />
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                      {cat.homeDescription}
                    </p>
                    <ul className="mt-3 flex-1 space-y-1.5 border-t border-[var(--border)] pt-3 sm:mt-3.5 sm:space-y-2">
                      {cat.exampleServices.map((svcName) => (
                        <li
                          key={svcName}
                          className="flex items-start gap-2 text-xs text-[var(--text)] sm:text-sm"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--green-600)] sm:h-4 sm:w-4"
                            aria-hidden="true"
                          />
                          <span>{svcName}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/services?category=${cat.key}#${cat.key}`}
                      className="link-underline-slide mt-4 inline-flex w-fit items-center gap-1.5 py-1 text-xs font-semibold text-[var(--red-700)] transition-colors hover:text-[var(--red-600)] sm:mt-5 sm:text-sm"
                    >
                      <span>View all</span>
                      <ChevronRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </article>
                </TiltCard3D>
              </MotionReveal>
            </div>
          );
        })}
      </div>

      {/* Mobile Horizontal Rail Controls (hidden on tablet/desktop grids) */}
      <div
        role="group"
        aria-label="Browse service categories"
        className="mt-4 flex items-center justify-center gap-3 sm:hidden"
      >
        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous service category"
          className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--ink)] shadow-xs disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-0.5">
          {MAIN_SERVICE_CATEGORIES.map((cat, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => scrollToIndex(idx)}
                aria-label={`Show ${cat.label}`}
                aria-pressed={isActive}
                className="inline-flex min-h-[44px] min-w-[24px] items-center justify-center px-1"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-6 bg-[var(--red-600)]"
                      : "w-2 bg-[var(--border)]"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollToIndex(activeIndex + 1)}
          disabled={activeIndex >= total - 1}
          aria-label="Next service category"
          className="btn-press inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--ink)] shadow-xs disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
