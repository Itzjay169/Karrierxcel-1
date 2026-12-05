"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Layers, Rocket } from "lucide-react";
import { ClaySphere3D, OrbitalHalo3D } from "@/components/Objects3D";
import heroImagesManifest from "@/data/hero-images.json" with { type: "json" };

const manifest = heroImagesManifest as Record<string, string>;

const HERO_SCENE_SRC = manifest.scene || "/images/hero-rocket-stage.webp";
const HERO_POSTER_SRC = manifest.poster || "/images/hero-rocket-stage.webp";

const HOTSPOTS = [
  {
    key: "target",
    label: "Targeted Ads",
    posClass: "left-[31%] top-[4.5%] h-[19%] w-[15.5%]",
  },
  {
    key: "megaphone",
    label: "Brand Reach",
    posClass: "left-[21.5%] top-[52%] h-[19.5%] w-[15%]",
  },
  {
    key: "rocket",
    label: "Launch Growth",
    posClass: "left-[54%] top-[14%] h-[32%] w-[20%]",
  },
  {
    key: "globe",
    label: "Global SEO",
    posClass: "left-[86.5%] top-[43.5%] h-[17.5%] w-[13%]",
  },
  {
    key: "chart",
    label: "Live ROI",
    posClass: "left-[81.5%] top-[63.5%] h-[19%] w-[14.5%]",
  },
] as const;

const SPARKLE_GLINTS = [
  { key: "s1", posClass: "left-[5.5%] top-[23.5%] h-6 w-6", delay: "0s" },
  { key: "s2", posClass: "left-[74%] top-[51.5%] h-8 w-8", delay: "0.9s" },
  { key: "s3", posClass: "left-[68%] top-[19%] h-5 w-5", delay: "1.6s" },
  { key: "s4", posClass: "left-[91.5%] top-[84.5%] h-5 w-5", delay: "2.2s" },
] as const;

/**
 * Interactive 3D Hero Visual Stage rendering the bespoke Crimson-themed rocket-launching laptop artwork
 * suspended in CSS 3D perspective space with:
 * - Cursor-reactive 3D tilt (rotateX/Y) + parallax depth planes + moving specular glare sweep
 * - Continuous ambient 3D levitation sway & breathing floor shadow (mobile & idle desktop)
 * - Rotating 3D orbital halo ring behind the rocket dome
 * - Pulsing flame thrust glow & twinkling 4-point starlight glints
 * - Interactive 3D hotspot tooltips on desktop hover (zero keyboard tab stops)
 * - IntersectionObserver + tab-visibility pause and prefers-reduced-motion static fallback
 */
