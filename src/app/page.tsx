import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronRight,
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
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceImage } from "@/components/ServiceImage";
import { TiltCard3D } from "@/components/TiltCard3D";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { HomeClientSections } from "./HomeClientSections";
import {
  MARQUEE_NICHES,
  ABOUT_PREVIEW,
  PILLARS,
  TESTIMONIALS,
  CTA_BAND,
  SITE_CONFIG,
} from "@/data/content";
import { MAIN_SERVICE_CATEGORIES } from "@/data/services";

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

      {/* ===================== SERVICES (6 Main Categories) ===================== */}
      <section id="services" className="bg-white py-16 lg:py-20">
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

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_SERVICE_CATEGORIES.map((cat, idx) => {
              const CatIcon = cat.icon;
              return (
                <MotionReveal
                  key={cat.key}
                  delayMs={(idx % 3) * 60}
                  className="h-full"
                >
                  <TiltCard3D className="h-full rounded-2xl">
                    <article className="group card-hover-lift flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs hover:border-[var(--green-100)] hover:shadow-lg">
                      <div className="relative mb-4 aspect-[3/4] max-h-[380px] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--cool-grey)] sm:max-h-[420px] lg:max-h-none">
                        <ServiceImage
                          src={cat.image}
                          alt={cat.imageAlt}
                          categoryKey={cat.key}
                          eager={idx < 3}
                          sizes="(max-width: 640px) calc(100vw - 64px), (max-width: 1024px) calc(50vw - 48px), 360px"
                          className="transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span
                          className="absolute bottom-3 left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--green-100)] bg-white/95 text-[var(--green-700)] shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-600)] group-hover:text-white"
                          aria-hidden="true"
                        >
                          <CatIcon className="h-5 w-5" />
                        </span>
                        <Link
                          href={`/services?category=${cat.key}#${cat.key}`}
                          aria-label={`View all services in ${cat.label}`}
                          className="btn-press absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--red-600)] text-white shadow-sm hover:bg-[var(--red-700)]"
                        >
                          <ArrowRight
                            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>

                      <h3 className="text-lg font-bold text-[var(--ink)]">
                        {cat.label}
                      </h3>
                      <span
                        className="mt-2 h-0.5 w-8 rounded-full bg-gradient-to-r from-[var(--red-600)] to-[var(--green-600)] transition-all duration-200 group-hover:w-12"
                        aria-hidden="true"
                      />
                      <p className="mt-2.5 text-sm leading-relaxed text-[var(--text)]">
                        {cat.homeDescription}
                      </p>
                      <ul className="mt-3.5 flex-1 space-y-2 border-t border-[var(--border)] pt-3">
                        {cat.exampleServices.map((svcName) => (
                          <li
                            key={svcName}
                            className="flex items-start gap-2 text-sm text-[var(--text)]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--green-600)]"
                              aria-hidden="true"
                            />
                            <span>{svcName}</span>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={`/services?category=${cat.key}#${cat.key}`}
                        className="link-underline-slide mt-5 inline-flex w-fit items-center gap-1.5 py-1 text-sm font-semibold text-[var(--red-700)] transition-colors hover:text-[var(--red-600)]"
                      >
                        <span>View all</span>
                        <ChevronRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </article>
                  </TiltCard3D>
                </MotionReveal>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="group btn-press btn-shimmer bg-crimson-btn inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-8 py-3 text-sm font-semibold text-white shadow-md hover:shadow-lg"
            >
              <span>View All Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* CTA Banner beneath Services — Deep Emerald Green */}
          <MotionReveal>
            <div className="bg-green-cta mt-12 rounded-3xl px-5 py-8 text-center text-white shadow-lg sm:mt-14 sm:px-12 sm:py-10">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Let&apos;s grow your brand together
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-emerald-50/90">
                Talk to our team for a free consultation across social media,
                paid ads, website development, design, SEO, or automation.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {[
                  "40 Digital Services",
                  "7 Specialized Categories",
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
      <section className="bg-[var(--ivory)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="What We Stand For"
            title="The Four Pillars of KarrierXcel"
          />

          <div className="mt-12 grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:items-center lg:gap-6">
            <div className="contents lg:block lg:space-y-6">
              {PILLARS.slice(0, 2).map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.iconName];
                return (
                  <MotionReveal key={pillar.title} className="h-full lg:h-auto">
                    <TiltCard3D className="h-full rounded-2xl lg:h-auto">
                      <div className="group card-hover-lift flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs hover:border-[var(--green-100)] hover:shadow-md lg:items-start lg:text-left">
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

            {/* Central Logo Emblem */}
            <MotionReveal className="order-first sm:col-span-2 lg:order-none lg:col-span-1">
              <TiltCard3D tiltMaxDeg={4} className="mx-auto max-w-xs rounded-3xl">
                <div className="flex flex-col items-center justify-center rounded-3xl border border-[var(--green-100)] bg-white p-6 text-center shadow-md sm:p-8">
                  <div className="flex h-24 w-24 items-center justify-center rounded-2xl bg-[var(--cool-grey)] p-3.5 sm:h-28 sm:w-28 sm:p-4">
                    <Image
                      src={SITE_CONFIG.logo.src}
                      alt={SITE_CONFIG.logo.alt}
                      width={SITE_CONFIG.logo.width}
                      height={SITE_CONFIG.logo.height}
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
            </MotionReveal>

            <div className="contents lg:block lg:space-y-6">
              {PILLARS.slice(2, 4).map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.iconName];
                return (
                  <MotionReveal key={pillar.title} className="h-full lg:h-auto">
                    <TiltCard3D className="h-full rounded-2xl lg:h-auto">
                      <div className="group card-hover-lift flex h-full flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs hover:border-[var(--green-100)] hover:shadow-md lg:items-start lg:text-left">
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
              <Image
                src="/images/faq-illustration.svg"
                alt="FAQ illustration"
                width={420}
                height={352}
                loading="lazy"
                className="mx-auto mt-6 block w-full max-w-[260px] sm:max-w-xs lg:mx-0 lg:max-w-sm"
              />
            </div>

            <HomeClientSections variant="faq-accordion" />
          </div>
        </div>
      </section>

      {/* ===================== CONTACT QUICK BRIEF (Ivory) ===================== */}
      <section className="bg-[var(--ivory)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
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

            <div className="rounded-3xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-7">
              <QuoteForm source="home-brief" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA BAND — Deep Emerald Green + Light Particles ===================== */}
      <section className="bg-green-cta relative overflow-hidden py-16 text-white">
        <ParticleCanvas density="light" />
        <div className="relative z-10 mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow={CTA_BAND.eyebrow}
            title={CTA_BAND.title}
            subtitle={CTA_BAND.description}
            tone="dark"
          />
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <HomeClientSections variant="final-cta" />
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
