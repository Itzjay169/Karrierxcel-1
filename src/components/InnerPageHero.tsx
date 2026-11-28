import Image from "next/image";
import { Sparkles } from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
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
        <div className="max-w-2xl text-center lg:text-left">
          <div className="hidden lg:block">
            <AnimatedHeading
              as="h1"
              eyebrow={eyebrow}
              title={title}
              tone="green-pill"
              align="left"
              underlineVariant="brush"
            />
          </div>
          <div className="lg:hidden">
            <AnimatedHeading
              as="h1"
              eyebrow={eyebrow}
              title={title}
              tone="green-pill"
              align="center"
              underlineVariant="brush"
            />
          </div>

          <p className="mt-5 border-l-3 border-[var(--green-600)] pl-4 text-left text-base leading-relaxed text-[var(--text)] sm:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Compact floating 3D tile cluster accent */}
        <div
          aria-hidden="true"
          className="relative hidden h-40 w-64 shrink-0 items-center justify-center md:flex"
        >
          <div className="bg-dots-red absolute right-0 top-0 h-20 w-16 opacity-60" />
          <div className="animate-float-slow relative z-10 flex items-center gap-3">
            <div className="h-20 w-20 -rotate-6 rounded-2xl border border-[var(--border)] bg-white p-2 shadow-lg">
              <Image
                src={manifest["tile-target"] || "/images/hero-tile-target.svg"}
                alt=""
                width={80}
                height={80}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <div className="animate-float-alt h-22 w-22 translate-y-3 rotate-6 rounded-2xl border border-[var(--border)] bg-white p-2 shadow-xl">
              <Image
                src={manifest["tile-chart"] || "/images/hero-tile-chart.svg"}
                alt=""
                width={88}
                height={88}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
            <div className="h-18 w-18 -translate-y-4 -rotate-3 rounded-2xl border border-[var(--border)] bg-white p-2 shadow-md">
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
          <Sparkles className="animate-sparkle-twinkle absolute bottom-2 left-3 h-5 w-5 text-[var(--red-600)]" />
        </div>
      </div>
    </section>
  );
}
