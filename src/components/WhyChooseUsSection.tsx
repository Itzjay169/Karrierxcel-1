import Image from "next/image";
import { CheckCircle2, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { AnimatedHeading } from "./AnimatedHeading";
import { ClaySphere3D, IsometricCube3D } from "./Objects3D";
import { TiltCard3D } from "./TiltCard3D";
import { WHY_CHOOSE_US } from "@/data/content";

interface WhyChooseUsSectionProps {
  background?: "white" | "ivory" | "cool-grey";
}

const BENEFIT_ICONS = [Layers, Zap, ShieldCheck, Sparkles] as const;

/**
 * Reusable Why Choose Us band rendered on Home and About Us pages.
 * Features the new friendly woman editorial workspace image inside a 3D organic blob mask with floating stat chips.
 */
export function WhyChooseUsSection({
  background = "white",
}: WhyChooseUsSectionProps) {
  const bgClass =
    background === "ivory"
      ? "bg-[var(--ivory)]"
      : background === "cool-grey"
        ? "bg-[var(--cool-grey)]"
        : "bg-white";
  const tileBg =
    background === "white"
      ? "bg-[var(--ivory)] border border-[var(--border)]"
      : "bg-white border border-[var(--border)]";

  return (
    <section className={`${bgClass} py-16 lg:py-20`}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <AnimatedHeading
          eyebrow={WHY_CHOOSE_US.eyebrow}
          title={WHY_CHOOSE_US.title}
          subtitle={WHY_CHOOSE_US.subtitle}
        />

        <div className="mt-12 grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <MotionReveal>
            <TiltCard3D
              tiltMaxDeg={4}
              spotlight={false}
              className="perspective-stage mx-auto mb-5 w-full max-w-[540px] lg:mb-0"
            >
              <div className="preserve-3d relative pb-4 pt-2 sm:p-3">
                {/* 3D Frosted Glass Backdrop Stage behind cutout (leaves 100% of floating 3D tiles uncropped) */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-3 bottom-5 top-8 rounded-[26px] border border-white/85 bg-gradient-to-tr from-[var(--green-100)]/65 via-[var(--ivory)]/75 to-[var(--red-100)]/55 shadow-[0_20px_42px_-14px_rgba(15,23,42,0.14),inset_0_2px_0_rgba(255,255,255,0.95)] backdrop-blur-xs sm:inset-x-4 sm:bottom-6 sm:top-10"
                />
                <div className="translate-z-12 relative aspect-[16/9] w-full">
                  <Image
                    src={WHY_CHOOSE_US.illustration.src}
                    alt={WHY_CHOOSE_US.illustration.alt}
                    width={WHY_CHOOSE_US.illustration.width}
                    height={WHY_CHOOSE_US.illustration.height}
                    sizes="(max-width: 1024px) 100vw, 540px"
                    loading="lazy"
                    className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.18)]"
                  />
                </div>

                {/* Floating 3D Stat Chip 1 */}
                <div className="animate-float-slow surface-3d translate-z-24 absolute -bottom-3 left-1 rounded-2xl border border-[var(--border)] bg-white/95 px-3 py-2 backdrop-blur-xs sm:left-6 sm:px-4 sm:py-2.5">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <span className="clay-icon-red inline-flex h-7 w-7 items-center justify-center rounded-xl text-white sm:h-8 sm:w-8">
                      <Layers className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold text-[var(--ink)] sm:text-sm">
                        15 Services
                      </p>
                      <p className="text-[10px] font-medium text-[var(--text)] sm:text-[11px]">
                        6 Specialized Categories
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating 3D Stat Chip 2 */}
                <div className="animate-float-alt btn-3d-green translate-z-36 absolute right-1 top-0 rounded-2xl border border-white/25 px-3 py-2 text-white sm:right-6 sm:top-2 sm:px-4 sm:py-2.5">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[var(--gold)] sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold sm:text-xs">Fast Support</span>
                  </div>
                </div>

                {/* Ambient 3D Geometric Ornaments */}
                <div className="translate-z-12 absolute left-0 top-1 hidden sm:block">
                  <IsometricCube3D size={28} theme="gold" />
                </div>
                <ClaySphere3D
                  size={20}
                  theme="green"
                  className="translate-z-24 absolute -bottom-1 right-3 hidden sm:block"
                />
              </div>
            </TiltCard3D>
          </MotionReveal>

          <div className="space-y-4">
            {WHY_CHOOSE_US.benefits.map((b, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <MotionReveal key={b.title} delayMs={idx * 70}>
                  <div className="group surface-3d flex items-start gap-3.5 rounded-2xl border border-[var(--border)] bg-white p-4 hover:border-[var(--red-600)]/30 sm:gap-4 sm:p-5">
                    <span className="clay-icon-green inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white transition-transform duration-200 group-hover:scale-110 group-hover:rotate-6">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[var(--ink)]">
                        {b.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text)]">
                        {b.description}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:grid-cols-4 sm:gap-4">
          {WHY_CHOOSE_US.statTiles.map((tile) => (
            <div
              key={tile.label}
              className={`surface-3d rounded-2xl p-4 text-center sm:p-5 ${tileBg}`}
            >
              <p className="text-xl font-bold text-[var(--navy)] sm:text-2xl">
                {tile.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--text)]">
                {tile.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
