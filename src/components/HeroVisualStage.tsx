"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { GraduationCap, Layers, Sparkles } from "lucide-react";
import { ClaySphere3D, IsometricCube3D, OrbitalHalo3D } from "@/components/Objects3D";
import heroImagesManifest from "@/data/hero-images.json" with { type: "json" };

const manifest = heroImagesManifest as Record<string, string>;

const HERO_SCENE_SRC = manifest.scene || "/images/hero-learning-scene.webp";
const HERO_POSTER_SRC = manifest.poster || "/images/hero-learning-scene.webp";

/**
 * Interactive 3D Hero Visual Stage rendering the transparent "Modern Online Learning Study Scene"
 * artwork inside a multi-plane CSS 3D perspective stage with:
 * - Cursor-reactive 3D tilt (rotateX/Y) + parallax depth planes + moving specular glare sweep
 * - Continuous ambient 3D levitation sway & breathing floor shadow (mobile & idle desktop)
 * - Recessed 3D frosted-glass backplate + rotating orbital halo behind the mentor/learner cutout
 * - Floating 3D isometric cube, glossy Fresnel spheres & popped 3D feature badges in clear margins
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

    stage.style.transform = `perspective(1150px) rotateX(${(-ny * 13).toFixed(2)}deg) rotateY(${(nx * 15).toFixed(2)}deg) translate3d(0, -8px, 14px)`;

    const layers = stage.querySelectorAll<HTMLElement>("[data-depth]");
    for (const el of layers) {
      const depth = Number(el.dataset.depth || "10");
      el.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, ${(depth * 1.6).toFixed(0)}px)`;
    }

    if (shadowRef.current) {
      shadowRef.current.style.transform = `translate3d(${(-nx * 20).toFixed(1)}px, ${(-ny * 6).toFixed(1)}px, 0) scale(0.95)`;
    }

    if (glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(380px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255, 255, 255, 0.34), rgba(18, 128, 92, 0.08) 46%, transparent 72%)`;
    }
  };

  const handlePointerLeave = () => {
    setPointerActive(false);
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
        className="relative mx-auto aspect-[1200/675] w-full max-w-[460px] select-none sm:max-w-[540px] lg:max-w-[640px]"
      >
        {imgFailed ? (
          <div className="surface-3d flex h-full w-full flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--red-100)] p-8">
            <span className="clay-icon-red inline-flex h-16 w-16 items-center justify-center rounded-2xl text-white">
              <GraduationCap className="h-8 w-8" />
            </span>
            <Layers className="mt-3 h-5 w-5 text-[var(--green-700)]" />
          </div>
        ) : (
          <Image
            src={HERO_POSTER_SRC}
            alt="KarrierXcel online learning, mentorship, and practical digital skills workspace"
            width={1200}
            height={675}
            loading="eager"
            fetchPriority="high"
            unoptimized
            sizes="(max-width: 1024px) 100vw, 640px"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(15,23,42,0.16)]"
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
      className="perspective-stage relative mx-auto mb-5 mt-2 aspect-[1200/675] w-full max-w-[460px] select-none sm:max-w-[540px] lg:mb-4 lg:max-w-[650px]"
    >
      {/* 1. Ambient crimson, emerald & gold 3D glow behind stage */}
      <div className="pointer-events-none absolute inset-[6%] rounded-full bg-[radial-gradient(circle_at_62%_42%,rgba(201,162,39,0.2),rgba(18,128,92,0.12)_42%,rgba(251,237,239,0.5)_65%,transparent_80%)] blur-2xl" />

      {/* 2. Grounded levitating 3D perspective shadow breathing beneath the desk */}
      <div
        ref={shadowRef}
        className="animate-shadow-pulse pointer-events-none -bottom-2 left-[10%] right-[10%] absolute h-7 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(15,23,42,0.26),transparent_72%)] blur-md transition-transform duration-300 ease-out"
      />

      {/* 3. Continuous idle 3D levitation wrapper overridden smoothly by pointer tilt */}
      <div
        ref={stageRef}
        className={`preserve-3d relative h-full w-full transition-transform duration-300 ease-out ${
          pointerActive ? "" : "animate-hero-3d-sway"
        }`}
      >
        {/* 3a. Recessed 3D frosted glass backdrop card creating deep foreground/background parallax */}
        <div
          data-depth="-18"
          className="pointer-events-none absolute inset-x-[7%] bottom-[5%] top-[16%] rounded-[26px] border border-white/80 bg-gradient-to-br from-white/70 via-[var(--ivory)]/55 to-[var(--green-100)]/45 shadow-[0_22px_45px_-15px_rgba(15,23,42,0.14),inset_0_2px_0_rgba(255,255,255,0.95)] backdrop-blur-xs transition-transform duration-300 ease-out"
        >
          <div className="bg-dots-green absolute right-5 top-5 h-16 w-16 opacity-60" />
          <OrbitalHalo3D className="opacity-55" />
        </div>

        {/* 3b. Floating 3D geometric accents positioned strictly in clear corners */}
        <div
          data-depth="26"
          className="pointer-events-none absolute left-[2%] top-[2%] z-20 transition-transform duration-300 ease-out"
        >
          <div className="animate-float-slow">
            <IsometricCube3D size={32} theme="red" />
          </div>
        </div>

        <div
          data-depth="24"
          className="pointer-events-none absolute right-[2%] top-[3%] z-20 transition-transform duration-300 ease-out"
        >
          <ClaySphere3D size={22} theme="green" floatAlt />
        </div>

        {/* 3c. Core 3D Transparent Online Learning & Mentorship Scene */}
        <div
          data-depth="12"
          className="pointer-events-none relative z-10 h-full w-full transition-transform duration-300 ease-out"
        >
          <Image
            src={HERO_SCENE_SRC}
            alt="KarrierXcel online learning, mentorship, and practical digital skills workspace"
            width={1200}
            height={675}
            loading="eager"
            fetchPriority="high"
            unoptimized
            sizes="(max-width: 1024px) 100vw, 650px"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-contain drop-shadow-[0_20px_30px_rgba(15,23,42,0.18)]"
          />
        </div>

        {/* 3d. Cursor-reactive 3D specular sheen */}
        <div
          ref={glareRef}
          className="pointer-events-none absolute inset-x-[7%] bottom-[5%] top-[16%] z-10 rounded-[26px] opacity-0 transition-opacity duration-300"
        />

        {/* 3e. Popped 3D Floating UI Feature Chips framing bottom left/right */}
        <div
          data-depth="32"
          className="pointer-events-none absolute -bottom-4 left-2 z-20 transition-transform duration-300 ease-out sm:left-6"
        >
          <div className="animate-float-slow surface-3d flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/95 px-2.5 py-1.5 backdrop-blur-xs sm:px-3.5 sm:py-2">
            <span className="clay-icon-green inline-flex h-7 w-7 items-center justify-center rounded-xl text-white sm:h-8 sm:w-8">
              <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <div>
              <p className="text-[11px] font-bold leading-tight text-[var(--ink)] sm:text-xs">
                Live Mentorship
              </p>
              <p className="text-[9px] font-medium text-[var(--text)] sm:text-[10px]">
                Guided Practical Sessions
              </p>
            </div>
          </div>
        </div>

        <div
          data-depth="34"
          className="pointer-events-none absolute -bottom-4 right-2 z-20 transition-transform duration-300 ease-out sm:right-6"
        >
          <div className="animate-float-alt surface-3d flex items-center gap-2 rounded-2xl border border-[var(--border)] bg-white/95 px-2.5 py-1.5 backdrop-blur-xs sm:px-3.5 sm:py-2">
            <span className="clay-icon-red inline-flex h-7 w-7 items-center justify-center rounded-xl text-white sm:h-8 sm:w-8">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </span>
            <div>
              <p className="text-[11px] font-bold leading-tight text-[var(--ink)] sm:text-xs">
                Practical Growth
              </p>
              <p className="text-[9px] font-medium text-[var(--text)] sm:text-[10px]">
                Skills + Digital Services
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
