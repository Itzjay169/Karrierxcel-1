import Image from "next/image";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { ClaySphere3D, IsometricCube3D } from "@/components/Objects3D";
import heroImagesManifest from "@/data/hero-images.json" with { type: "json" };

interface InnerPageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  subtitle: string;
}

const manifest = heroImagesManifest as Record<string, string>;

/**
 * Compact Webifyy-style 3D inner-page banner matching the Home hero's Red + Green theme
 * with green gradient pill badge, crimson hand-drawn brush underline, accent-bar intro, and mini 3D tile cluster.
 */
export function InnerPageHero({
  eyebrow,
  title,
  subtitle,
}: InnerPageHeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--green-100)]/35 py-12 sm:py-16">
      {/* Subtle Top-Right & Bottom-Left Glows under 12% opacity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[var(--red-100)] opacity-60 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[var(--green-100)] opacity-70 blur-3xl"
      />

      <div className="relative mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:px-8">
        <div className="max-w-2xl">
          <AnimatedHeading
            as="h1"
            eyebrow={eyebrow}
            title={title}
            tone="green-pill"
            align="center-lg-left"
            underlineVariant="brush"
          />

          <p className="mt-5 border-l-[3px] border-[var(--green-600)] pl-4 text-left text-base leading-relaxed text-[var(--text)] sm:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Compact floating 3D tile cluster accent (scaled on mobile for visual parity) */}
        <div
          aria-hidden="true"
          className="relative flex h-32 w-60 shrink-0 items-center justify-center sm:h-40 sm:w-72 md:h-44"
        >
          <div className="bg-dots-red absolute right-0 top-0 h-16 w-14 opacity-60 sm:h-20 sm:w-16" />
          <div className="animate-float-slow relative z-10 flex items-center gap-2.5 sm:gap-3">
            <div className="surface-3d h-16 w-16 -rotate-6 rounded-2xl border border-[var(--border)] bg-white p-1.5 sm:h-20 sm:w-20 sm:p-2">
              <Image
                src={manifest["tile-target"] || "/images/hero-tile-target.svg"}
                alt=""
                width={80}
                height={80}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <div className="animate-float-alt surface-3d h-[72px] w-[72px] translate-y-2.5 rotate-6 rounded-2xl border border-[var(--border)] bg-white p-1.5 sm:h-[88px] sm:w-[88px] sm:translate-y-3 sm:p-2">
              <Image
                src={manifest["tile-chart"] || "/images/hero-tile-chart.svg"}
                alt=""
                width={88}
                height={88}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <div className="surface-3d h-14 w-14 -translate-y-3 -rotate-3 rounded-2xl border border-[var(--border)] bg-white p-1.5 sm:h-[72px] sm:w-[72px] sm:-translate-y-4 sm:p-2">
              <Image
                src={manifest["tile-globe"] || "/images/hero-tile-globe.svg"}
                alt=""
                width={72}
                height={72}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 z-20 sm:-left-2">
            <IsometricCube3D size={30} theme="red" />
          </div>
          <ClaySphere3D
            size={20}
            theme="green"
            floatAlt
            className="absolute right-0 top-2 z-20"
          />
        </div>
      </div>
    </section>
  );
}
