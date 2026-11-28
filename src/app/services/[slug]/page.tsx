import type { Metadata } from "next";
import Image from "next/image";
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
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MotionReveal } from "@/components/MotionReveal";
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
      <section className="bg-gradient-to-br from-[var(--bg-soft)] to-white py-12 sm:py-16">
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
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--red-600)]"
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
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-900"
                >
                  <MessageCircle
                    className="h-4 w-4 text-emerald-700"
                    aria-hidden="true"
                  />
                  <span>Enquire on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-lg overflow-hidden rounded-3xl border border-[var(--border)] bg-white p-6 shadow-md">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[var(--bg-soft)]">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 512px"
                  className="object-cover"
                />
                <span
                  className="absolute bottom-4 left-4 inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--red-100)] bg-white text-[var(--red-600)] shadow-md"
                  aria-hidden="true"
                >
                  <Icon className="h-6 w-6" />
                </span>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-[var(--text)]">
                <span>Category: {service.categoryLabel}</span>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1 font-semibold text-[var(--red-700)] hover:underline"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  All 40 Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services in Same Category */}
      {siblingServices.length > 0 && (
        <section className="bg-white py-14 lg:py-16">
          <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <SectionEyebrow label={service.categoryLabel} align="left" />
                <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
                  Related Services
                </h2>
              </div>
              <Link
                href={`/services?category=${service.categoryKey}#${service.categoryKey}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--red-700)] hover:underline"
              >
                View all in {service.categoryLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {siblingServices.map((rel) => {
                const RelIcon = rel.icon;
                return (
                  <MotionReveal key={rel.id} className="h-full">
                    <article className="group flex h-full flex-col rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--red-100)] hover:shadow-md">
                      <div className="mb-3 flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--red-100)] text-[var(--red-700)]">
                          <RelIcon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <Link
                          href={`/services/${rel.slug}`}
                          aria-label={`View ${rel.title}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition group-hover:border-[var(--red-600)] group-hover:bg-[var(--red-600)] group-hover:text-white"
                        >
                          <ArrowRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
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
                        Learn more
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </article>
                  </MotionReveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* CTA Band */}
      <section className="bg-gradient-to-r from-[var(--red-600)] to-[var(--red-700)] py-14 text-white">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <h2 className="heading-section font-bold text-white">
            {CTA_BAND.title}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-white/90">
            Interested in {service.title}? Request a tailored quote or speak with
            our team directly.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <ServicesCta serviceTitle={service.title} />
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition hover:-translate-y-0.5 hover:bg-white/20"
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
