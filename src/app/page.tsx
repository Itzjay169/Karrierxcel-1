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
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { HeroVisualStage } from "@/components/HeroVisualStage";
import { MotionReveal } from "@/components/MotionReveal";
import { QuoteForm } from "@/components/QuoteForm";
import { ServiceImage } from "@/components/ServiceImage";
import { TestimonialsCarousel } from "@/components/TestimonialsCarousel";
import { TiltCard3D } from "@/components/TiltCard3D";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { HomeClientSections } from "./HomeClientSections";
import {
  HERO_CONTENT,
  MARQUEE_NICHES,
  ABOUT_PREVIEW,
  INDUSTRIES_SERVED,
  PILLARS,
  TESTIMONIALS,
  CHANNELS_SECTION,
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
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden bg-white pb-14 pt-6 sm:pt-8 lg:pb-20 lg:pt-10">
        {/* Soft animated low-contrast background blobs */}
        <div
          aria-hidden="true"
          className="animate-blob-drift pointer-events-none absolute -right-32 -top-32 hidden h-96 w-96 rounded-full bg-[var(--navy-100)] opacity-55 blur-3xl md:block"
        />
        <div
          aria-hidden="true"
          className="animate-blob-drift pointer-events-none absolute -left-24 bottom-0 hidden h-72 w-72 rounded-full bg-[var(--red-100)] opacity-40 blur-3xl md:block"
        />

        <div className="relative mx-auto flex max-w-[1240px] flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:gap-12 lg:px-8">
          <div className="flex flex-1 flex-col items-start text-left">
            <AnimatedHeading
              as="h1"
              eyebrow={HERO_CONTENT.eyebrow}
              title={
                <>
                  {HERO_CONTENT.headlineStart}{" "}
                  <span className="text-gradient-brand">
                    {HERO_CONTENT.headlineHighlight}
                  </span>
                </>
              }
              align="left"
            />
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text)] sm:text-lg">
              {HERO_CONTENT.description}
            </p>
            <div className="mt-6 flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:items-center">
              <HomeClientSections variant="hero-cta" />
              <Link
                href="/services"
                className="group btn-press inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] hover:border-[var(--navy)] hover:bg-[var(--navy-100)] hover:text-[var(--navy)]"
              >
                <span>{HERO_CONTENT.secondaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>

            {/* Hero Stats (2x2 on mobile, 4-col on desktop) */}
            <div className="mt-10 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
              {HERO_CONTENT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="card-hover-lift rounded-xl border border-[var(--border)] bg-white p-4 text-center shadow-xs hover:border-[var(--navy-100)] hover:shadow-md"
                >
                  <p className="text-2xl font-bold text-[var(--navy)]">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                    />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-[var(--ink)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex-1 lg:flex lg:justify-end">
            <HeroVisualStage
              src={HERO_CONTENT.heroImage.src}
              alt={HERO_CONTENT.heroImage.alt}
              width={HERO_CONTENT.heroImage.width}
              height={HERO_CONTENT.heroImage.height}
            />
          </div>
        </div>
      </section>

      {/* ===================== MARQUEE ===================== */}
      <section className="border-y border-[var(--border)] bg-[var(--cool-grey)] py-4">
        <div
          className="marquee-wrapper touch-pan-y overflow-hidden"
          aria-label="Industries and niches served by KarrierXcel"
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
                <span className="text-[var(--gold-text)]" aria-hidden="true">
                  ✦
                </span>
                {niche}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== SERVICES ===================== */}
      <section id="services" className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Our Services"
            title={
              <>
                Complete Digital Services to{" "}
                <span className="text-[var(--brand-red)]">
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
                    <article className="group card-hover-lift flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs hover:border-[var(--navy-100)] hover:shadow-lg">
                      {/* Webifyy-style 4:3 visual frame + circular arrow + popped icon */}
                      <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--cool-grey)]">
                        <ServiceImage
                          src={cat.image}
                          alt={cat.imageAlt}
                          categoryKey={cat.key}
                          priority={idx < 3}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          className="transition-transform duration-300 group-hover:scale-105"
                        />
                        <span
                          className="absolute bottom-3 left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--navy-100)] bg-white/95 text-[var(--navy)] shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-600)] group-hover:text-white"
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
                        className="mt-2 h-0.5 w-8 rounded-full bg-gradient-to-r from-[var(--red-600)] to-[var(--gold)] transition-all duration-200 group-hover:w-12"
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
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]"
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

          {/* View All Services Button */}
          <div className="mt-10 text-center">
            <Link
              href="/services"
              className="group btn-press btn-shimmer inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[var(--red-600)] px-8 py-3 text-sm font-semibold text-white shadow-md hover:bg-[var(--red-700)] hover:shadow-lg"
            >
              <span>View All Services</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* CTA Banner beneath Services — Deep Navy */}
          <MotionReveal>
            <div className="bg-navy-cta mt-14 rounded-2xl px-8 py-10 text-center text-white shadow-lg sm:px-12">
              <h3 className="text-xl font-bold text-white sm:text-2xl">
                Let&apos;s grow your brand together
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-slate-200">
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

      {/* ===================== ABOUT PREVIEW (Ivory) ===================== */}
      <section className="bg-[var(--ivory)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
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
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--teal-100)] text-[var(--teal-text)]">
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

            <MotionReveal delayMs={120}>
              <div className="grid grid-cols-3 gap-3">
                <TiltCard3D
                  tiltMaxDeg={3}
                  className="col-span-3 rounded-2xl"
                >
                  <div className="rounded-2xl border border-[var(--border)] bg-white p-4 shadow-sm">
                    <Image
                      src={ABOUT_PREVIEW.collage.main.src}
                      alt={ABOUT_PREVIEW.collage.main.alt}
                      width={ABOUT_PREVIEW.collage.main.width}
                      height={ABOUT_PREVIEW.collage.main.height}
                      loading="lazy"
                      className="h-auto w-full object-contain"
                    />
                  </div>
                </TiltCard3D>
                {ABOUT_PREVIEW.collage.small.map((img) => (
                  <TiltCard3D
                    key={img.src}
                    tiltMaxDeg={4}
                    className="rounded-xl"
                  >
                    <div className="flex h-28 items-center justify-center rounded-xl border border-[var(--border)] bg-white p-3 shadow-xs sm:h-32">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        width={img.width}
                        height={img.height}
                        loading="lazy"
                        className="h-full w-full object-contain"
                      />
                    </div>
                  </TiltCard3D>
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US (White) ===================== */}
      <WhyChooseUsSection background="white" />

      {/* ===================== INDUSTRIES WE SERVE (Cool Grey) ===================== */}
      <section className="bg-[var(--cool-grey)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Who We Serve"
            title="Designed for Your Growth Stage"
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <MotionReveal
                key={ind.title}
                delayMs={(idx % 3) * 60}
                className="h-full"
              >
                <TiltCard3D className="h-full rounded-2xl">
                  <div className="group card-hover-lift flex h-full items-start gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs hover:border-[var(--navy-100)] hover:shadow-md">
                    <Image
                      src={ind.image}
                      alt={ind.imageAlt}
                      width={56}
                      height={56}
                      loading="lazy"
                      className="shrink-0 rounded-xl bg-[var(--navy-100)] p-2 transition-transform duration-200 group-hover:scale-105"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[var(--ink)]">
                        {ind.title}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text)]">
                        {ind.description}
                      </p>
                    </div>
                  </div>
                </TiltCard3D>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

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

          <div className="mt-12 grid grid-cols-1 items-center gap-6 lg:grid-cols-3">
            {/* Left 2 Pillars */}
            <div className="space-y-6">
              {PILLARS.slice(0, 2).map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.iconName];
                return (
                  <MotionReveal key={pillar.title}>
                    <TiltCard3D className="rounded-2xl">
                      <div className="group card-hover-lift flex flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs hover:border-[var(--navy-100)] hover:shadow-md lg:items-start lg:text-left">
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

            {/* Central Logo Emblem */}
            <MotionReveal>
              <TiltCard3D tiltMaxDeg={4} className="mx-auto max-w-xs rounded-3xl">
                <div className="flex flex-col items-center justify-center rounded-3xl border border-[var(--navy-100)] bg-white p-8 text-center shadow-md">
                  <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-[var(--cool-grey)] p-4">
                    <Image
                      src={SITE_CONFIG.logo.src}
                      alt={SITE_CONFIG.logo.alt}
                      width={SITE_CONFIG.logo.width}
                      height={SITE_CONFIG.logo.height}
                      loading="lazy"
                      className="h-auto w-24 object-contain"
                    />
                  </div>
                  <p className="mt-4 font-[family-name:var(--font-poppins)] text-base font-bold text-[var(--ink)]">
                    {SITE_CONFIG.brandName}
                  </p>
                  <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[var(--navy)]">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>
              </TiltCard3D>
            </MotionReveal>

            {/* Right 2 Pillars */}
            <div className="space-y-6">
              {PILLARS.slice(2, 4).map((pillar) => {
                const Icon = PILLAR_ICON_MAP[pillar.iconName];
                return (
                  <MotionReveal key={pillar.title}>
                    <TiltCard3D className="rounded-2xl">
                      <div className="group card-hover-lift flex flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs hover:border-[var(--navy-100)] hover:shadow-md lg:items-start lg:text-left">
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
        </div>
      </section>

      {/* ===================== TESTIMONIALS (White) ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Testimonials"
            title="Some Words From Our Students"
          />
          <TestimonialsCarousel items={TESTIMONIALS} />
        </div>
      </section>

      {/* ===================== FAQ (Cool Grey) ===================== */}
      <section className="bg-[var(--cool-grey)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            <div>
              <AnimatedHeading
                eyebrow="FAQ"
                title="Frequently Asked Questions"
                align="left"
              />
              <Image
                src="/assets/images/faq-illustration.svg"
                alt="FAQ illustration"
                width={420}
                height={352}
                loading="lazy"
                className="mt-6 hidden w-full max-w-sm lg:block"
              />
            </div>

            <HomeClientSections variant="faq-accordion" />
          </div>
        </div>
      </section>

      {/* ===================== CHANNELS / CAPABILITIES BENTO GRID (White) ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow={CHANNELS_SECTION.eyebrow}
            title={CHANNELS_SECTION.title}
            subtitle={CHANNELS_SECTION.description}
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHANNELS_SECTION.channels.map((ch, idx) => (
              <MotionReveal
                key={ch.title}
                delayMs={(idx % 3) * 60}
                className="h-full"
              >
                <TiltCard3D className="h-full rounded-2xl">
                  <div className="group card-hover-lift flex h-full items-start gap-4 rounded-2xl border border-[var(--border)] bg-[var(--ivory)] p-5 shadow-xs hover:border-[var(--navy-100)] hover:shadow-md">
                    <Image
                      src={ch.image}
                      alt={ch.imageAlt}
                      width={48}
                      height={48}
                      loading="lazy"
                      className="shrink-0 rounded-lg bg-white p-2 shadow-xs transition-transform duration-200 group-hover:scale-105"
                    />
                    <div>
                      <h3 className="text-sm font-bold text-[var(--ink)]">
                        {ch.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text)]">
                        {ch.description}
                      </p>
                      <span className="mt-2.5 inline-block rounded bg-[var(--navy-100)] px-2.5 py-0.5 text-xs font-semibold text-[var(--navy)]">
                        {ch.metric}
                      </span>
                    </div>
                  </div>
                </TiltCard3D>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CHANNELS_SECTION.highlightStats.map((s) => (
              <div
                key={s.label}
                className="card-hover-lift rounded-xl border border-[var(--border)] bg-[var(--cool-grey)] p-4 text-center"
              >
                <p className="text-lg font-bold text-[var(--navy)]">
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs font-semibold text-[var(--ink)]">
                  {s.label}
                </p>
              </div>
            ))}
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
                  className="link-underline-slide flex w-fit items-center gap-2.5 py-1 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--navy)]"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[var(--red-600)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="link-underline-slide flex w-fit items-center gap-2.5 py-1 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--navy)]"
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

            <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
              <QuoteForm source="home-brief" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA BAND — Deep Navy ===================== */}
      <section className="bg-navy-cta py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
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
