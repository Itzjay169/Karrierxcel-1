import Image from "next/image";
import { CheckCircle2, Layers, ShieldCheck, Sparkles, Zap } from "lucide-react";
import { MotionReveal } from "./MotionReveal";
import { AnimatedHeading } from "./AnimatedHeading";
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
              tiltMaxDeg={3.5}
              spotlight={false}
              className="perspective-stage mx-auto w-full max-w-lg"
            >
              <div className="preserve-3d relative p-3">
                {/* Soft Gradient Ring behind Organic Blob Frame */}
                <div
                  aria-hidden="true"
                  className="blob-frame absolute inset-0 bg-gradient-to-tr from-[var(--navy-100)] via-[var(--gold-100)] to-[var(--red-100)] p-1 shadow-inner"
                />
                <div className="blob-frame relative aspect-[4/3] overflow-hidden border-2 border-white bg-[var(--ivory)] shadow-xl">
                  <Image
                    src={WHY_CHOOSE_US.illustration.src}
                    alt={WHY_CHOOSE_US.illustration.alt}
                    width={WHY_CHOOSE_US.illustration.width}
                    height={WHY_CHOOSE_US.illustration.height}
                    sizes="(max-width: 1024px) 100vw, 520px"
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Floating 3D Stat Chip 1 */}
                <div className="animate-float-slow translate-z-24 absolute -bottom-3 left-2 rounded-2xl border border-[var(--border)] bg-white/95 px-4 py-2.5 shadow-lg backdrop-blur-xs sm:left-6">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-700)]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-sm font-bold text-[var(--ink)]">
                        40+ Services
                      </p>
                      <p className="text-[11px] font-medium text-[var(--text)]">
                        7 Specialized Categories
                      </p>
                    </div>
                  </div>
                </div>

                {/* Floating 3D Stat Chip 2 */}
                <div className="animate-float-alt translate-z-36 absolute right-2 top-3 rounded-2xl border border-white/20 bg-[var(--navy)] px-4 py-2.5 text-white shadow-lg sm:right-6">
                  <div className="flex items-center gap-2">
                    <CheckCircle2
                      className="h-4 w-4 text-[var(--gold)]"
                      aria-hidden="true"
                    />
                    <span className="text-xs font-semibold">Fast Support</span>
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </MotionReveal>

          <div className="space-y-4">
            {WHY_CHOOSE_US.benefits.map((b, idx) => {
              const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <MotionReveal key={b.title} delayMs={idx * 70}>
                  <div className="group flex items-start gap-4 rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--red-600)]/30 hover:shadow-md">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[var(--navy-100)] text-[var(--navy)] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[var(--red-100)] group-hover:text-[var(--red-700)]">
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

        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {WHY_CHOOSE_US.statTiles.map((tile) => (
            <div
              key={tile.label}
              className={`rounded-2xl p-5 text-center shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md ${tileBg}`}
            >
              <p className="text-2xl font-bold text-[var(--navy)]">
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
