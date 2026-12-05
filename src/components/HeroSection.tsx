"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, m } from "motion/react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Layers,
  Users,
} from "lucide-react";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { HandDrawnUnderline } from "@/components/AnimatedHeading";
import { HeroVisualStage } from "@/components/HeroVisualStage";
import { MagneticWrapper } from "@/components/MagneticButton";
import { ClaySphere3D, IsometricCube3D } from "@/components/Objects3D";
import { useQuoteModal } from "@/components/QuoteModalContext";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { HERO_CONTENT } from "@/data/content";

const STAT_ICONS = {
  book: BookOpen,
  users: Users,
  award: Award,
  layers: Layers,
} as const;

/**
 * Image H-inspired Red + Green 3D animated Hero Section:
 * green gradient pill badge, bold 3-line H1 with rotating phrase, hand-drawn brush underline,
 * accent-bar copy, dual pill CTAs with circular ↗ chips, 3D layered laptop/rocket stage, and full-width stats bar.
 */
export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const phrases = HERO_CONTENT.rotatingPhrases;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches || phrases.length <= 1) return;

    const id = setInterval(() => {
      if (document.visibilityState === "visible") {
        setPhraseIdx((cur) => (cur + 1) % phrases.length);
      }
    }, 2500);

    return () => clearInterval(id);
  }, [phrases.length]);

  const currentPhrase = phrases[phraseIdx] ?? phrases[0];

  return (
    <section className="relative overflow-x-clip bg-gradient-to-b from-white via-[var(--ivory)]/45 to-white pb-12 pt-4 sm:pt-8 lg:pb-20 lg:pt-10">
      {/* Low-contrast red & green ambient radial glows (<=12% opacity, never touching at full saturation) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -top-24 hidden h-[420px] w-[420px] rounded-full bg-[var(--red-100)] opacity-60 blur-3xl md:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 hidden h-[360px] w-[360px] rounded-full bg-[var(--green-100)] opacity-65 blur-3xl md:block"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        {/* Two-column Hero layout */}
        <div className="flex flex-col items-center gap-7 lg:flex-row lg:items-center lg:gap-10">
          {/* Left Column (~48% desktop) */}
          <div className="flex w-full flex-col items-start text-left lg:w-[48%] lg:shrink-0">
            <p className="mb-1.5 text-xs font-semibold tracking-wide text-[var(--green-700)]">
              {HERO_CONTENT.hindiTagline}
            </p>

            <SectionEyebrow
              label={HERO_CONTENT.badge}
              align="left"
              tone="green-pill"
            />

            {/* Single accessible H1 with visually rotating phrase inside reserved fixed-height slot (CLS = 0) */}
            <h1 className="heading-hero mt-1 font-extrabold text-[var(--ink)]">
              <span className="sr-only">
                {`${HERO_CONTENT.headlineLine1} ${HERO_CONTENT.headlineLine2} ${phrases[0]}`}
              </span>
              <span aria-hidden="true" className="block">
                <span className="block">{HERO_CONTENT.headlineLine1}</span>
                <span className="block">{HERO_CONTENT.headlineLine2}</span>
                <span className="relative mt-0.5 inline-flex min-h-[1.22em] min-w-[230px] items-center overflow-hidden sm:min-w-[290px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <m.span
                      key={currentPhrase}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block text-[var(--red-600)]"
                    >
                      {currentPhrase}
                    </m.span>
                  </AnimatePresence>
                </span>
              </span>
            </h1>

            {/* Tapered hand-drawn crimson brush underline */}
            <HandDrawnUnderline color="#B3263A" className="mt-1.5 w-52 sm:w-64" />

            {/* Supporting paragraph with vertical emerald-to-crimson accent bar */}
            <p className="mt-5 max-w-xl border-l-[3px] border-[var(--green-600)] pl-4 text-base leading-relaxed text-[var(--text)] sm:text-[17px]">
              {HERO_CONTENT.description}
            </p>

            {/* Dual 3D Extruded Pill Buttons with circular ↗ arrow chips */}
            <div className="mt-7 flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <MagneticWrapper>
                <button
                  type="button"
                  onClick={() => openQuoteModal()}
                  className="group btn-3d-red btn-shimmer inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-full px-6 py-3 text-sm font-semibold text-white sm:w-auto"
                >
                  <span>{HERO_CONTENT.primaryCta}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/20 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] transition-transform duration-200 group-hover:rotate-45"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </button>
              </MagneticWrapper>

              <Link
                href="/services"
                className="group btn-3d-white inline-flex min-h-[48px] w-full cursor-pointer items-center justify-between gap-3 rounded-full border-2 border-[var(--green-700)] px-6 py-3 text-sm font-semibold text-[var(--green-700)] sm:w-auto"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--green-100)] text-[var(--green-700)] shadow-xs transition-transform duration-200 group-hover:rotate-45 group-hover:bg-[var(--green-700)] group-hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            </div>

            <p className="mt-3 text-xs font-medium text-[var(--text)]">
              {HERO_CONTENT.trustLine}
            </p>
          </div>

          {/* Right Column: Layered 3D Scene (~52% desktop) */}
          <div className="w-full lg:w-[52%]">
            <HeroVisualStage />
          </div>
        </div>

        {/* Full-Width 3D Extruded Stats Bar beneath both columns */}
        <div className="relative mt-8 sm:mt-10 lg:mt-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-3 -top-5 z-20 hidden lg:block"
          >
            <IsometricCube3D size={36} theme="green" />
          </div>
          <ClaySphere3D
            size={22}
            theme="red"
            className="pointer-events-none absolute -bottom-3 -left-3 z-20 hidden lg:block"
          />
          <div className="surface-3d rounded-[24px] border border-[var(--border)] bg-gradient-to-r from-[var(--green-600)]/25 via-[var(--gold)]/20 to-[var(--red-600)]/25 p-[1.5px] sm:rounded-[28px]">
            <div className="grid grid-cols-2 gap-3 rounded-[22.5px] bg-white p-4 sm:gap-5 sm:rounded-[26.5px] sm:px-8 sm:py-6 lg:grid-cols-4 lg:gap-8 lg:py-7">
              {HERO_CONTENT.stats.map((stat, idx) => {
                const Icon =
                  STAT_ICONS[stat.iconName ?? "layers"] ?? Layers;
                return (
                  <div
                    key={stat.label}
                    className={`flex items-center gap-3 rounded-2xl border border-[var(--border)]/60 bg-[var(--ivory)]/75 p-3 shadow-xs sm:gap-4 sm:p-3.5 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none ${
                      idx < HERO_CONTENT.stats.length - 1
                        ? "lg:border-r lg:border-[var(--border)] lg:pr-6"
                        : ""
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="clay-icon-green inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-white sm:h-[58px] sm:w-[58px]"
                    >
                      <Icon className="h-4 w-4 sm:h-6 sm:w-6" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-lg font-extrabold text-[var(--ink)] sm:text-3xl">
                        <AnimatedCounter
                          value={stat.value}
                          suffix={stat.suffix}
                        />
                      </p>
                      <p className="mt-0.5 text-[11px] font-semibold leading-snug text-[var(--text)] sm:text-sm">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
