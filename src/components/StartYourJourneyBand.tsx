import { Phone } from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { ClaySphere3D, IsometricCube3D } from "@/components/Objects3D";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { CTA_BAND, SITE_CONFIG } from "@/data/content";

interface StartYourJourneyBandProps {
  /** Override default CTA_BAND description (e.g. tailored to a specific service detail page). */
  subtitle?: string;
  /** Render slot for primary interactive CTA trigger ("Get Free Quote" modal button). */
  primaryAction: React.ReactNode;
  /** Vertical padding scale across home vs inner pages. */
  compact?: boolean;
}

/**
 * Shared Red 3D "Start Your Journey" CTA banner used consistently across
 * Home, About, Services, and Service Detail pages.
 */
export function StartYourJourneyBand({
  subtitle = CTA_BAND.description,
  primaryAction,
  compact = false,
}: StartYourJourneyBandProps) {
  return (
    <section
      className={`bg-red-cta relative overflow-hidden text-white ${
        compact ? "py-14 sm:py-16" : "py-16 sm:py-20"
      }`}
    >
      <ParticleCanvas density="light" palette="on-red" />

      {/* Ambient radial light behind center */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl sm:h-[420px] sm:w-[420px]"
      />

      {/* Left floating 3D isometric glass cube + glossy gold sphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[4%] top-8 hidden flex-col items-center gap-4 md:flex lg:left-[8%]"
      >
        <div className="animate-float-slow">
          <IsometricCube3D size={54} theme="glass" />
        </div>
        <ClaySphere3D size={28} theme="gold" floatAlt className="ml-10" />
      </div>

      {/* Right floating 3D glossy pearl sphere + isometric ruby cube */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-[4%] hidden flex-col items-center gap-4 md:flex lg:right-[8%]"
      >
        <ClaySphere3D size={34} theme="pearl" className="mr-12" />
        <div className="animate-float-alt">
          <IsometricCube3D size={50} theme="red" />
        </div>
      </div>

      {/* Mobile subtle 3D corner spheres (zero overflow) */}
      <ClaySphere3D
        size={22}
        theme="gold"
        className="pointer-events-none absolute left-5 top-4 z-20 opacity-95 md:hidden"
      />
      <ClaySphere3D
        size={24}
        theme="pearl"
        floatAlt
        className="pointer-events-none absolute bottom-4 right-5 z-20 opacity-95 md:hidden"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="surface-3d-dark mx-auto max-w-4xl rounded-3xl border border-white/25 bg-white/[0.08] px-5 py-8 text-center backdrop-blur-xs sm:px-10 sm:py-11">
          <AnimatedHeading
            eyebrow={CTA_BAND.eyebrow}
            title={CTA_BAND.title}
            subtitle={subtitle}
            tone="dark"
          />
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            {primaryAction}
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="btn-press inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/45 bg-[#8f1d2e]/65 px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_0_rgba(69,10,10,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] backdrop-blur-xs hover:bg-[#7f1d1d]/85"
            >
              <Phone className="h-4 w-4 text-amber-200" aria-hidden="true" />
              <span>{CTA_BAND.secondaryButton}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
