import type { Metadata } from "next";
import {
  Target,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}
import { AboutCollage } from "@/components/AboutCollage";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { InnerPageHero } from "@/components/InnerPageHero";
import { LeaderAvatar } from "@/components/LeaderAvatar";
import { MotionReveal } from "@/components/MotionReveal";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { TiltCard3D } from "@/components/TiltCard3D";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import {
  ABOUT_PAGE_CONTENT,
  PILLARS,
  CTA_BAND,
  SITE_CONFIG,
  HERO_CONTENT,
} from "@/data/content";
import { TEAM_LEADERS } from "@/data/team";
import { AboutClientSections } from "./AboutClientSections";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about KarrierXcel EdTech Private Limited in Jagatpur, Cuttack — led by Founder & CEO Sushil Nayak and Co-Founder Suvrajyoti Sahoo.",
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
      {/* Compact Matching 3D Inner Hero */}
      <InnerPageHero
        eyebrow="About KarrierXcel"
        title={
          <>
            Making Practical Digital Growth{" "}
            <span className="text-[var(--red-600)]">Accessible</span>
          </>
        }
        subtitle={`${SITE_CONFIG.tagline} — From practical knowledge to lasting business and career growth across India.`}
      />

      {/* Company Story + Image B About Collage */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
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

            <AboutCollage />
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
                <div className="group card-hover-lift h-full rounded-2xl border border-[var(--border)] bg-white p-8 shadow-xs hover:border-[var(--green-100)] hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--green-100)] text-[var(--green-700)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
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
                <div className="group card-hover-lift h-full rounded-2xl border border-[var(--border)] bg-white p-8 shadow-xs hover:border-[var(--green-100)] hover:shadow-md">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--green-100)] text-[var(--green-700)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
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
                    <div className="group card-hover-lift flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs hover:border-[var(--green-100)] hover:shadow-md">
                      <span className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--green-100)] text-[var(--green-700)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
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

      {/* Founders Section (2 Leaders side by side, stacked mobile) */}
      <section className="bg-[var(--cool-grey)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow={ABOUT_PAGE_CONTENT.teamEyebrow}
            title={ABOUT_PAGE_CONTENT.teamTitle}
            subtitle={ABOUT_PAGE_CONTENT.teamSubtitle}
          />
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
            {TEAM_LEADERS.map((leader, idx) => (
              <MotionReveal key={leader.id} delayMs={idx * 80} className="h-full">
                <TiltCard3D className="h-full rounded-3xl">
                  <div className="card-hover-lift flex h-full flex-col items-center rounded-3xl border border-[var(--border)] bg-white p-8 text-center shadow-sm hover:border-[var(--green-100)] hover:shadow-lg">
                    <LeaderAvatar
                      name={leader.name}
                      initials={leader.initials}
                      image={leader.image}
                    />
                    <h3 className="text-lg font-bold text-[var(--ink)]">
                      {leader.name}
                    </h3>
                    <p className="mt-1 inline-flex rounded-full bg-[var(--red-100)] px-3 py-0.5 text-xs font-semibold text-[var(--red-700)]">
                      {leader.role}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                      {leader.bio}
                    </p>
                    {leader.linkedinUrl && (
                      <a
                        href={leader.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${leader.name} on LinkedIn`}
                        className="btn-press mt-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] text-[var(--green-700)] hover:border-[var(--green-700)] hover:bg-[var(--green-100)]"
                      >
                        <LinkedInIcon className="h-4 w-4" />
                      </a>
                    )}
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
                className="card-hover-lift rounded-2xl border border-[var(--border)] bg-[var(--ivory)] p-6 text-center hover:border-[var(--green-100)] hover:shadow-md"
              >
                <p className="text-3xl font-bold text-[var(--green-700)]">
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

      {/* CTA Band — Deep Emerald Green */}
      <section className="bg-green-cta relative overflow-hidden py-14 text-white">
        <ParticleCanvas density="light" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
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
