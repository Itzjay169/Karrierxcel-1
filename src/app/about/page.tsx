import type { Metadata } from "next";
import Image from "next/image";
import {
  Target,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MotionReveal } from "@/components/MotionReveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import {
  ABOUT_PAGE_CONTENT,
  PILLARS,
  CTA_BAND,
  SITE_CONFIG,
  HERO_CONTENT,
} from "@/data/content";
import { AboutClientSections } from "./AboutClientSections";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about KarrierXcel EdTech Private Limited in Jagatpur, Cuttack — our digital marketing, web development, SEO, and automation services alongside practical skill packages.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/about`,
  },
};

const PILLAR_ICON_MAP = {
  target: Target,
  shield: Shield,
  sparkles: Sparkles,
  trending: TrendingUp,
} as const;

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[var(--bg-soft)] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <SectionEyebrow label="About KarrierXcel" />
          <h1 className="heading-hero mt-4 font-extrabold text-[var(--ink)]">
            Making Practical Digital Education{" "}
            <span className="text-[var(--brand-red)]">Accessible</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text)]">
            {SITE_CONFIG.tagline} — From knowledge to career and earning
            excellence.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <MotionReveal>
              <div>
                <SectionEyebrow
                  label={ABOUT_PAGE_CONTENT.storyEyebrow}
                  align="left"
                />
                <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
                  {ABOUT_PAGE_CONTENT.storyTitle}
                </h2>
                {ABOUT_PAGE_CONTENT.storyParagraphs.map((p, i) => (
                  <p
                    key={i}
                    className="mt-4 text-base leading-relaxed text-[var(--text)]"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </MotionReveal>
            <MotionReveal delayMs={100}>
              <Image
                src="/assets/images/bento-skill-learning.svg"
                alt="KarrierXcel interactive learning platform"
                width={480}
                height={380}
                loading="lazy"
                className="mx-auto w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-6 shadow-sm"
              />
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section
        className="bg-[var(--bg-soft)] py-16 lg:py-20"
        aria-labelledby="mission-vision-heading"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <SectionEyebrow label="Purpose & Direction" />
            <h2
              id="mission-vision-heading"
              className="heading-section mt-3 font-bold text-[var(--ink)]"
            >
              Mission &amp; Vision
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <MotionReveal className="h-full">
              <div className="h-full rounded-2xl border border-[var(--border)] bg-white p-8 shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-600)]">
                    <Target className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-[var(--ink)]">
                    Our Mission
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text)]">
                  {ABOUT_PAGE_CONTENT.mission}
                </p>
              </div>
            </MotionReveal>
            <MotionReveal delayMs={80} className="h-full">
              <div className="h-full rounded-2xl border border-[var(--border)] bg-white p-8 shadow-xs">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-600)]">
                    <Sparkles className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-[var(--ink)]">
                    Our Vision
                  </h3>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text)]">
                  {ABOUT_PAGE_CONTENT.vision}
                </p>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Values / Pillars */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="Our Values" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              What We Stand For
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = PILLAR_ICON_MAP[pillar.iconName];
              return (
                <MotionReveal key={pillar.title} className="h-full">
                  <div className="flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
                    <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-600)]">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <h3 className="text-base font-bold text-[var(--ink)]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--text)]">
                      {pillar.description}
                    </p>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label={ABOUT_PAGE_CONTENT.teamEyebrow} />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              {ABOUT_PAGE_CONTENT.teamTitle}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-[var(--text)]">
              {ABOUT_PAGE_CONTENT.teamSubtitle}
            </p>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PAGE_CONTENT.team.map((m) => (
              <MotionReveal key={m.name} className="h-full">
                <div className="h-full rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs">
                  <span className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--red-100)] text-xl font-bold text-[var(--red-700)]">
                    {m.name
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                  </span>
                  <h3 className="text-base font-bold text-[var(--ink)]">
                    {m.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-semibold text-[var(--red-600)]">
                    {m.role}
                  </p>
                  <p className="mt-2 text-sm text-[var(--text)]">{m.bio}</p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white py-16 lg:py-20" aria-label="Key milestones">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4">
            {HERO_CONTENT.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-soft)] p-6 text-center"
              >
                <p className="text-3xl font-bold text-[var(--red-700)]">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-sm font-semibold text-[var(--ink)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <WhyChooseUsSection background="soft" />

      {/* CTA Band */}
      <section className="bg-gradient-to-r from-[var(--red-600)] to-[var(--red-700)] py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="heading-section font-bold text-white">
            {CTA_BAND.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90">
            {CTA_BAND.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <AboutClientSections />
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:-translate-y-0.5 hover:bg-white/20"
            >
              {CTA_BAND.secondaryButton}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
