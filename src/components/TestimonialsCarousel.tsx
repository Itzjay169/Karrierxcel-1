"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import type { TestimonialItem } from "@/data/content";

interface TestimonialsCarouselProps {
  items: TestimonialItem[];
}

/**
 * Interactive auto-advancing testimonials carousel with pause on hover/focus,
 * touch swipe, arrow navigation, keyboard Left/Right support, and pagination dots.
 */
export function TestimonialsCarousel({ items }: TestimonialsCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const total = items.length;

  const goTo = useCallback(
    (index: number) => {
      setActiveIndex(((index % total) + total) % total);
    },
    [total],
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (paused || total <= 1) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const id = setInterval(() => {
      setActiveIndex((cur) => (cur + 1) % total);
    }, 4800);

    return () => clearInterval(id);
  }, [paused, total]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      touchStartX.current = e.clientX;
      setPaused(true);
    }
  };

  const onPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const dx = e.clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) >= 40) {
      if (dx < 0) next();
      else prev();
    }
    setPaused(false);
  };

  // Build ordered visible slice of 3 items starting at activeIndex (seamless wrap-around)
  const visibleIndices = [0, 1, 2].map((offset) => (activeIndex + offset) % total);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Student testimonials carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        touchStartX.current = null;
        setPaused(false);
      }}
      className="mt-12 touch-pan-y select-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--red-600)]"
    >
      {/* Cards Grid (1 card on mobile, 2 on tablet, 3 on desktop — equal height, zero horizontal scroll overflow) */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleIndices.map((itemIdx, slot) => {
          const t = items[itemIdx];
          const initials = t.name
            .split(" ")
            .map((w) => w[0])
            .join("");

          const visibilityClass =
            slot === 0
              ? "flex"
              : slot === 1
                ? "hidden md:flex"
                : "hidden lg:flex";

          return (
            <blockquote
              key={`${t.id}-${slot}`}
              className={`${visibilityClass} h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--ivory)] p-6 shadow-xs transition-[transform,box-shadow,border-color] duration-200 hover:-translate-y-1 hover:border-[var(--navy-100)] hover:shadow-md`}
            >
              <div>
                <span
                  aria-hidden="true"
                  className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-700)]"
                >
                  <Quote className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-[var(--text)]">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>

              <footer className="mt-5 flex items-center gap-3 border-t border-[var(--border)]/70 pt-4">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--red-600)] via-[var(--gold)] to-[var(--navy)] p-[2px]"
                >
                  <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-white text-xs font-bold text-[var(--navy)]">
                    {initials}
                  </span>
                </span>
                <div>
                  <cite className="block not-italic text-sm font-bold text-[var(--ink)]">
                    {t.name}
                  </cite>
                  <p className="text-xs font-medium text-[var(--text)]">
                    {t.role}
                  </p>
                </div>
              </footer>
            </blockquote>
          );
        })}
      </div>

      {/* Controls: Prev / Dots / Next */}
      <div className="mt-8 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--ink)] shadow-xs hover:border-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1" role="tablist" aria-label="Select testimonial slide">
          {items.map((t, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Show testimonial ${idx + 1} by ${t.name}`}
                onClick={() => goTo(idx)}
                className="inline-flex min-h-[44px] min-w-[28px] cursor-pointer items-center justify-center px-1"
              >
                <span
                  className={`block h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? "w-7 bg-[var(--red-600)]"
                      : "w-2.5 bg-[var(--border)] hover:bg-[var(--navy)]/50"
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="btn-press inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--ink)] shadow-xs hover:border-[var(--navy)] hover:bg-[var(--navy)] hover:text-white"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