export function HeroVisualStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const glareRef = useRef<HTMLDivElement | null>(null);
  const shadowRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pointerActive, setPointerActive] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const [hoveredSpot, setHoveredSpot] = useState<string | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncRm = () => setReducedMotion(mq.matches);
    syncRm();
    mq.addEventListener("change", syncRm);

    const node = containerRef.current;
    let inView = true;
    const syncPaused = () => {
      setPaused(!inView || document.visibilityState !== "visible");
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        syncPaused();
      },
      { threshold: 0.05 },
    );
    if (node) observer.observe(node);

    document.addEventListener("visibilitychange", syncPaused);

    return () => {
      mq.removeEventListener("change", syncRm);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPaused);
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reducedMotion) return;
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;

    if (!pointerActive) setPointerActive(true);

    const rect = container.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = px - 0.5;
    const ny = py - 0.5;

    stage.style.transform = `perspective(1150px) rotateX(${(-ny * 12).toFixed(2)}deg) rotateY(${(nx * 14).toFixed(2)}deg) translate3d(0, -6px, 12px)`;

    const layers = stage.querySelectorAll<HTMLElement>("[data-depth]");
    for (const el of layers) {
      const depth = Number(el.dataset.depth || "10");
      el.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, ${(depth * 1.4).toFixed(0)}px)`;
    }

    if (shadowRef.current) {
      shadowRef.current.style.transform = `translate3d(${(-nx * 18).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0) scale(0.96)`;
    }

    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.28), rgba(214, 69, 90, 0.09) 46%, transparent 72%)`;
    }
  };

  const handlePointerLeave = () => {
    setPointerActive(false);
    setHoveredSpot(null);
    const stage = stageRef.current;
    if (stage) {
      stage.style.transform = "";
      const layers = stage.querySelectorAll<HTMLElement>("[data-depth]");
      for (const el of layers) {
        el.style.transform = "";
      }
    }
    if (shadowRef.current) {
      shadowRef.current.style.transform = "";
    }
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  };

  if (reducedMotion || imgFailed) {
    return (
      <div
        aria-hidden="true"
        className="relative mx-auto aspect-[1200/896] w-full max-w-[440px] select-none sm:max-w-[520px] lg:max-w-[610px]"
      >
        {imgFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--red-100)] p-8 shadow-lg">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--red-100)] text-[var(--red-600)] shadow-sm">
              <Rocket className="h-8 w-8" />
            </span>
            <Layers className="mt-3 h-5 w-5 text-[var(--green-700)]" />
          </div>
        ) : (
          <Image
            src={HERO_POSTER_SRC}
            alt="KarrierXcel crimson 3D rocket launch digital growth illustration"
            width={1200}
            height={896}
            loading="eager"
            fetchPriority="high"
            unoptimized
            sizes="(max-width: 1024px) 100vw, 610px"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(143,29,46,0.14)]"
          />
        )}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      data-paused={paused ? "true" : "false"}
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="perspective-stage relative mx-auto aspect-[1200/896] w-full max-w-[440px] select-none sm:max-w-[520px] lg:max-w-[620px]"
    >
      {/* 1. Ambient crimson 3D glow behind rocket dome */}
      <div className="pointer-events-none absolute inset-[8%] rounded-full bg-[radial-gradient(circle_at_58%_42%,rgba(214,69,90,0.22),rgba(251,237,239,0.55)_48%,transparent_75%)] blur-2xl" />

      {/* 2. Grounded 3D perspective shadow under laptop deck */}
      <div
        ref={shadowRef}
        className="animate-shadow-pulse pointer-events-none absolute bottom-[6%] left-[15%] right-[14%] h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(143,29,46,0.22),transparent_72%)] blur-md transition-transform duration-300 ease-out"
      />

      {/* 3. Continuous idle 3D levitation wrapper overridden smoothly by pointer tilt */}
      <div
        ref={stageRef}
        className={`preserve-3d relative h-full w-full transition-transform duration-300 ease-out ${
          pointerActive ? "" : "animate-hero-3d-sway"
        }`}
      >
        {/* 3a. Back 3D rotating orbital depth ring + tilted 3D halo */}
        <div
          data-depth="-14"
          className="pointer-events-none absolute left-[34%] top-[15%] h-[58%] w-[46%] transition-transform duration-300 ease-out"
        >
          <div className="animate-hub-spin h-full w-full rounded-full border border-dashed border-[var(--red-600)]/20" />
          <OrbitalHalo3D className="opacity-75" />
        </div>

        {/* 3a-bis. Floating 3D glossy sculpted spheres in clear negative space */}
        <div
          data-depth="20"
          className="pointer-events-none absolute left-[6%] top-[68%] transition-transform duration-300 ease-out"
        >
          <ClaySphere3D size={20} theme="gold" />
        </div>
        <div
          data-depth="26"
          className="pointer-events-none absolute right-[5%] top-[8%] transition-transform duration-300 ease-out"
        >
          <ClaySphere3D size={24} theme="red" floatAlt />
        </div>

        {/* 3b. Core 3D Transparent Crimson Illustration Layer with real contour shadow */}
        <div
          data-depth="10"
          className="pointer-events-none relative h-full w-full transition-transform duration-300 ease-out"
        >
          <Image
            src={HERO_SCENE_SRC}
            alt="KarrierXcel digital marketing 3D crimson rocket illustration"
            width={1200}
            height={896}
            loading="eager"
            fetchPriority="high"
            unoptimized
            sizes="(max-width: 1024px) 100vw, 620px"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain drop-shadow-[0_18px_30px_rgba(143,29,46,0.16)]"
          />
        </div>

        {/* 3c. Animated rocket thruster plasma pulse overlay */}
        <div
          data-depth="18"
          className="pointer-events-none absolute left-[53%] top-[43%] h-[22%] w-[14%] transition-transform duration-300 ease-out"
        >
          <div className="animate-flame-flicker h-full w-full rounded-full bg-[radial-gradient(ellipse_at_center,rgba(254,215,102,0.52)_0%,rgba(239,68,68,0.22)_45%,transparent_72%)] mix-blend-screen" />
        </div>

        {/* 3d. Cursor-reactive 3D specular light sheen across scene */}
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-300"
        />

        {/* 3e. Soft radiant light glints pulsing over the painted 4-point stars */}
        <div
          data-depth="24"
          className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
        >
          {SPARKLE_GLINTS.map((sp) => (
            <span
              key={sp.key}
              style={{ animationDelay: sp.delay }}
              className={`animate-sparkle-twinkle absolute ${sp.posClass} rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.95)_0%,rgba(214,69,90,0.45)_45%,transparent_72%)] mix-blend-screen`}
            />
          ))}
        </div>

        {/* 3f. Elevated interactive 3D hotspot zones with floating badge labels */}
        <div
          data-depth="30"
          className="absolute inset-0 transition-transform duration-300 ease-out"
        >
          {HOTSPOTS.map((spot) => {
            const isHovered = hoveredSpot === spot.key;
            return (
              <div
                key={spot.key}
                onMouseEnter={() => setHoveredSpot(spot.key)}
                onMouseLeave={() => setHoveredSpot(null)}
                className={`absolute ${spot.posClass} cursor-default rounded-2xl transition-all duration-200`}
              >
                {isHovered && (
                  <span className="pointer-events-none absolute -top-7 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/25 bg-[var(--red-600)] px-3 py-0.5 text-[11px] font-semibold text-white shadow-lg">
                    {spot.label}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
