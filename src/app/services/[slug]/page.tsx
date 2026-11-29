import type { Metadata } from "next";
import Link from "next/link";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
} from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { MotionReveal } from "@/components/MotionReveal";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { ServiceImage } from "@/components/ServiceImage";
import { TiltCard3D } from "@/components/TiltCard3D";
import { CTA_BAND, SITE_CONFIG } from "@/data/content";
import {
  SERVICES,
  getServiceBySlug,
  getServicesForCategory,
} from "@/data/services";
import { ServicesCta } from "../ServicesCta";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${service.title} | ${service.categoryLabel}`,
    description: service.description,
    alternates: {
      canonical: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const nonce = (await headers()).get("x-nonce") ?? undefined;
  const Icon = service.icon;
  const siblingServices = getServicesForCategory(service.categoryKey).filter(
    (s) => s.slug !== service.slug,
  );

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent(
    `Hello KarrierXcel Team, I would like to enquire about ${service.title}.`,
  )}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    serviceType: service.categoryLabel,
    url: `${SITE_CONFIG.siteUrl}/services/${service.slug}`,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_CONFIG.siteUrl}/#organization`,
      name: SITE_CONFIG.brandName,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        nonce={nonce}
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />

      {/* Hero / Service Overview */}
      <section className="bg-gradient-to-br from-[var(--ivory)] to-white py-12 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text)]"
          >
            <Link href="/" className="hover:text-[var(--red-700)]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-[var(--red-700)]">
              Services
            </Link>
            <span aria-hidden="true">/</span>
            <Link
              href={`/services?category=${service.categoryKey}#${service.categoryKey}`}
              className="hover:text-[var(--red-700)]"
            >
              {service.categoryLabel}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[var(--ink)]">
              {service.title}
            </span>
          </nav>

          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionEyebrow label={service.categoryLabel} align="left" />
              <h1 className="heading-hero mt-4 font-extrabold text-[var(--ink)]">
                {service.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-[var(--text)]">
                {service.description}
              </p>

              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-xs">
                <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--ink)]">
                  What Is Included
                </h2>
                <ul className="mt-4 space-y-3">
                  {service.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal)]"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <ServicesCta
                  serviceTitle={service.title}
                  label="Get Quote"
                  variant="on-light"
                />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-press inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-950"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <TiltCard3D tiltMaxDeg={3} className="mx-auto w-full max-w-xs rounded-3xl sm:max-w-sm lg:max-w-[420px]">
              <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-white p-4 shadow-md sm:p-5">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--cool-grey)]">
                  <ServiceImage
                    src={service.image}
                    alt={service.imageAlt}
                    slug={service.slug}
                    categoryKey={service.categoryKey}
                    eager
                    sizes="(max-width: 640px) 320px, (max-width: 1024px) 384px, 420px"
                  />
                  <span
                    className="absolute bottom-4 left-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--navy-100)] bg-white text-[var(--navy)] shadow-md"
                    aria-hidden="true"
                  >
                    <Icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--text)]">
                  <span>Category: {service.categoryLabel}</span>
                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 font-semibold text-[var(--red-700)] hover:underline"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    All {SERVICES.length} Services
                  </Link>
                </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* Related Services in Same Category */}
      {siblingServices.length > 0 && (
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <AnimatedHeading
                eyebrow={service.categoryLabel}
                title="Related Services"
                align="left"
              />
              <Link
                href={`/services?category=${service.categoryKey}#${service.categoryKey}`}
                className="link-underline-slide inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--red-700)]"
              >
                <span>View all in {service.categoryLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {siblingServices.map((rel, idx) => {
                const RelIcon = rel.icon;
                return (
                  <MotionReveal
                    key={rel.id}
                    delayMs={(idx % 3) * 50}
                    className="h-full"
                  >
                    <TiltCard3D className="h-full rounded-2xl">
                      <article className="group card-hover-lift flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs hover:border-[var(--navy-100)] hover:shadow-md">
                        <div className="relative mb-3 aspect-[3/4] max-h-[380px] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--cool-grey)] sm:max-h-[420px] lg:max-h-none">
                          <ServiceImage
                            src={rel.image}
                            alt={rel.imageAlt}
                            slug={rel.slug}
                            categoryKey={rel.categoryKey}
                            sizes="(max-width: 640px) calc(100vw - 64px), (max-width: 1024px) calc(50vw - 48px), 360px"
                            className="transition-transform duration-300 group-hover:scale-[1.03]"
                          />
                          <span
                            className="absolute bottom-2.5 left-2.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--navy-100)] bg-white/95 text-[var(--navy)] shadow-xs transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-600)] group-hover:text-white"
                            aria-hidden="true"
                          >
                            <RelIcon className="h-4 w-4" />
                          </span>
                        </div>
                        <h3 className="text-base font-bold text-[var(--ink)]">
                          <Link
                            href={`/services/${rel.slug}`}
                            className="hover:text-[var(--red-700)]"
                          >
                            {rel.title}
                          </Link>
                        </h3>
                        <p className="mt-2 flex-1 text-sm text-[var(--text)]">
                          {rel.description}
                        </p>
                        <Link
                          href={`/services/${rel.slug}`}
                          className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--red-700)]"
                        >
                          <span>Learn more</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </article>
                    </TiltCard3D>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Band — Deep Navy */}
      <section className="bg-navy-cta py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <AnimatedHeading
            eyebrow={CTA_BAND.eyebrow}
            title={CTA_BAND.title}
            subtitle={`Interested in ${service.title}? Request a tailored quote or speak with our team directly.`}
            tone="dark"
          />
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <ServicesCta serviceTitle={service.title} />
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="btn-press inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs hover:bg-white/20"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              {CTA_BAND.secondaryButton}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
