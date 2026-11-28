import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Target,
  Shield,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { MotionReveal } from "@/components/MotionReveal";
import { QuoteForm } from "@/components/QuoteForm";
import { HomeClientSections } from "./HomeClientSections";
import {
  HERO_CONTENT,
  MARQUEE_NICHES,
  SERVICES,
  ABOUT_PREVIEW,
  WHY_CHOOSE_US,
  INDUSTRIES_SERVED,
  PILLARS,
  TESTIMONIALS,
  CHANNELS_SECTION,
  CTA_BAND,
  SITE_CONFIG,
} from "@/data/content";

const PILLAR_ICON_MAP = {
  target: Target,
  shield: Shield,
  sparkles: Sparkles,
  trending: TrendingUp,
} as const;

export default function HomePage() {
  const featuredServices = SERVICES.filter((s) => s.featuredOnHome);

  return (
    <>
      {/* ===================== HERO ===================== */}
      <section className="relative overflow-hidden bg-white pb-16 pt-8 sm:pt-12 lg:pb-20 lg:pt-16">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center gap-10 px-4 sm:px-6 lg:flex-row lg:gap-12 lg:px-8">
          <div className="flex flex-1 flex-col items-start text-left">
            <SectionEyebrow label={HERO_CONTENT.eyebrow} align="left" />
            <h1 className="heading-hero mt-4 font-extrabold text-[var(--ink)]">
              {HERO_CONTENT.headlineStart}{" "}
              <span className="text-[var(--brand-red)]">
                {HERO_CONTENT.headlineHighlight}
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text)] sm:text-lg">
              {HERO_CONTENT.description}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <HomeClientSections variant="hero-cta" />
              <Link
                href="/services"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--red-600)] hover:bg-[var(--bg-soft)] hover:text-[var(--red-700)]"
              >
                {HERO_CONTENT.secondaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Hero Stats */}
            <div className="mt-10 grid w-full grid-cols-2 gap-4 sm:grid-cols-4">
              {HERO_CONTENT.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-[var(--border)] bg-white p-4 text-center shadow-xs"
                >
                  <p className="text-2xl font-bold text-[var(--brand-red)]">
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
            <Image
              src={HERO_CONTENT.heroImage.src}
              alt={HERO_CONTENT.heroImage.alt}
              width={HERO_CONTENT.heroImage.width}
              height={HERO_CONTENT.heroImage.height}
              priority
              className="mx-auto w-full max-w-lg lg:max-w-none"
            />
          </div>
        </div>
      </section>

      {/* ===================== MARQUEE ===================== */}
      <section className="border-y border-[var(--border)] bg-[var(--bg-soft)] py-4">
        <div
          className="marquee-wrapper overflow-hidden"
          aria-label="Industries and niches served by KarrierXcel"
        >
          <div className="animate-marquee">
            {[...MARQUEE_NICHES, ...MARQUEE_NICHES].map((niche, i) => (
              <span
                key={`${niche}-${i}`}
                className="mx-6 inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[var(--ink)]"
              >
                <span
                  className="text-[var(--brand-red)]"
                  aria-hidden="true"
                >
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
          <div className="text-center">
            <SectionEyebrow label="Our Services & Programs" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              Skill Bundles &amp; Career Tracks
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--text)]">
              Curated learning paths covering foundational communication
              to advanced AI productivity, digital marketing, and freelance
              mastery.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredServices.map((svc) => (
              <MotionReveal key={svc.id}>
                <article className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--red-100)] hover:shadow-lg">
                  <div className="relative mb-4 h-40 w-full overflow-hidden rounded-xl bg-[var(--bg-soft)]">
                    <Image
                      src={svc.image}
                      alt={svc.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-contain p-4"
                      loading="lazy"
                    />
                    {svc.badge && (
                      <span className="absolute left-3 top-3 rounded-full bg-[var(--red-600)] px-2.5 py-0.5 text-xs font-semibold text-white">
                        {svc.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-lg font-bold text-[var(--ink)]">
                    {svc.title}
                  </h3>
                  {svc.priceTag && (
                    <p className="mt-1 text-sm font-semibold text-[var(--brand-red)]">
                      {svc.priceTag}
                    </p>
                  )}
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text)]">
                    {svc.shortDescription}
                  </p>
                  <Link
                    href={`/services#${svc.slug}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--red-600)] transition hover:text-[var(--red-700)]"
                  >
                    View Details
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </article>
              </MotionReveal>
            ))}
          </div>

          {/* CTA Banner beneath Services */}
          <MotionReveal>
            <div className="mt-14 rounded-2xl bg-gradient-to-r from-[var(--red-600)] to-[var(--red-700)] px-8 py-10 text-center text-white shadow-lg sm:px-12">
              <h3 className="text-xl font-bold sm:text-2xl">
                Let&apos;s grow your skills &amp; career together
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm text-white/90">
                Talk to a KarrierXcel advisor for personalized course
                recommendations, bundle guidance, or Refer &amp; Earn inquiries.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <HomeClientSections variant="services-cta" />
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      {/* ===================== ABOUT PREVIEW ===================== */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <MotionReveal>
              <div>
                <SectionEyebrow
                  label={ABOUT_PREVIEW.eyebrow}
                  align="left"
                />
                <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
                  {ABOUT_PREVIEW.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-[var(--text)]">
                  {ABOUT_PREVIEW.description}
                </p>
                <div className="mt-6 space-y-4">
                  {ABOUT_PREVIEW.values.map((v) => (
                    <div key={v.title} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--red-100)] text-[var(--red-600)]">
                        ✓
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
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2">
                  <Image
                    src={ABOUT_PREVIEW.collage.main.src}
                    alt={ABOUT_PREVIEW.collage.main.alt}
                    width={ABOUT_PREVIEW.collage.main.width}
                    height={ABOUT_PREVIEW.collage.main.height}
                    loading="lazy"
                    className="h-auto w-full rounded-2xl border border-[var(--border)] bg-white object-contain p-4 shadow-sm"
                  />
                </div>
                {ABOUT_PREVIEW.collage.small.map((img) => (
                  <Image
                    key={img.src}
                    src={img.src}
                    alt={img.alt}
                    width={img.width}
                    height={img.height}
                    loading="lazy"
                    className="h-auto w-full rounded-xl border border-[var(--border)] bg-white object-contain p-3 shadow-xs"
                  />
                ))}
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* ===================== WHY CHOOSE US ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label={WHY_CHOOSE_US.eyebrow} />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              {WHY_CHOOSE_US.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--text)]">
              {WHY_CHOOSE_US.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
            <MotionReveal>
              <Image
                src={WHY_CHOOSE_US.illustration.src}
                alt={WHY_CHOOSE_US.illustration.alt}
                width={WHY_CHOOSE_US.illustration.width}
                height={WHY_CHOOSE_US.illustration.height}
                loading="lazy"
                className="mx-auto w-full max-w-md"
              />
            </MotionReveal>

            <div className="space-y-5">
              {WHY_CHOOSE_US.benefits.map((b, idx) => (
                <MotionReveal key={b.title} delayMs={idx * 80}>
                  <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-xs transition hover:border-[var(--red-100)] hover:shadow-sm">
                    <h3 className="text-base font-bold text-[var(--ink)]">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[var(--text)]">
                      {b.description}
                    </p>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {WHY_CHOOSE_US.statTiles.map((tile) => (
              <div
                key={tile.label}
                className="rounded-xl bg-[var(--bg-soft)] p-4 text-center"
              >
                <p className="text-xl font-bold text-[var(--brand-red)]">
                  {tile.value}
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--ink)]">
                  {tile.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== INDUSTRIES WE SERVE ===================== */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="Who We Serve" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              Designed for Your Growth Stage
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_SERVED.map((ind, idx) => (
              <MotionReveal key={ind.title} delayMs={idx * 60}>
                <div className="flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
                  <Image
                    src={ind.image}
                    alt={ind.imageAlt}
                    width={56}
                    height={56}
                    loading="lazy"
                    className="shrink-0 rounded-xl bg-[var(--bg-soft)] p-2"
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
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== OUR PROCESS ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="Our Process" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              Your 5-Step Journey with KarrierXcel
            </h2>
          </div>

          <HomeClientSections variant="process-stepper" />
        </div>
      </section>

      {/* ===================== WHAT WE STAND FOR (Pillars) ===================== */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="What We Stand For" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              The Four Pillars of KarrierXcel
            </h2>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PILLARS.map((pillar) => {
              const Icon = PILLAR_ICON_MAP[pillar.iconName];
              return (
                <MotionReveal key={pillar.title}>
                  <div className="flex flex-col items-center rounded-2xl border border-[var(--border)] bg-white p-6 text-center shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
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

      {/* ===================== TESTIMONIALS ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="Testimonials" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              Some Words From Our Students
            </h2>
          </div>

          <div
            className="testimonial-track mt-12 overflow-hidden"
            aria-label="Student testimonials carousel"
          >
            <div className="animate-testimonial-marquee">
              {[...TESTIMONIALS, ...TESTIMONIALS].map((t, i) => (
                <blockquote
                  key={`${t.id}-${i}`}
                  className="mx-3 inline-block w-80 shrink-0 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-xs"
                >
                  <p className="text-sm italic leading-relaxed text-[var(--text)]">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <footer className="mt-4 flex items-center gap-3">
                    <span
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--red-100)] text-sm font-bold text-[var(--red-600)]"
                      aria-hidden="true"
                    >
                      {t.name
                        .split(" ")
                        .map((w) => w[0])
                        .join("")}
                    </span>
                    <div>
                      <cite className="not-italic text-sm font-semibold text-[var(--ink)]">
                        {t.name}
                      </cite>
                      <p className="text-xs text-[var(--text)]">{t.role}</p>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FAQ ===================== */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-2">
            <div>
              <SectionEyebrow label="FAQ" align="left" />
              <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
                Frequently Asked Questions
              </h2>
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

      {/* ===================== CHANNELS / CAPABILITIES ===================== */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label={CHANNELS_SECTION.eyebrow} />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              {CHANNELS_SECTION.title}
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--text)]">
              {CHANNELS_SECTION.description}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CHANNELS_SECTION.channels.map((ch) => (
              <MotionReveal key={ch.title}>
                <div className="flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
                  <Image
                    src={ch.image}
                    alt={ch.imageAlt}
                    width={48}
                    height={48}
                    loading="lazy"
                    className="shrink-0 rounded-lg bg-[var(--bg-soft)] p-2"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ink)]">
                      {ch.title}
                    </h3>
                    <p className="mt-1 text-xs text-[var(--text)]">
                      {ch.description}
                    </p>
                    <span className="mt-2 inline-block rounded bg-[var(--red-100)] px-2 py-0.5 text-xs font-semibold text-[var(--red-700)]">
                      {ch.metric}
                    </span>
                  </div>
                </div>
              </MotionReveal>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {CHANNELS_SECTION.highlightStats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl bg-[var(--bg-soft)] p-4 text-center"
              >
                <p className="text-lg font-bold text-[var(--brand-red)]">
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

      {/* ===================== CONTACT QUICK BRIEF ===================== */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <SectionEyebrow label="Contact Us" align="left" />
              <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
                Send a Quick Project Brief
              </h2>
              <p className="mt-3 text-base text-[var(--text)]">
                Not sure which course or bundle is right for you? Drop us a
                brief and our advisor will recommend the perfect plan.
              </p>
              <div className="mt-6 space-y-3">
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--red-700)]"
                >
                  ✉ {SITE_CONFIG.contact.email}
                </a>
                <br />
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--red-700)]"
                >
                  📞 {SITE_CONFIG.contact.phoneDisplay}
                </a>
                <p className="text-sm text-[var(--text)]">
                  📍 {SITE_CONFIG.contact.address}
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
              <QuoteForm source="home-brief" />
            </div>
          </div>
        </div>
      </section>

      {/* ===================== FINAL CTA BAND ===================== */}
      <section className="bg-gradient-to-r from-[var(--red-600)] to-[var(--red-700)] py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <SectionEyebrow label={CTA_BAND.eyebrow} />
          <h2 className="heading-section mt-4 font-bold text-white">
            {CTA_BAND.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90">
            {CTA_BAND.description}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <HomeClientSections variant="final-cta" />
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
