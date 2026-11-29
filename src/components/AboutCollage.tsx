"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Users } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { ABOUT_PREVIEW } from "@/data/content";

function CollageFrame({
  src,
  alt,
  width,
  height,
  sizes,
  className,
  kenBurns = false,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  className: string;
  kenBurns?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={className}>
      {failed || !src ? (
        <div
          role="img"
          aria-label={alt}
          className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[var(--green-100)] via-white to-[var(--red-100)] text-[var(--green-700)]"
        >
          <Users className="h-8 w-8" aria-hidden="true" />
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading="lazy"
          sizes={sizes}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-transform duration-500 group-hover/img:scale-105 ${
            kenBurns ? "animate-ken-burns" : ""
          }`}
        />
      )}
    </div>
  );
}

/**
 * Reproduces Image B composition:
 * - Soft blue-green/ivory glow container (`aspect-ratio: 1.2 / 1`)
 * - Two dotted grid patterns (top-right and middle-left, ~25% opacity)
 * - Main rounded center square photo (~56% x 72%, radius 24px, Ken Burns zoom)
 * - Three smaller corner-overlapping landscape photos (~30%x26% top-left, 28%x24% bottom-left, 30%x26% bottom-right)
 *   each framed with thick 8px white borders, 20px radii, soft layered shadows, staggered float, and mouse parallax.
 */
export function AboutCollage() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const float1Ref = useRef<HTMLDivElement | null>(null);
  const float2Ref = useRef<HTMLDivElement | null>(null);
  const float3Ref = useRef<HTMLDivElement | null>(null);

  const { main, small1, small2, small3 } = ABOUT_PREVIEW.collage;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const container = wrapRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    if (float1Ref.current) {
      float1Ref.current.style.transform = `translate3d(${(nx * 12).toFixed(1)}px, ${(ny * 10).toFixed(1)}px, 0)`;
    }
    if (float2Ref.current) {
      float2Ref.current.style.transform = `translate3d(${(-nx * 14).toFixed(1)}px, ${(ny * 12).toFixed(1)}px, 0)`;
    }
    if (float3Ref.current) {
      float3Ref.current.style.transform = `translate3d(${(nx * 16).toFixed(1)}px, ${(-ny * 12).toFixed(1)}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    for (const ref of [float1Ref, float2Ref, float3Ref]) {
      if (ref.current) ref.current.style.transform = "";
    }
  };

  return (
    <div
      ref={wrapRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative mx-auto aspect-[1.2/1] w-full max-w-[600px] overflow-hidden rounded-3xl bg-gradient-to-br from-[#F4FAF8] via-white to-[#FBEDEF]/55 p-2 sm:p-4"
    >
      {/* Subtle radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[var(--green-100)]/45 blur-3xl"
      />

      {/* Two dotted grid patterns behind images: Top-Right (6x6) & Left-Middle (7x8) */}
      <div
        aria-hidden="true"
        className="bg-dots-green pointer-events-none absolute right-[8%] top-[7%] h-[22%] w-[18%]"
      />
      <div
        aria-hidden="true"
        className="bg-dots-green pointer-events-none absolute left-[4%] top-[36%] h-[24%] w-[20%]"
      />

      {/* Main Large Rounded Photo (~56% w x 72% h, centered slightly right) */}
      <MotionReveal delayMs={0} className="absolute left-[23%] top-[14%] h-[72%] w-[56%]">
        <div className="group/img h-full w-full overflow-hidden rounded-[18px] border-[3px] border-white bg-white shadow-[0_22px_50px_rgba(11,90,65,0.16)] sm:rounded-[24px] sm:border-4">
          <CollageFrame
            src={main.src}
            alt={main.alt}
            width={main.width}
            height={main.height}
            sizes="(max-width: 768px) 60vw, 360px"
            kenBurns
            className="h-full w-full overflow-hidden"
          />
        </div>
      </MotionReveal>

      {/* Small Photo 1 — Top Left (~30% x 26%) */}
      <div
        ref={float1Ref}
        className="absolute left-[2%] top-[5%] z-10 h-[26%] w-[30%] transition-transform duration-300 ease-out"
      >
        <MotionReveal delayMs={40} className="h-full w-full">
          <div className="animate-float-slow group/img h-full w-full overflow-hidden rounded-[14px] border-4 border-white bg-white shadow-[0_18px_40px_rgba(11,90,65,0.15)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[20px] sm:border-[8px]">
            <CollageFrame
              src={small1.src}
              alt={small1.alt}
              width={small1.width}
              height={small1.height}
              sizes="(max-width: 768px) 32vw, 200px"
              className="h-full w-full overflow-hidden"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Small Photo 2 — Bottom Left overlapping Main (~28% x 24%) */}
      <div
        ref={float2Ref}
        className="absolute bottom-[7%] left-[3%] z-10 h-[24%] w-[28%] transition-transform duration-300 ease-out sm:left-[4%]"
      >
        <MotionReveal delayMs={70} className="h-full w-full">
          <div className="animate-float-alt group/img h-full w-full overflow-hidden rounded-[14px] border-4 border-white bg-white shadow-[0_18px_40px_rgba(11,90,65,0.15)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[20px] sm:border-[8px]">
            <CollageFrame
              src={small2.src}
              alt={small2.alt}
              width={small2.width}
              height={small2.height}
              sizes="(max-width: 768px) 30vw, 180px"
              className="h-full w-full overflow-hidden"
            />
          </div>
        </MotionReveal>
      </div>

      {/* Small Photo 3 — Bottom Right overlapping Main (~30% x 26%) */}
      <div
        ref={float3Ref}
        className="absolute bottom-[4%] right-[2%] z-10 h-[26%] w-[30%] transition-transform duration-300 ease-out"
      >
        <MotionReveal delayMs={100} className="h-full w-full">
          <div className="animate-float-slow group/img h-full w-full overflow-hidden rounded-[14px] border-4 border-white bg-white shadow-[0_18px_40px_rgba(11,90,65,0.15)] transition-transform duration-300 hover:-translate-y-1 sm:rounded-[20px] sm:border-[8px]">
            <CollageFrame
              src={small3.src}
              alt={small3.alt}
              width={small3.width}
              height={small3.height}
              sizes="(max-width: 768px) 32vw, 200px"
              className="h-full w-full overflow-hidden"
            />
          </div>
        </MotionReveal>
      </div>
    </div>
  );
}
