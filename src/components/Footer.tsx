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
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/SocialBrandIcons";
import { ClaySphere3D, IsometricCube3D } from "@/components/Objects3D";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/content";
import { MAIN_SERVICE_CATEGORIES } from "@/data/services";

const SOCIAL_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Telegram: Send,
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  LinkedIn: LinkedInIcon,
  "WhatsApp Channel": MessageCircle,
};

export function Footer() {
  return (
    <footer className="bg-red-footer relative overflow-hidden border-t border-white/25 text-white shadow-[0_-10px_28px_rgba(69,10,10,0.2)]">
      {/* Subtle 3D Metallic Top Gradient Accent Strip separating Start Your Journey & Footer */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full bg-gradient-to-r from-amber-300 via-white/90 to-rose-200"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[30%] top-12 hidden flex-col items-center gap-3 xl:flex"
      >
        <div className="animate-float-slow opacity-45">
          <IsometricCube3D size={32} theme="glass" />
        </div>
        <ClaySphere3D size={18} theme="gold" floatAlt className="mr-5 opacity-70" />
      </div>

      <div className="relative mx-auto max-w-[1240px] px-4 py-12 sm:px-6 sm:py-14 lg:px-8">
        <div className="grid grid-cols-1 gap-8 min-[360px]:grid-cols-2 lg:grid-cols-4 lg:gap-10">
          {/* Column 1: Brand + Social */}
          <div className="space-y-4 min-[360px]:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="surface-3d inline-flex cursor-pointer items-center rounded-2xl border border-white bg-white p-2.5"
            >
              <Image
                src={SITE_CONFIG.logo.src}
                alt={SITE_CONFIG.logo.alt}
                width={SITE_CONFIG.logo.width}
                height={SITE_CONFIG.logo.height}
                sizes="64px"
                className="h-12 w-auto"
              />
            </Link>
            <p className="text-sm leading-relaxed text-rose-50">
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
                    className="btn-press inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/35 bg-[#8f1d2e]/55 text-white shadow-[0_3px_0_rgba(69,10,10,0.45),inset_0_1px_0_rgba(255,255,255,0.35)] transition-colors duration-200 hover:border-white hover:bg-white hover:text-[var(--red-700)]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Services (6 Categories) */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm">
              {MAIN_SERVICE_CATEGORIES.map((cat) => (
                <li key={cat.key}>
                  <Link
                    href={`/services?category=${cat.key}#${cat.key}`}
                    className="link-underline-slide inline-block cursor-pointer text-rose-50 transition-colors duration-200 hover:text-amber-100"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="link-underline-slide inline-flex cursor-pointer items-center gap-1 font-semibold text-amber-100 transition-colors duration-200 hover:text-white"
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
                    className="link-underline-slide inline-block cursor-pointer text-rose-50 transition-colors duration-200 hover:text-amber-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/privacy-policy"
                  className="link-underline-slide inline-block cursor-pointer text-rose-50 transition-colors duration-200 hover:text-amber-100"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service"
                  className="link-underline-slide inline-block cursor-pointer text-rose-50 transition-colors duration-200 hover:text-amber-100"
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
            <ul className="space-y-3 text-sm text-rose-50">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-100"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.address}</span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="link-underline-slide inline-flex cursor-pointer items-center gap-2.5 text-rose-50 transition-colors duration-200 hover:text-white"
                >
                  <Phone
                    className="h-4 w-4 shrink-0 text-amber-100"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.emailHref}
                  className="link-underline-slide inline-flex cursor-pointer items-center gap-2.5 break-all text-rose-50 transition-colors duration-200 hover:text-white"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-amber-100"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-100"
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.contact.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/25 pt-6 text-center text-xs text-rose-50 md:flex-row md:text-left">
          <p>
            {SITE_CONFIG.copyrightNotice} {SITE_CONFIG.developerCredit.prefix}{" "}
            <a
              href={SITE_CONFIG.developerCredit.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white underline decoration-amber-100 underline-offset-2 transition hover:text-amber-100"
            >
              {SITE_CONFIG.developerCredit.name}
            </a>
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="link-underline-slide cursor-pointer text-rose-50 transition hover:text-white"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-of-service"
              className="link-underline-slide cursor-pointer text-rose-50 transition hover:text-white"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
