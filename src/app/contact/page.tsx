import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { InnerPageHero } from "@/components/InnerPageHero";
import { MotionReveal } from "@/components/MotionReveal";
import { QuoteForm } from "@/components/QuoteForm";
import { TiltCard3D } from "@/components/TiltCard3D";
import { SITE_CONFIG } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact KarrierXcel for social media marketing, paid advertising, website development, SEO, design, and automation service quotes in Cuttack, Odisha.",
  alternates: {
    canonical: `${SITE_CONFIG.siteUrl}/contact`,
  },
};

const CONTACT_CARDS = [
  {
    icon: Phone,
    title: "Call Us",
    info: SITE_CONFIG.contact.phoneDisplay,
    href: SITE_CONFIG.contact.phoneHref,
    cta: "Call Now",
  },
  {
    icon: Mail,
    title: "Email Us",
    info: SITE_CONFIG.contact.email,
    href: SITE_CONFIG.contact.emailHref,
    cta: "Send Email",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    info: SITE_CONFIG.contact.address,
    href: SITE_CONFIG.contact.googleMapsLink,
    cta: "Get Directions",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    info: SITE_CONFIG.contact.phoneDisplay,
    href: `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent("Hi KarrierXcel, I would like to know more about your services.")}`,
    cta: "Chat Now",
  },
  {
    icon: Clock,
    title: "Working Hours",
    info: SITE_CONFIG.contact.workingHours,
    href: undefined,
    cta: undefined,
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Compact Matching 3D Inner Hero */}
      <InnerPageHero
        eyebrow="Contact"
        title={
          <>
            Get in <span className="text-[var(--red-600)]">Touch</span>
          </>
        }
        subtitle="Have questions about our digital marketing, web development, SEO, design, or lead automation services? We'd love to hear from you."
      />

      {/* Contact Cards */}
      <section
        className="bg-white py-16 lg:py-20"
        aria-labelledby="contact-channels-heading"
      >
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <h2 id="contact-channels-heading" className="sr-only">
            Direct Contact Channels
          </h2>
          <div className="grid grid-cols-1 gap-4 min-[350px]:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {CONTACT_CARDS.map((card, idx) => {
              const Icon = card.icon;
              const Wrapper = card.href ? "a" : "div";
              const isLast = idx === CONTACT_CARDS.length - 1;
              const wrapperProps = card.href
                ? {
                    href: card.href,
                    target: card.href.startsWith("http") ? "_blank" : undefined,
                    rel: card.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined,
                  }
                : {};

              return (
                <MotionReveal
                  key={card.title}
                  delayMs={idx * 50}
                  className={`h-full ${isLast ? "min-[350px]:col-span-2 md:col-span-1" : ""}`}
                >
                  <TiltCard3D className="h-full rounded-2xl">
                    <Wrapper
                      {...wrapperProps}
                      className="group card-hover-lift flex h-full flex-col items-center justify-between rounded-2xl border border-[var(--border)] bg-white p-4 text-center shadow-xs hover:border-[var(--navy-100)] hover:shadow-md sm:p-5"
                    >
                      <div className="flex flex-col items-center">
                        <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--navy-100)] text-[var(--navy)] transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="text-sm font-bold text-[var(--ink)]">
                          {card.title}
                        </h3>
                        <p className="mt-1 break-words [overflow-wrap:anywhere] text-[11px] text-[var(--text)] sm:text-xs">
                          {card.info}
                        </p>
                      </div>
                      {card.cta && (
                        <span className="mt-3 text-xs font-semibold text-[var(--red-700)] transition-colors group-hover:text-[var(--red-600)]">
                          {card.cta} →
                        </span>
                      )}
                    </Wrapper>
                  </TiltCard3D>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map (Cool Grey) */}
      <section className="bg-[var(--cool-grey)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <AnimatedHeading
                eyebrow="Enquiry Form"
                title="Send Us a Message"
                align="left"
              />
              <p className="mt-3 text-sm text-[var(--text)]">
                Fill in your details and our advisor will get back to you within
                24 hours.
              </p>
              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-white p-4 shadow-sm sm:p-6">
                <QuoteForm source="contact-page" />
              </div>
            </div>

            <div>
              <AnimatedHeading
                eyebrow="Our Location"
                title="Find Us on the Map"
                align="left"
              />
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--text)]">
                <MapPin
                  className="h-4 w-4 shrink-0 text-[var(--red-600)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.address}</span>
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm">
                <iframe
                  src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                  width="100%"
                  height="420"
                  className="h-[280px] w-full border-0 sm:h-[360px] lg:h-[420px]"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="KarrierXcel location — Jagatpur, Cuttack, Odisha"
                />
              </div>

              {/* Social Links */}
              <div className="mt-6">
                <h3 className="text-sm font-bold text-[var(--ink)]">
                  Follow Us
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {SITE_CONFIG.socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-press inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:border-[var(--navy)] hover:bg-[var(--navy-100)] hover:text-[var(--navy)]"
                    >
                      {social.name}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
