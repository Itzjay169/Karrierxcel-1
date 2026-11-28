import type { Metadata } from "next";
import { AnimatedHeading } from "@/components/AnimatedHeading";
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
      <section className="bg-gradient-to-br from-[var(--ivory)] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <AnimatedHeading
            as="h1"
            eyebrow="Our Services"
            title={
              <>
                Complete Digital Services to{" "}
                <span className="text-[var(--brand-red)]">
                  Grow Your Brand
                </span>
              </>
            }
            subtitle={`From social media marketing and paid advertising to website development, design, SEO, and lead automation — ${SERVICES.length} focused services across ${SERVICE_CATEGORIES.length} categories.`}
          />
        </div>
      </section>

      {/* Sticky Category Filter + 40 Services Grid */}
      <ServicesGrid initialCategory={validCategory} />

      {/* Process Section */}
      <section className="bg-[var(--cool-grey)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow="Our Process"
            title="How We Work — 5 Clear Steps"
          />
          <ProcessStepper />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <AnimatedHeading
              eyebrow="FAQ"
              title="Frequently Asked Questions"
            />
          </div>
          <FaqAccordion />
        </div>
      </section>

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
            <ServicesCta />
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
