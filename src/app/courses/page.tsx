import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MotionReveal } from "@/components/MotionReveal";
import { ProcessStepper } from "@/components/ProcessStepper";
import { FaqAccordion } from "@/components/FaqAccordion";
import { COURSE_PACKAGES, CTA_BAND, SITE_CONFIG } from "@/data/content";
import { ServicesCta } from "../services/ServicesCta";

export const metadata: Metadata = {
  title: "Courses & Gyaan Skill Packages",
  description:
    "Explore KarrierXcel's Gyaan Lite, Gyaan Plus+, Gyaan Pro, Gyaan Xpert, and Gyaan Premium skill packages and career training tracks.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/courses`,
  },
};

export default function CoursesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[var(--bg-soft)] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <SectionEyebrow label="Our Packages & Courses" />
          <h1 className="heading-hero mt-4 font-extrabold text-[var(--ink)]">
            Gyaan Skill Bundles &amp;{" "}
            <span className="text-[var(--brand-red)]">Career Tracks</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text)]">
            Structured learning packages — from Gyaan Lite to Gyaan Premium —
            alongside career tracks in communication, digital branding, video
            editing, and AI workflows. Looking for agency services instead?{" "}
            <Link
              href="/services"
              className="font-semibold text-[var(--red-700)] underline underline-offset-2"
            >
              Browse our 40 business services
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Course Cards */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] space-y-10 px-4 sm:px-6 lg:px-8">
          {COURSE_PACKAGES.map((pkg) => {
            const waUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent(
              `Hello KarrierXcel Team, I would like to know more about ${pkg.title}.`,
            )}`;
            return (
              <MotionReveal key={pkg.id}>
                <article
                  id={pkg.slug}
                  className="scroll-mt-24 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-xs transition hover:shadow-md"
                >
                  <div className="grid grid-cols-1 md:grid-cols-5">
                    <div className="relative flex items-center justify-center bg-[var(--bg-soft)] p-8 md:col-span-2">
                      <Image
                        src={pkg.image}
                        alt={pkg.imageAlt}
                        width={320}
                        height={240}
                        loading="lazy"
                        className="h-auto max-h-48 w-auto object-contain"
                      />
                      {pkg.badge && (
                        <span className="absolute left-4 top-4 rounded-full bg-[var(--red-600)] px-3 py-0.5 text-xs font-semibold text-white">
                          {pkg.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col justify-between p-6 md:col-span-3 md:p-8">
                      <div>
                        <span className="mb-1 inline-block text-xs font-semibold uppercase tracking-wider text-[var(--brand-grey)]">
                          {pkg.category}
                        </span>
                        <h2 className="text-xl font-bold text-[var(--ink)]">
                          {pkg.title}
                        </h2>
                        {pkg.priceTag && (
                          <p className="mt-1 text-sm font-semibold text-[var(--red-600)]">
                            {pkg.priceTag}
                          </p>
                        )}
                        <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
                          {pkg.fullDescription}
                        </p>
                        <ul className="mt-4 space-y-2">
                          {pkg.features.map((f) => (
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
                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-[var(--red-600)] px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-700)] hover:shadow-md"
                        >
                          <MessageCircle
                            className="h-4 w-4"
                            aria-hidden="true"
                          />
                          Enquire on WhatsApp
                        </a>
                        <ServicesCta
                          serviceTitle="Something else"
                          label="Request Callback"
                          variant="on-light"
                        />
                      </div>
                    </div>
                  </div>
                </article>
              </MotionReveal>
            );
          })}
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
          <ProcessStepper />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <SectionEyebrow label="FAQ" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              Frequently Asked Questions
            </h2>
          </div>
          <FaqAccordion />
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
            <ServicesCta />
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
