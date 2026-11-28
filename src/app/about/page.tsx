import type { Metadata } from "next";
import Image from "next/image";
import {
  Target,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { MotionReveal } from "@/components/MotionReveal";
import { TiltCard3D } from "@/components/TiltCard3D";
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
    "Learn about KarrierXcel EdTech Private Limited in Jagatpur, Cuttack — our digital marketing, paid advertising, web development, SEO, and automation services.",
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
      <section className="bg-gradient-to-br from-[var(--ivory)] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <AnimatedHeading
            as="h1"
            eyebrow="About KarrierXcel"
            title={
              <>
                Making Practical Digital Education{" "}
                <span className="text-[var(--brand-red)]">Accessible</span>
              </>
            }
            subtitle={`${SITE_CONFIG.tagline} — From knowledge to career and earning excellence.`}
          />
        </div>
      </section>

      {/* Company Story */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <MotionReveal>
              <div>
                <AnimatedHeading
                  eyebrow={ABOUT_PAGE_CONTENT.storyEyebrow}
                  title={ABOUT_PAGE_CONTENT.storyTitle}
                  align="left"
                />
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
              <TiltCard3D tiltMaxDeg={3.5} className="mx-auto max-w-md rounded-2xl">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--ivory)] p-6 shadow-sm">
                  <Image
                    src="/assets/images/bento-skill-learning.svg"
                    alt="KarrierXcel interactive learning platform"
                    width={480}
                    height={380}
                    loading="lazy"
                    className="h-auto w-full object-contain"
                  />
                </div>
              </TiltCard3D>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision (Cool Grey) */}
      <section
        className="bg-[var(--cool-grey)] py-16 lg:py-20"
        aria-labelledby="mission-vision-heading"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <AnimatedHeading
              eyebrow="Purpose & Direction"
              title="Mission & Vision"
              id="mission-vision-heading"
            />
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <MotionReveal className="h-full">
              <TiltCard3D className="h-full rounded-2xl">
                <div className="group card-hover-lift h-full rounded-2xl border border-[var(--border)] bg-white p-8 shadow-xs hover:border-[var(--navy-100)] hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--navy-100)] text-[var(--navy)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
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
              </TiltCard3D>
            </MotionReveal>
            <MotionReveal delayMs={80} className="h-full">
              <TiltCard3D className="h-full rounded-2xl">
                <div className="group card-hover-lift h-full rounded-2xl border border-[var(--border)] bg-white p-8 shadow-xs hover:border-[var(--navy-100)] hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--navy-100)] text-[var(--navy)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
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
              </TiltCard3D>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Values / Pillars (White) */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Our Values"
            title="What We Stand For"
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICON_MAP[pillar.iconName];
              return (
                <MotionReveal
                  key={pillar.title}
                  delayMs={idx * 60}
                  className="h-full"
                >
                  <TiltCard3D className="h-full rounded-2xl">
                    <div className="group card-hover-lift flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs hover:border-[var(--navy-100)] hover:shadow-md">
                      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--navy-100)] text-[var(--navy)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
                        <Icon className="h-6 w-6" aria-hidden="true" />
                      </span>
                      <h3 className="text-base font-bold text-[var(--ink)]">
                        {pillar.title}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--text)]">
                        {pillar.description}
                      </p>
                    </div>
                  </TiltCard3D>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section (Cool Grey) */}
      <section className="bg-[var(--cool-grey)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow={ABOUT_PAGE_CONTENT.teamEyebrow}
            title={ABOUT_PAGE_CONTENT.teamTitle}
            subtitle={ABOUT_PAGE_CONTENT.teamSubtitle}
          />
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ABOUT_PAGE_CONTENT.team.map((m, idx) => (
              <MotionReveal key={m.name} delayMs={idx * 70} className="h-full">
                <TiltCard3D className="h-full rounded-2xl">
                  <div className="card-hover-lift h-full rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs hover:border-[var(--navy-100)] hover:shadow-md">
                    <span
                      aria-hidden="true"
                      className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[var(--red-600)] via-[var(--gold)] to-[var(--navy)] p-[2px]"
                    >
                      <span className="inline-flex h-full w-full items-center justify-center rounded-full bg-white text-xl font-bold text-[var(--navy)]">
                        {m.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")}
                      </span>
                    </span>
                    <h3 className="text-base font-bold text-[var(--ink)]">
                      {m.name}
                    </h3>
                    <p className="mt-0.5 text-xs font-semibold text-[var(--red-700)]">
                      {m.role}
                    </p>
                    <p className="mt-2 text-sm text-[var(--text)]">{m.bio}</p>
                  </div>
                </TiltCard3D>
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
                className="card-hover-lift rounded-2xl border border-[var(--border)] bg-[var(--ivory)] p-6 text-center hover:border-[var(--navy-100)] hover:shadow-md"
              >
                <p className="text-3xl font-bold text-[var(--navy)]">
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
      <WhyChooseUsSection background="ivory" />

      {/* CTA Band — Deep Navy */}
      <section className="bg-navy-cta py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow={CTA_BAND.eyebrow}
            title={CTA_BAND.title}
            subtitle={CTA_BAND.description}
            tone="dark"
          />
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <AboutClientSections />
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="btn-press inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
            >
              {CTA_BAND.secondaryButton}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
