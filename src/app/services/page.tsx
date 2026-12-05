import type { Metadata } from "next";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { InnerPageHero } from "@/components/InnerPageHero";
import { ProcessStepper } from "@/components/ProcessStepper";
import { FaqAccordion } from "@/components/FaqAccordion";
import { StartYourJourneyBand } from "@/components/StartYourJourneyBand";
import { SITE_CONFIG } from "@/data/content";
import { SERVICES, SERVICE_CATEGORIES } from "@/data/services";
import { ServicesGrid } from "./ServicesClientSections";
import { ServicesCta } from "./ServicesCta";

export const metadata: Metadata = {
  title: "Services — Social Media, Paid Ads, Web Development, SEO & Automation",
  description:
    "Explore all 15 digital services across 6 categories at KarrierXcel — Social Media Marketing, Paid Advertising, Website Development, Graphic Design & Video Editing, SEO, and Automation.",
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
      {/* Compact Matching 3D Inner Hero */}
      <InnerPageHero
        eyebrow="Our Services"
        title={
          <>
            Complete Digital Services to{" "}
            <span className="text-[var(--red-600)]">Grow Your Brand</span>
          </>
        }
        subtitle={`From social media marketing and paid advertising to website development, design, SEO, and lead automation — ${SERVICES.length} focused services across ${SERVICE_CATEGORIES.length} categories.`}
      />

      {/* Sticky Category Filter + 15 Services Grid */}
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

      {/* Start Your Journey CTA Band — Vibrant Red + 3D Elements */}
      <StartYourJourneyBand compact primaryAction={<ServicesCta />} />
    </>
  );
}
