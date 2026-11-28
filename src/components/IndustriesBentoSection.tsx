"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Cpu,
  GraduationCap,
  HeartPulse,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Utensils,
} from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { MotionReveal } from "@/components/MotionReveal";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { INDUSTRIES_SERVED, type IndustryItem } from "@/data/content";

const INDUSTRY_ICON_MAP = {
  cart: ShoppingCart,
  building: Building2,
  graduation: GraduationCap,
  cpu: Cpu,
  bag: ShoppingBag,
  heart: HeartPulse,
  utensils: Utensils,
  sparkles: Sparkles,
} as const;

/**
 * Reusable Image A-style rounded pastel bento IndustryCard with bleed-off 3D art on right/bottom,
 * white circular icon badge, matched tinted heading, and desktop-only cursor tilt + scale.
 */
export function IndustryCard({
  industry,
  spanClass,
  delayMs = 0,
}: {
  industry: IndustryItem;
  spanClass: string;
  delayMs?: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const artRef = useRef<HTMLDivElement | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const Icon = INDUSTRY_ICON_MAP[industry.iconName];
  const isSvg = industry.image.toLowerCase().endsWith(".svg");

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    if (artRef.current) {
      artRef.current.style.transform = `perspective(700px) rotateX(${(-ny * 5.5).toFixed(2)}deg) rotateY(${(nx * 5.5).toFixed(2)}deg) scale(1.06)`;
    }
  };

  const handlePointerLeave = () => {
    if (artRef.current) {
      artRef.current.style.transform = "";
    }
  };

  return (
    <MotionReveal delayMs={delayMs} className={`${spanClass} h-full`}>
      <Link
        href={industry.href}
        className="group block h-full cursor-pointer rounded-[24px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--red-600)]"
      >
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{
            background: `linear-gradient(135deg, ${industry.tint.gradientFrom} 0%, ${industry.tint.gradientVia} 52%, ${industry.tint.gradientTo} 100%)`,
          }}
          className="industry-card-hover relative flex h-full min-h-[268px] flex-col justify-between overflow-hidden rounded-[24px] border border-[var(--border)]/80 p-6 shadow-sm hover:shadow-xl sm:p-7"
        >
          {/* Radial soft glow & floating miniature dots behind illustration */}
          <div
            aria-hidden="true"
            style={{ background: `radial-gradient(circle, ${industry.tint.glowColor} 0%, transparent 70%)` }}
            className="pointer-events-none absolute -bottom-10 -right-8 h-64 w-64 rounded-full"
          />

          {/* Left safe text column (occupies <=46% on tablet/desktop so text never meets bleeding artwork) */}
          <div className="relative z-10 flex max-w-full flex-col justify-between md:max-w-[47%]">
            <div>
              {/* ~62px circular white icon badge top-left */}
              <span
                aria-hidden="true"
                style={{
                  borderColor: industry.tint.badgeRing,
                  color: industry.tint.iconColor,
                }}
                className="mb-4 inline-flex h-[58px] w-[58px] items-center justify-center rounded-full border bg-white shadow-sm transition-transform duration-200 group-hover:scale-110"
              >
                <Icon className="h-6 w-6" />
              </span>

              <h3
                style={{ color: industry.tint.headingColor }}
                className="flex items-center gap-2 text-xl font-bold tracking-tight"
              >
                <span>{industry.title}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 translate-x-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink)]/85">
                {industry.description}
              </p>
            </div>

            {industry.isCta && (
              <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--red-600)] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors group-hover:bg-[var(--red-700)]">
                <span>Contact Our Team</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            )}
          </div>

          {/* Bleed-off 3D artwork on right/bottom edge */}
          <div
            ref={artRef}
            aria-hidden="true"
            className="pointer-events-none relative mt-4 h-40 w-full self-end transition-transform duration-300 ease-out md:absolute md:-bottom-[4%] md:-right-[2%] md:mt-0 md:h-[82%] md:w-[55%]"
          >
            <div className="animate-float-slow flex h-full w-full items-center justify-end md:items-end">
              {imgFailed ? (
                <div className="mr-6 mb-4 flex h-28 w-28 items-center justify-center rounded-3xl border border-white bg-white/85 shadow-sm">
                  <Icon
                    className="h-12 w-12"
                    style={{ color: industry.tint.iconColor }}
                  />
                </div>
              ) : (
                <Image
                  src={industry.image}
                  alt={industry.imageAlt}
                  width={900}
                  height={600}
                  unoptimized={isSvg}
                  loading="lazy"
                  sizes="(max-width: 768px) 80vw, 380px"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-contain object-right-bottom"
                />
              )}
            </div>
          </div>
        </div>
      </Link>
    </MotionReveal>
  );
}

/**
 * 12-column asymmetric Bento grid reproducing Image A's structure:
 * Row 1: col-span-7 / col-span-5 (~58% / 42%), subsequent rows: col-span-4 x 3 (~33% each).
 */
export function IndustriesBentoSection() {
  return (
    <section className="relative overflow-hidden bg-[var(--cool-grey)] py-16 lg:py-20">
      <ParticleCanvas density="light" />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <AnimatedHeading
          eyebrow="Industries We Serve"
          title={
            <>
              Digital Strategies Built for{" "}
              <span className="text-[var(--red-600)]">Diverse Industries</span>
            </>
          }
          subtitle={
            <>
              Tailored campaigns, websites, and automation workflows engineered
              to deliver{" "}
              <strong className="font-semibold text-[var(--green-700)]">
                real results
              </strong>{" "}
              for ambitious businesses across India.
            </>
          }
          underlineVariant="brush"
        />

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {INDUSTRIES_SERVED.map((ind, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-7"
                : idx === 1
                  ? "lg:col-span-5"
                  : "lg:col-span-4";
            return (
              <IndustryCard
                key={ind.key}
                industry={ind}
                spanClass={spanClass}
                delayMs={(idx % 3) * 65}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
