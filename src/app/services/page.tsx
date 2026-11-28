import type { Metadata } from "next";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ProcessStepper } from "@/components/ProcessStepper";
import { FaqAccordion } from "@/components/FaqAccordion";
import { SITE_CONFIG, CTA_BAND } from "@/data/content";
import { SERVICES, SERVICE_CATEGORIES } from "@/data/services";
import { ServicesGrid } from "./ServicesClientSections";
import { ServicesCta } from "./ServicesCta";

export const metadata: Metadata = {
  title: "Services — Social Media, Paid Ads, Web Development, SEO & Automation",
  description:
    "Explore all 40 digital services across 7 categories at KarrierXcel — Social Media Marketing, Paid Advertising, Website Development, Graphic Design & Video Editing, SEO, and Automation.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/services`,
  },
};

export default async function ServicesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const params = await searchParams;
  const rawCategory =
    typeof params.category === "string" ? params.category : undefined;
  const validCategory = SERVICE_CATEGORIES.some((c) => c.key === rawCategory)
    ? rawCategory
    : undefined;

  return (
    <>
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[var(--bg-soft)] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <SectionEyebrow label="Our Services" />
          <h1 className="heading-hero mt-4 font-extrabold text-[var(--ink)]">
            Complete Digital Services to{" "}
            <span className="text-[var(--brand-red)]">Grow Your Brand</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-[var(--text)]">
            From social media marketing and paid advertising to website
            development, design, SEO, and lead automation — {SERVICES.length}{" "}
            focused services across {SERVICE_CATEGORIES.length} categories.
          </p>
        </div>
      </section>

      {/* Sticky Category Filter + 40 Services Grid */}
      <ServicesGrid initialCategory={validCategory} />

      {/* Process Section */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <SectionEyebrow label="Our Process" />
            <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
              How We Work — 5 Clear Steps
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
