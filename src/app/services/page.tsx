import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MotionReveal } from "@/components/MotionReveal";
import { SERVICES, PROCESS_STEPS, FAQS, CTA_BAND, SITE_CONFIG } from "@/data/content";
import { ServicesClientSections } from "./ServicesClientSections";

export const metadata: Metadata = {
  title: "Services & Skill Bundles",
  description:
    "Explore KarrierXcel's Gyaan series skill bundles — from foundation communication to advanced AI, digital marketing, freelancing, and spoken English programs with verified certification.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/services`,
  },
};

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[var(--bg-soft)] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <SectionEyebrow label="Our Services" />
          <h1 className="heading-hero mt-4 font-extrabold text-[var(--ink)]">
            Skill Bundles &amp; Career Tracks
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text)]">
            Practical learning programs paired with daily live mentorship,
            verified certification, and career-launch support — from
            Gyaan&nbsp;Lite to Gyaan&nbsp;Premium.
          </p>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] space-y-10 px-4 sm:px-6 lg:px-8">
          {SERVICES.map((svc) => (
            <MotionReveal key={svc.id}>
              <article
                id={svc.slug}
                className="scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-xs transition hover:shadow-md"
              >
                <div className="grid grid-cols-1 md:grid-cols-5">
                  <div className="relative flex items-center justify-center bg-[var(--bg-soft)] p-8 md:col-span-2">
                    <Image
                      src={svc.image}
                      alt={svc.imageAlt}
                      width={320}
                      height={240}
                      loading="lazy"
                      className="h-auto max-h-48 w-auto object-contain"
                    />
                    {svc.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-[var(--red-600)] px-3 py-0.5 text-xs font-semibold text-white">
                        {svc.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col justify-between p-6 md:col-span-3 md:p-8">
                    <div>
                      <span className="mb-1 inline-block text-xs font-semibold uppercase tracking-wider text-[var(--brand-grey)]">
                        {svc.category}
                      </span>
                      <h2 className="text-xl font-bold text-[var(--ink)]">
                        {svc.title}
                      </h2>
                      {svc.priceTag && (
                        <p className="mt-1 text-sm font-semibold text-[var(--brand-red)]">
                          {svc.priceTag}
                        </p>
                      )}
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                        {svc.fullDescription}
                      </p>
                      <ul className="mt-4 space-y-2">
                        {svc.features.map((f) => (
                          <li
                            key={f}
                            className="flex items-start gap-2 text-sm text-[var(--text)]"
                          >
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--red-600)]"
                              aria-hidden="true"
                            />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-5">
                      <ServicesClientSections
                        variant="get-quote"
                        serviceTitle={svc.title}
                      />
                    </div>
                  </div>
                </div>
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>

      {/* Process Section */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="Our Process" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              How It Works — 5 Clear Steps
            </h2>
          </div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {PROCESS_STEPS.map((step) => (
              <MotionReveal key={step.step}>
                <div className="rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--red-600)] text-sm font-bold text-white">
                    {step.step}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-[var(--ink)]">
                    {step.title}
                  </h3>
                  <p className="mt-1 text-xs text-[var(--text)]">
                    {step.subtitle}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="FAQ" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="mt-10 space-y-3">
            {FAQS.map((faq) => (
              <details
                key={faq.id}
                className="group rounded-xl border border-[var(--border)] bg-white shadow-xs"
              >
                <summary className="flex cursor-pointer items-center justify-between gap-3 px-5 py-4 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--red-700)] [&::-webkit-details-marker]:hidden">
                  <span>{faq.question}</span>
                  <span className="text-[var(--red-600)] transition group-open:rotate-180">▾</span>
                </summary>
                <p className="px-5 pb-5 text-sm leading-relaxed text-[var(--text)]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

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
            <ServicesClientSections variant="cta-quote" />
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
