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
  Plane,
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
  plane: Plane,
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
            borderBottomColor: industry.tint.badgeRing,
          }}
          className="industry-card-hover relative flex h-full min-h-[208px] flex-col justify-between overflow-hidden rounded-[22px] border border-[var(--border)]/80 border-b-[5px] p-4 shadow-[inset_0_1.5px_0_rgba(255,255,255,0.9),0_14px_26px_-10px_rgba(15,23,42,0.14)] hover:shadow-xl sm:min-h-[252px] sm:rounded-[24px] sm:p-6 md:min-h-[268px] md:p-7"
        >
          {/* Radial soft glow & floating miniature dots behind illustration */}
          <div
            aria-hidden="true"
            style={{ background: `radial-gradient(circle, ${industry.tint.glowColor} 0%, transparent 70%)` }}
            className="pointer-events-none absolute -bottom-10 -right-8 h-52 w-52 rounded-full sm:h-64 sm:w-64"
          />

          {/* Left safe text column — mirrors desktop side-by-side Bento look on mobile as well */}
          <div className="relative z-10 flex max-w-[63%] flex-col justify-between min-[420px]:max-w-[58%] md:max-w-[49%]">
            <div>
              {/* Sculpted 3D white circular icon puck top-left */}
              <span
                aria-hidden="true"
                style={{
                  borderColor: industry.tint.badgeRing,
                  color: industry.tint.iconColor,
                }}
                className="clay-icon-white mb-3 inline-flex h-11 w-11 items-center justify-center rounded-full border transition-transform duration-200 group-hover:scale-110 sm:mb-4 sm:h-[58px] sm:w-[58px]"
              >
                <Icon className="h-5 w-5 sm:h-6 sm:w-6" />
              </span>

              <h3
                style={{ color: industry.tint.headingColor }}
                className="flex items-center gap-1.5 text-lg font-bold tracking-tight sm:gap-2 sm:text-xl"
              >
                <span>{industry.title}</span>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 translate-x-0 opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100"
                  aria-hidden="true"
                />
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[var(--ink)]/85 sm:mt-2.5 sm:text-sm">
                {industry.description}
              </p>
            </div>

            {industry.isCta && (
              <span className="mt-3.5 inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--red-600)] px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-xs transition-colors group-hover:bg-[var(--red-700)] sm:mt-4 sm:px-4 sm:py-2 sm:text-xs">
                <span>Contact Our Team</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            )}
          </div>

          {/* Bleed-off 3D artwork on right/bottom edge across all screen sizes */}
          <div
            ref={artRef}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-[4%] -right-[3%] h-[68%] w-[44%] transition-transform duration-300 ease-out sm:h-[76%] sm:w-[48%] md:-right-[2%] md:h-[82%] md:w-[55%]"
          >
            <div className="animate-float-slow flex h-full w-full items-end justify-end">
              {imgFailed ? (
                <div className="mb-3 mr-3 flex h-20 w-20 items-center justify-center rounded-2xl border border-white bg-white/85 shadow-sm sm:mb-4 sm:mr-6 sm:h-28 sm:w-28 sm:rounded-3xl">
                  <Icon
                    className="h-9 w-9 sm:h-12 sm:w-12"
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
                  sizes="(max-width: 768px) 48vw, 380px"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-contain object-right-bottom opacity-95 md:opacity-100"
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
 * 12-column asymmetric Bento grid across 9 industry cards (2 + 3 + 2 + 2 desktop rows):
 * Row 1: col-span-7 / col-span-5, Row 2: col-span-4 x 3, Row 3: col-span-5 / col-span-7,
 * Row 4: col-span-7 (Tours & Travels) / col-span-5 (And Many More CTA).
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
              idx === 0 || idx === 6 || idx === 7
                ? "lg:col-span-7"
                : idx === 1 || idx === 5
                  ? "lg:col-span-5"
                  : idx === 8
                    ? "md:col-span-2 lg:col-span-5"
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
