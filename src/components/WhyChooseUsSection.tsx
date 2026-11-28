import Image from "next/image";
import { MotionReveal } from "./MotionReveal";
import { SectionEyebrow } from "./SectionEyebrow";
import { WHY_CHOOSE_US } from "@/data/content";

interface WhyChooseUsSectionProps {
  background?: "white" | "soft";
}

/**
 * Reusable Why Choose Us band rendered on Home and About Us pages.
 */
export function WhyChooseUsSection({
  background = "white",
}: WhyChooseUsSectionProps) {
  const bgClass = background === "soft" ? "bg-[var(--bg-soft)]" : "bg-white";
  const tileBg = background === "soft" ? "bg-white border border-[var(--border)]" : "bg-[var(--bg-soft)]";

  return (
    <section className={`${bgClass} py-16 lg:py-20`}>
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <SectionEyebrow label={WHY_CHOOSE_US.eyebrow} />
          <h2 className="heading-section mt-3 font-bold text-[var(--ink)]">
            {WHY_CHOOSE_US.title}
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-base text-[var(--text)]">
            {WHY_CHOOSE_US.subtitle}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <MotionReveal>
            <Image
              src={WHY_CHOOSE_US.illustration.src}
              alt={WHY_CHOOSE_US.illustration.alt}
              width={WHY_CHOOSE_US.illustration.width}
              height={WHY_CHOOSE_US.illustration.height}
              loading="lazy"
              className="mx-auto w-full max-w-md"
            />
          </MotionReveal>

          <div className="space-y-5">
            {WHY_CHOOSE_US.benefits.map((b, idx) => (
              <MotionReveal key={b.title} delayMs={idx * 70}>
                <div className="rounded-xl border border-[var(--border)] bg-white p-5 shadow-xs transition hover:border-[var(--red-100)] hover:shadow-sm">
                  <h3 className="text-base font-bold text-[var(--ink)]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text)]">
                    {b.description}
                  </p>
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {WHY_CHOOSE_US.statTiles.map((tile) => (
            <div
              key={tile.label}
              className={`rounded-xl p-4 text-center ${tileBg}`}
            >
              <p className="text-xl font-bold text-[var(--red-700)]">
                {tile.value}
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--ink)]">
                {tile.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
