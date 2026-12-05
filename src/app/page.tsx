import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Target,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { AboutCollage } from "@/components/AboutCollage";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { HeroSection } from "@/components/HeroSection";
import { IndustriesBentoSection } from "@/components/IndustriesBentoSection";
import { MarketingChannelsHub } from "@/components/MarketingChannelsHub";
import { MotionReveal } from "@/components/MotionReveal";
import {
  ClaySphere3D,
  IsometricCube3D,
  OrbitalHalo3D,
} from "@/components/Objects3D";
import { QuoteForm } from "@/components/QuoteForm";
import { HomeServicesGrid } from "@/components/HomeServicesGrid";
import { StartYourJourneyBand } from "@/components/StartYourJourneyBand";
import { TiltCard3D } from "@/components/TiltCard3D";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { HomeClientSections } from "./HomeClientSections";
import {
  MARQUEE_NICHES,
  ABOUT_PREVIEW,
  PILLARS,
  TESTIMONIALS,
  SITE_CONFIG,
} from "@/data/content";

const PILLAR_ICON_MAP = {
  target: Target,
  shield: Shield,
  sparkles: Sparkles,
  trending: TrendingUp,
} as const;

export default function HomePage() {
  return (
    <>
      {/* ===================== HERO (Image H · Red + Green 3D) ===================== */}
      <HeroSection />

      {/* ===================== MARQUEE ===================== */}
      <section className="border-y border-[var(--border)] bg-[var(--cool-grey)] py-4">
        <div
          className="marquee-wrapper touch-pan-y overflow-hidden"
          aria-label="Digital services and solutions by KarrierXcel"
        >
          <div className="animate-marquee">
            {[...MARQUEE_NICHES, ...MARQUEE_NICHES].map((niche, i) => (
              <span
                key={`${niche}-${i}`}
                className="mx-6 inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[var(--ink)]"
              >
                <span className="text-[var(--red-600)]" aria-hidden="true">
                  ✦
                </span>
                {niche}
              </span>
            ))}
          </div>
        </div>
        {/* Opposite-direction secondary row */}
        <div
          className="marquee-wrapper touch-pan-y mt-2 overflow-hidden"
          aria-hidden="true"
        >
          <div className="animate-marquee-reverse">
            {[...MARQUEE_NICHES, ...MARQUEE_NICHES].reverse().map((niche, i) => (
              <span
                key={`rev-${niche}-${i}`}
                className="mx-6 inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[var(--text)]"
              >
                <span className="text-[var(--green-700)]" aria-hidden="true">
                  ✦
                </span>
                {niche}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== SERVICES (6 Main Categories — Side-wise Mobile Track / Responsive Grid) ===================== */}
      <section id="services" className="overflow-x-clip bg-white py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Our Services"
            title={
              <>
                Complete Digital Services to{" "}
                <span className="text-[var(--red-600)]">
                  Grow Your Brand
                </span>
              </>
            }
            subtitle="From social media marketing and paid ads to website development, design, SEO, and automation — tailored digital solutions under one roof."
          />

          <HomeServicesGrid />

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="group btn-3d-red btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white"
            >
              <span>View All Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* CTA Banner beneath Services — 3D Emerald Slab */}
          <MotionReveal>
            <div className="bg-green-cta relative mt-12 overflow-hidden rounded-3xl border border-white/15 px-5 py-8 text-center text-white shadow-[0_8px_0_#073b2a,0_20px_38px_-10px_rgba(7,59,42,0.38)] sm:mt-14 sm:px-12 sm:py-10">
              <ClaySphere3D
                size={26}
                theme="gold"
                className="pointer-events-none absolute left-5 top-5 hidden sm:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-5 right-6 hidden sm:block"
              >
                <IsometricCube3D size={34} theme="glass" />
              </div>
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Let&apos;s grow your brand together
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-emerald-50/90">
                Talk to our team for a free consultation across social media,
                paid ads, website development, design, SEO, or automation.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {[
                  "15 Digital Services",
                  "6 Specialized Categories",
                  "Transparent Delivery",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[var(--gold)]"
                      aria-hidden="true"
                    />
                    {badge}
                  </span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <HomeClientSections variant="services-cta" />
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ===================== ABOUT PREVIEW + COLLAGE (Image B) ===================== */}
      <section className="bg-[var(--ivory)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">
            <MotionReveal>
              <div>
                <AnimatedHeading
                  eyebrow={ABOUT_PREVIEW.eyebrow}
                  title={ABOUT_PREVIEW.title}
                  align="left"
                />
                <p className="mt-4 text-base leading-relaxed text-[var(--text)]">
                  {ABOUT_PREVIEW.description}
                </p>
                <div className="mt-6 space-y-4">
                  {ABOUT_PREVIEW.values.map((v) => (
                    <div key={v.title} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--green-100)] text-[var(--green-700)]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[var(--ink)]">
                          {v.title}
                        </p>
                        <p className="text-sm text-[var(--text)]">
                          {v.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </MotionReveal>

            <AboutCollage />
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US (White) ===================== */}
      <WhyChooseUsSection background="white" />

      {/* ===================== INDUSTRIES WE SERVE BENTO GRID (Image A + Light Particles) ===================== */}
      <IndustriesBentoSection />

      {/* ===================== OUR PROCESS (White) ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Our Process"
            title="Your 5-Step Journey with KarrierXcel"
          />
          <HomeClientSections variant="process-stepper" />
        </div>
      </section>

      {/* ===================== WHAT WE STAND FOR (Pillars, Ivory) ===================== */}
      <section className="bg-[var(--ivory)] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="What We Stand For"
            title="The Four Pillars of KarrierXcel"
          />

          <div className="mt-10 grid grid-cols-1 items-stretch gap-4 min-[480px]:grid-cols-2 sm:mt-12 sm:gap-5 lg:grid-cols-3 lg:items-center lg:gap-6">
            <div className="contents lg:block lg:space-y-6">
              {PILLARS.slice(0, 2).map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.iconName];
                return (
                  <MotionReveal key={pillar.title} className="h-full lg:h-auto">
                    <TiltCard3D className="h-full rounded-2xl lg:h-auto">
                      <div className="group surface-3d flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-5 text-center hover:border-[var(--green-100)] sm:p-6 lg:items-start lg:text-left">
                        <span className="clay-icon-green mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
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

            {/* Central 3D Floating Logo Pedestal with Orbital Halo */}
            <MotionReveal className="order-first min-[480px]:col-span-2 lg:order-none lg:col-span-1">
              <div className="relative mx-auto max-w-xs py-4">
                <OrbitalHalo3D className="opacity-85" />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-4 top-2 hidden sm:block"
                >
                  <IsometricCube3D size={36} theme="red" />
                </div>
                <ClaySphere3D
                  size={24}
                  theme="gold"
                  floatAlt
                  className="pointer-events-none absolute -right-2 bottom-3 hidden sm:block"
                />
                <TiltCard3D tiltMaxDeg={5} className="relative z-10 rounded-3xl">
                  <div className="surface-3d flex flex-col items-center justify-center rounded-3xl border border-[var(--green-100)] bg-white p-6 text-center sm:p-8">
                    <div className="surface-3d flex h-24 w-24 items-center justify-center rounded-2xl border border-[var(--border)] bg-[var(--cool-grey)] p-3.5 sm:h-28 sm:w-28 sm:p-4">
                      <Image
                        src={SITE_CONFIG.logo.src}
                        alt={SITE_CONFIG.logo.alt}
                        width={SITE_CONFIG.logo.width}
                        height={SITE_CONFIG.logo.height}
                        sizes="96px"
                        loading="lazy"
                        className="h-auto w-20 object-contain sm:w-24"
                      />
                    </div>
                    <p className="mt-4 font-[family-name:var(--font-poppins)] text-base font-bold text-[var(--ink)]">
                      {SITE_CONFIG.brandName}
                    </p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--green-700)]">
                      {SITE_CONFIG.tagline}
                    </p>
                  </div>
                </TiltCard3D>
              </div>
            </MotionReveal>

            <div className="contents lg:block lg:space-y-6">
              {PILLARS.slice(2, 4).map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.iconName];
                return (
                  <MotionReveal key={pillar.title} className="h-full lg:h-auto">
                    <TiltCard3D className="h-full rounded-2xl lg:h-auto">
                      <div className="group surface-3d flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center hover:border-[var(--green-100)] lg:items-start lg:text-left">
                        <span className="clay-icon-green mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl text-white transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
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
        </div>
      </section>

      {/* ===================== MARKETING CHANNELS HUB (3D Elements + Particles) ===================== */}
      <MarketingChannelsHub />

      {/* ===================== TESTIMONIALS (Cool Grey) ===================== */}
      <section className="bg-[var(--cool-grey)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Testimonials"
            title="Some Words From Our Students"
          />
          <TestimonialsCarousel items={TESTIMONIALS} />
        </div>
      </section>

      {/* ===================== FAQ (White) ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            <div>
              <AnimatedHeading
                eyebrow="FAQ"
                title="Frequently Asked Questions"
                align="left"
              />
              <div className="relative mx-auto mt-6 max-w-[340px] sm:max-w-[460px] lg:mx-0">
                <ClaySphere3D
                  size={22}
                  theme="green"
                  className="pointer-events-none absolute -right-2 -top-2 z-20"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-2 -left-2 z-20"
                >
                  <IsometricCube3D size={28} theme="gold" />
                </div>
                <TiltCard3D tiltMaxDeg={3.5} className="rounded-3xl">
                  <div className="surface-3d relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--cool-grey)] px-3 pt-4 sm:px-5 sm:pt-5">
                    <Image
                      src="/images/faq-scene.webp"
                      alt="Frequently asked questions — learner considering KarrierXcel services and training"
                      width={960}
                      height={640}
                      sizes="(max-width: 640px) 340px, 460px"
                      loading="lazy"
                      className="mx-auto block aspect-[3/2] w-full object-contain object-bottom drop-shadow-[0_14px_22px_rgba(15,23,42,0.14)]"
                    />
                  </div>
                </TiltCard3D>
              </div>
            </div>

            <HomeClientSections variant="faq-accordion" />
          </div>
        </div>
      </section>

      {/* ===================== CONTACT QUICK BRIEF (Ivory) ===================== */}
      <section className="relative overflow-hidden bg-[var(--ivory)] py-12 sm:py-16 lg:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[6%] top-10 hidden lg:block"
        >
          <ClaySphere3D size={30} theme="red" floatAlt className="opacity-70" />
        </div>
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-10">
            <div>
              <AnimatedHeading
                eyebrow="Contact Us"
                title="Send a Quick Project Brief"
                align="left"
              />
              <p className="mt-3 text-base text-[var(--text)]">
                Not sure which service mix is right for you? Drop us a brief and
                our team will recommend the best fit.
              </p>
              <div className="mt-6 space-y-3.5">
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="link-underline-slide flex w-fit items-center gap-2.5 py-1 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--green-700)]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[var(--red-600)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="link-underline-slide flex w-fit items-center gap-2.5 py-1 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--green-700)]"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[var(--red-600)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
                <p className="flex items-center gap-2.5 py-1 text-sm text-[var(--text)]">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[var(--red-600)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.address}</span>
                </p>
              </div>
            </div>

            <div className="surface-3d rounded-3xl border border-[var(--border)] bg-white p-4 sm:p-7">
              <QuoteForm source="home-brief" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA BAND — Vibrant Red + 3D Elements ===================== */}
      <StartYourJourneyBand
        primaryAction={<HomeClientSections variant="final-cta" />}
      />
    </>
  );
}
