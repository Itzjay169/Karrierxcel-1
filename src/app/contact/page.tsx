import type { Metadata } from "next";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { SectionEyebrow } from "@/components/SectionEyebrow";
import { MotionReveal } from "@/components/MotionReveal";
import { QuoteForm } from "@/components/QuoteForm";
import { SITE_CONFIG } from "@/data/content";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact KarrierXcel for social media marketing, paid advertising, website development, SEO, design, automation service quotes, or Gyaan package enquiries in Cuttack, Odisha.",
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
    href: `https://wa.me/${SITE_CONFIG.contact.whatsappDigits}?text=${encodeURIComponent("Hi KarrierXcel, I would like to know more about your programs.")}`,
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
      {/* Page Hero */}
      <section className="bg-gradient-to-br from-[var(--bg-soft)] to-white py-14 sm:py-16">
        <div className="mx-auto max-w-[1240px] px-4 text-center sm:px-6 lg:px-8">
          <SectionEyebrow label="Contact" />
          <h1 className="heading-hero mt-4 font-extrabold text-[var(--ink)]">
            Get in <span className="text-[var(--brand-red)]">Touch</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base text-[var(--text)]">
            Have questions about our digital marketing, web development, SEO,
            automation services, or skill packages? We&apos;d love to hear from
            you.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="contact-channels-heading">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <h2 id="contact-channels-heading" className="sr-only">
            Direct Contact Channels
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {CONTACT_CARDS.map((card) => {
              const Icon = card.icon;
              const Wrapper = card.href ? "a" : "div";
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
                <MotionReveal key={card.title} className="h-full">
                  <Wrapper
                    {...wrapperProps}
                    className="flex h-full flex-col items-center justify-between rounded-2xl border border-[var(--border)] bg-white p-5 text-center shadow-xs transition hover:-translate-y-0.5 hover:border-[var(--red-100)] hover:shadow-md"
                  >
                    <div className="flex flex-col items-center">
                      <span className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-600)]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-sm font-bold text-[var(--ink)]">
                        {card.title}
                      </h3>
                      <p className="mt-1 break-all text-xs text-[var(--text)]">
                        {card.info}
                      </p>
                    </div>
                    {card.cta && (
                      <span className="mt-3 text-xs font-semibold text-[var(--red-600)]">
                        {card.cta} →
                      </span>
                    )}
                  </Wrapper>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="bg-[var(--bg-soft)] py-16 lg:py-20">
        <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">
            <div>
              <SectionEyebrow label="Enquiry Form" align="left" />
              <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
                Send Us a Message
              </h2>
              <p className="mt-3 text-sm text-[var(--text)]">
                Fill in your details and our advisor will get back to you within
                24 hours.
              </p>
              <div className="mt-6 rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm">
                <QuoteForm source="contact-page" />
              </div>
            </div>

            <div>
              <SectionEyebrow label="Our Location" align="left" />
              <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
                Find Us on the Map
              </h2>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--text)]">
                <MapPin className="h-4 w-4 shrink-0 text-[var(--red-600)]" aria-hidden="true" />
                <span>{SITE_CONFIG.contact.address}</span>
              </p>
              <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] shadow-sm">
                <iframe
                  src={SITE_CONFIG.contact.googleMapsEmbedUrl}
                  width="100%"
                  height="420"
                  className="w-full border-0"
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
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-2 text-xs font-semibold text-[var(--ink)] transition hover:-translate-y-0.5 hover:border-[var(--red-600)] hover:bg-[var(--bg-soft)] hover:text-[var(--red-700)]"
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
