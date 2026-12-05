"use client";

import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { BarChart3, Layers, Target, Zap } from "lucide-react";
import { AnimatedHeading } from "@/components/AnimatedHeading";
import { MotionReveal } from "@/components/MotionReveal";
import { ClaySphere3D, OrbitalHalo3D } from "@/components/Objects3D";
import { ParticleCanvas } from "@/components/ParticleCanvas";
import { CHANNELS_SECTION, SITE_CONFIG, type MarketingChannelItem } from "@/data/content";

const HubOrbWebGL = dynamic(() => import("@/components/HubOrbWebGL"), {
  ssr: false,
});

const CHIP_ICON_MAP = {
  layers: Layers,
  target: Target,
  zap: Zap,
  chart: BarChart3,
} as const;

const CONNECTOR_PATHS = [
  // Left 3 -> center (600, 260)
  { id: "c-l1", d: "M 320 82 C 440 82, 470 230, 540 250", color: "#12805C", delay: "0s" },
  { id: "c-l2", d: "M 320 260 C 420 260, 470 260, 530 260", color: "#B3263A", delay: "0.7s" },
  { id: "c-l3", d: "M 320 438 C 440 438, 470 290, 540 270", color: "#D6455A", delay: "1.4s" },
  // Right 3 -> center (600, 260)
  { id: "c-r1", d: "M 880 82 C 760 82, 730 230, 660 250", color: "#B3263A", delay: "0.3s" },
  { id: "c-r2", d: "M 880 260 C 780 260, 730 260, 670 260", color: "#12805C", delay: "1.0s" },
  { id: "c-r3", d: "M 880 438 C 760 438, 730 290, 660 270", color: "#0B5A41", delay: "1.7s" },
] as const;

/**
 * 3D Perspective Marketing Channel Card with extruded tile icon, moving glare spotlight, and parallax layers.
 */
