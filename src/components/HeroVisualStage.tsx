"use client";

import { useRef } from "react";
import Image from "next/image";
import { CheckCircle2, Layers, TrendingUp } from "lucide-react";

interface HeroVisualStageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
}

/**
 * Webifyy-style 3D perspective hero stage with mouse-driven parallax layers,
 * depth frame, and floating metric chips (disabled cleanly on touch / reduced motion).
 */
export function HeroVisualStage({
  src,
  alt,
  width,
  height,
}: HeroVisualStageProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const chipOneRef = useRef<HTMLDivElement | null>(null);
  const chipTwoRef = useRef<HTMLDivElement | null>(null);
  const chipThreeRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = stageRef.current;
    if (!node) return;

    const rect = node.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    node.style.transform = `perspective(1100px) rotateX(${(-ny * 7).toFixed(2)}deg) rotateY(${(nx * 7).toFixed(2)}deg)`;

    if (chipOneRef.current) {
      chipOneRef.current.style.transform = `translate3d(${(nx * 18).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 24px)`;
    }
    if (chipTwoRef.current) {
      chipTwoRef.current.style.transform = `translate3d(${(-nx * 22).toFixed(1)}px, ${(-ny * 16).toFixed(1)}px, 36px)`;
    }
    if (chipThreeRef.current) {
      chipThreeRef.current.style.transform = `translate3d(${(nx * 14).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 24px)`;
    }
  };

  const handlePointerLeave = () => {
    if (stageRef.current) {
      stageRef.current.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg)";
    }
    for (const ref of [chipOneRef, chipTwoRef, chipThreeRef]) {
      if (ref.current) {
        ref.current.style.transform = "";
      }
    }
  };

  return (
    <div
      className="perspective-stage relative mx-auto w-full max-w-lg lg:max-w-xl"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {/* Back 3D Accent Card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 -rotate-3 rounded-3xl border border-[var(--navy-100)] bg-gradient-to-br from-[var(--navy-100)]/60 via-[var(--ivory)] to-[var(--red-100)]/50"
      />

      <div
        ref={stageRef}
        className="preserve-3d relative rounded-3xl border border-[var(--border)] bg-white/90 p-4 shadow-xl transition-transform duration-300 ease-out sm:p-5"
      >
        <div className="relative overflow-hidden rounded-2xl bg-[var(--ivory)]">
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            priority
            sizes="(max-width: 1024px) 100vw, 560px"
            className="mx-auto h-auto w-full object-contain"
          />
        </div>

        {/* Floating 3D Chip 1 */}
        <div
          ref={chipOneRef}
          aria-hidden="true"
          className="animate-float-slow translate-z-24 pointer-events-none absolute left-2 top-5 hidden rounded-2xl border border-[var(--border)] bg-white/95 px-3.5 py-2.5 shadow-lg backdrop-blur-xs transition-transform duration-200 sm:block lg:-left-3"
        >
          <div className="flex items-center gap-2">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-700)]">
              <Layers className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold text-[var(--ink)]">40 Services</p>
              <p className="text-[11px] font-medium text-[var(--text)]">
                7 Specialized Categories
              </p>
            </div>
          </div>
        </div>

        {/* Floating 3D Chip 2 */}
        <div
          ref={chipTwoRef}
          aria-hidden="true"
          className="animate-float-alt translate-z-36 pointer-events-none absolute right-2 bottom-14 hidden rounded-2xl border border-white/15 bg-[var(--navy)] px-3.5 py-2.5 text-white shadow-lg transition-transform duration-200 sm:block lg:-right-3"
        >
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-[var(--gold)]" />
            <span className="text-xs font-semibold">98% Client Satisfaction</span>
          </div>
        </div>

        {/* Floating 3D Chip 3 */}
        <div
          ref={chipThreeRef}
          aria-hidden="true"
          className="animate-float-slow translate-z-12 pointer-events-none absolute bottom-3 left-6 hidden rounded-xl border border-[var(--border)] bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-xs transition-transform duration-200 md:block"
        >
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--teal-text)]">
            <TrendingUp className="h-3.5 w-3.5" />
            <span>Meta · Google · SEO · WhatsApp</span>
          </div>
        </div>
      </div>
    </div>
  );
}
