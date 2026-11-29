import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/content";
import { MAIN_SERVICE_CATEGORIES } from "@/data/services";

function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

const SOCIAL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Telegram: Send,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  "WhatsApp Channel": MessageCircle,
};

export function Footer() {
  return (
    <footer className="bg-green-cta relative overflow-hidden text-slate-100">
      {/* Subtle Top Gradient Accent Strip */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[var(--red-600)] via-[var(--gold)] to-[var(--green-500)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--green-600)]/45 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Column 1: Brand + Social */}
          <div className="space-y-4 min-[360px]:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex cursor-pointer items-center rounded-2xl bg-white p-2.5 shadow-sm"
            >
              <Image
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                width={SITE_CONFIG.logo.width}
                height={SITE_CONFIG.logo.height}
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-slate-300">
              KarrierXcel empowers growing brands with structured digital
              marketing, paid advertising, website development, SEO, creative
              design, and lead automation services.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {SITE_CONFIG.socialLinks.map((social) => {
                const Icon =
                  SOCIAL_ICON_MAP[
                    social.name as keyof typeof SOCIAL_ICON_MAP
                  ] ?? Send;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow KarrierXcel on ${social.name}`}
                    className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors duration-200 hover:border-[var(--gold)] hover:bg-[var(--red-600)] hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Services (6 Main Categories — no packages) */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {MAIN_SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.key}>
                  <Link
                    href={`/services?category=${cat.key}#${cat.key}`}
                    className="link-underline-slide inline-block cursor-pointer text-slate-200 transition-colors duration-200 hover:text-[var(--gold)]"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="link-underline-slide inline-flex cursor-pointer items-center gap-1 font-semibold text-[var(--gold)] transition-colors duration-200 hover:text-white"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Explore */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="link-underline-slide inline-block cursor-pointer text-slate-200 transition-colors duration-200 hover:text-[var(--gold)]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="link-underline-slide inline-block cursor-pointer text-slate-200 transition-colors duration-200 hover:text-[var(--gold)]"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="link-underline-slide inline-block cursor-pointer text-slate-200 transition-colors duration-200 hover:text-[var(--gold)]"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="min-[360px]:col-span-2 lg:col-span-1">
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Get in Touch
            </h2>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="link-underline-slide inline-flex cursor-pointer items-center gap-2.5 text-slate-200 transition-colors duration-200 hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="link-underline-slide inline-flex cursor-pointer items-center gap-2.5 break-all text-slate-200 transition-colors duration-200 hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-[var(--gold)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--gold)]"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-6 text-center text-xs text-slate-300 md:flex-row md:text-left">
          <p>
            {SITE_CONFIG.copyrightNotice} {SITE_CONFIG.developerCredit.prefix}{" "}
            <a
              href={SITE_CONFIG.developerCredit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-[var(--gold)] underline-offset-2 transition hover:text-[var(--gold)]"
            >
              {SITE_CONFIG.developerCredit.name}
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="link-underline-slide cursor-pointer text-slate-300 transition hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="link-underline-slide cursor-pointer text-slate-300 transition hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