function ChannelCard3D({
  channel,
  delayMs = 0,
}: {
  channel: MarketingChannelItem;
  delayMs?: number;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 16; // max ~8deg
    const rx = (0.5 - py) * 14; // max ~7deg
    card.style.transform = `perspective(950px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    if (spotRef.current) {
      spotRef.current.style.opacity = "1";
      spotRef.current.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(18, 128, 92, 0.11), rgba(179, 38, 58, 0.06) 50%, transparent 78%)`;
    }
  };

  const handlePointerLeave = () => {
    if (cardRef.current) cardRef.current.style.transform = "";
    if (spotRef.current) spotRef.current.style.opacity = "0";
  };

  return (
    <MotionReveal delayMs={delayMs} className="h-full">
      <Link
        href={channel.href}
        className="group block h-full cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--red-600)]"
      >
        <div
          ref={cardRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="preserve-3d surface-3d relative flex h-full flex-col items-start gap-3 overflow-hidden rounded-2xl border border-[var(--border)] bg-white/95 p-3.5 backdrop-blur-xs hover:border-[var(--green-600)]/40 active:scale-[0.985] sm:flex-row sm:gap-4 sm:p-5"
        >
          <div
            ref={spotRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300"
          />

          {/* 3D Extruded Tile Asset inside raised pedestal with graceful icon fallback */}
          <div className="clay-icon-white translate-z-24 relative h-12 w-12 shrink-0 rounded-2xl border border-white p-1.5 transition-transform duration-200 group-hover:scale-105 sm:h-15 sm:w-15">
            {imgError ? (
              <div
                style={{ backgroundColor: channel.accentHex }}
                className="flex h-full w-full items-center justify-center rounded-2xl text-white shadow-md"
              >
                <Zap className="h-6 w-6" aria-hidden="true" />
              </div>
            ) : (
              <Image
                src={channel.image}
                alt={channel.imageAlt}
                width={64}
                height={64}
                unoptimized={channel.image.toLowerCase().endsWith(".svg")}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-contain"
              />
            )}
          </div>

          <div className="translate-z-12 relative w-full min-w-0 flex-1">
            <h3 className="text-sm font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--green-700)] sm:text-base">
              {channel.title}
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[var(--text)] sm:text-sm">
              {channel.description}
            </p>
            <span className="mt-2.5 inline-block max-w-full rounded-full border border-[var(--green-100)] bg-[var(--green-100)] px-2.5 py-0.5 text-[10px] font-semibold leading-snug text-[var(--green-700)] sm:text-[11px]">
              {channel.coverageTag}
            </span>
          </div>
        </div>
      </Link>
    </MotionReveal>
  );
}

/**
 * Hub-and-spoke Marketing Channels section featuring:
 * - Interactive particle network canvas (responsive count, pauses offscreen & on hidden tabs)
 * - 6 3D-tilting channel cards (Google Ads, Meta Ads, Instagram, YouTube, WhatsApp, SEO)
 * - Animated SVG bezier connectors with travelling glow pulses
 * - Rotating 3D CSS center orb + lazy-loaded WebGL halo framing KarrierXcel PNG logo
 * - 4 bottom capability highlight chips
 */
export function MarketingChannelsHub() {
  const [logoError, setLogoError] = useState(false);
  const leftChannels = CHANNELS_SECTION.channels.filter((c) => c.side === "left");
  const rightChannels = CHANNELS_SECTION.channels.filter((c) => c.side === "right");

  return (
    <section className="relative overflow-hidden bg-white py-16 lg:py-24">
      <ParticleCanvas density="full" attractCenter />

      {/* Subtle drifting depth orbs */}
      <div
        aria-hidden="true"
        className="animate-blob-drift pointer-events-none absolute left-10 top-20 hidden h-32 w-32 rounded-full bg-[var(--green-100)]/60 blur-2xl lg:block"
      />
      <div
        aria-hidden="true"
        className="animate-blob-drift pointer-events-none absolute bottom-16 right-12 hidden h-36 w-36 rounded-full bg-[var(--red-100)]/60 blur-2xl lg:block"
      />

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <AnimatedHeading
          eyebrow={CHANNELS_SECTION.eyebrow}
          title={
            <>
              {CHANNELS_SECTION.titleStart}{" "}
              <span className="text-[var(--red-600)]">
                {CHANNELS_SECTION.titleHighlight}
              </span>
            </>
          }
          subtitle={CHANNELS_SECTION.subtitle}
          underlineVariant="brush"
        />

        {/* Desktop Hub-and-Spoke Stage */}
        <div className="relative mt-12">
          {/* Desktop Animated SVG Connector Lines behind Grid */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 520"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {CONNECTOR_PATHS.map((p) => (
              <g key={p.id}>
                <path
                  d={p.d}
                  fill="none"
                  stroke={p.color}
                  strokeOpacity="0.18"
                  strokeWidth="2"
                />
                <path
                  d={p.d}
                  fill="none"
                  stroke={p.color}
                  strokeOpacity="0.65"
                  strokeWidth="2.5"
                  strokeDasharray="10 14"
                  className="animate-pulse-line"
                />
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-1 gap-4 min-[360px]:grid-cols-2 lg:grid-cols-12 lg:items-center lg:gap-5">
            {/* Mobile Center Hub Top Placement with matching 3D dual rings & branching connectors */}
            <div className="col-span-full flex flex-col items-center lg:hidden">
              <div className="relative flex h-44 w-44 items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--green-100)] via-white to-[var(--red-100)] opacity-85 blur-lg"
                />
                <div
                  aria-hidden="true"
                  className="animate-hub-spin pointer-events-none absolute inset-1 rounded-full border-2 border-dashed border-[var(--green-600)]/45"
                />
                <div
                  aria-hidden="true"
                  className="animate-hub-spin-reverse pointer-events-none absolute inset-4 rounded-full border border-[var(--red-600)]/35 border-t-[var(--red-600)]"
                />
                <div className="animate-float-slow relative z-10 flex h-32 w-32 items-center justify-center rounded-full border-2 border-white bg-[radial-gradient(circle_at_30%_25%,#ffffff_0%,#f8fafc_60%,#e2e8f0_100%)] p-4 shadow-[0_6px_0_#cbd5e1,0_18px_36px_rgba(11,90,65,0.2)]">
                  {logoError ? (
                    <span className="text-base font-extrabold text-[var(--green-700)]">
                      {SITE_CONFIG.brandName}
                    </span>
                  ) : (
                    <Image
                      src={CHANNELS_SECTION.hubLogo}
                      alt={SITE_CONFIG.logo.alt}
                      width={160}
                      height={144}
                      onError={() => setLogoError(true)}
                      className="relative z-10 h-16 w-auto object-contain"
                    />
                  )}
                </div>
              </div>

              {/* Animated branching connector into the 2-column channel cards */}
              <svg
                aria-hidden="true"
                viewBox="0 0 360 44"
                className="h-10 w-72 overflow-visible"
              >
                <path
                  d="M 180 0 C 180 22, 82 14, 82 44"
                  fill="none"
                  stroke="#12805C"
                  strokeOpacity="0.22"
                  strokeWidth="2"
                />
                <path
                  d="M 180 0 C 180 22, 82 14, 82 44"
                  fill="none"
                  stroke="#12805C"
                  strokeOpacity="0.7"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  className="animate-pulse-line"
                />
                <path
                  d="M 180 0 C 180 22, 278 14, 278 44"
                  fill="none"
                  stroke="#B3263A"
                  strokeOpacity="0.22"
                  strokeWidth="2"
                />
                <path
                  d="M 180 0 C 180 22, 278 14, 278 44"
                  fill="none"
                  stroke="#B3263A"
                  strokeOpacity="0.7"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  className="animate-pulse-line"
                />
              </svg>
            </div>

            {/* Left Column Cards (Google Ads, Meta Ads, Instagram): flows in unified 2-col grid on mobile, 4-col stack on lg+ */}
            <div className="contents lg:col-span-4 lg:flex lg:flex-col lg:gap-5">
              {leftChannels.map((ch, idx) => (
                <ChannelCard3D key={ch.key} channel={ch} delayMs={idx * 65} />
              ))}
            </div>

            {/* Center 3D Glowing Orb Hub (desktop) */}
            <div className="hidden items-center justify-center lg:col-span-4 lg:flex">
              <div className="relative flex h-64 w-64 items-center justify-center">
                {/* Soft Aura behind Orb */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-[var(--green-100)] via-white to-[var(--red-100)] opacity-85 blur-xl"
                />
                {/* Dynamic WebGL orbital points */}
                <HubOrbWebGL />
                {/* 3D tilted equatorial halo + orbiting crimson bead */}
                <OrbitalHalo3D />
                {/* Outer dashed spinning emerald ring */}
                <div
                  aria-hidden="true"
                  className="animate-hub-spin pointer-events-none absolute inset-3 rounded-full border-2 border-dashed border-[var(--green-600)]/45"
                />
                {/* Inner counter-spinning crimson accent arc */}
                <div
                  aria-hidden="true"
                  className="animate-hub-spin-reverse pointer-events-none absolute inset-7 rounded-full border border-[var(--red-600)]/35 border-t-[var(--red-600)]"
                />
                <ClaySphere3D
                  size={20}
                  theme="gold"
                  floatAlt
                  className="absolute right-2 top-3 z-20"
                />
                {/* Center 3D Ceramic Dome Hub holding client PNG logo */}
                <div className="animate-float-slow relative z-10 flex h-40 w-40 items-center justify-center rounded-full border-2 border-white bg-[radial-gradient(circle_at_30%_24%,#ffffff_0%,#f8fafc_58%,#e2e8f0_100%)] p-5 shadow-[0_8px_0_#cbd5e1,0_24px_45px_rgba(11,90,65,0.22)]">
                  {logoError ? (
                    <span className="text-lg font-extrabold text-[var(--green-700)]">
                      {SITE_CONFIG.brandName}
                    </span>
                  ) : (
                    <Image
                      src={CHANNELS_SECTION.hubLogo}
                      alt={SITE_CONFIG.logo.alt}
                      width={200}
                      height={180}
                      loading="lazy"
                      onError={() => setLogoError(true)}
                      className="h-20 w-auto object-contain"
                    />
                  )}
                </div>
              </div>
            </div>

            {/* Right Column Cards (YouTube, WhatsApp, SEO) */}
            <div className="contents lg:col-span-4 lg:flex lg:flex-col lg:gap-5">
              {rightChannels.map((ch, idx) => (
                <ChannelCard3D key={ch.key} channel={ch} delayMs={(idx + 3) * 65} />
              ))}
            </div>
          </div>
        </div>

        {/* Bottom 4 Highlight Chips */}
        <div className="mt-10 grid grid-cols-1 gap-3 min-[380px]:grid-cols-2 lg:grid-cols-4 lg:gap-3.5">
          {CHANNELS_SECTION.highlightChips.map((chip) => {
            const ChipIcon = CHIP_ICON_MAP[chip.iconName];
            return (
              <div
                key={chip.label}
                className="surface-3d flex min-h-[52px] items-center justify-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--ivory)] px-3 py-2.5 text-left hover:border-[var(--green-600)]/35 hover:bg-white sm:justify-center sm:gap-3 sm:px-4 sm:py-3 sm:text-center"
              >
                <span
                  aria-hidden="true"
                  className="clay-icon-green inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white"
                >
                  <ChipIcon className="h-4 w-4" />
                </span>
                <span className="text-xs font-semibold leading-snug text-[var(--ink)] sm:text-sm">
                  {chip.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
