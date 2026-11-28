"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Layers, Rocket } from "lucide-react";
import heroImagesManifest from "@/data/hero-images.json" with { type: "json" };

const manifest = heroImagesManifest as Record<string, string>;

const LAYER_CONFIG = {
  glow: { src: manifest.glow || "/images/hero-glow.svg", depth: 4 },
  dots: { src: manifest.dots || "/images/hero-dots.svg", depth: 8 },
  planePath: {
    src: manifest["plane-path"] || "/images/hero-plane-path.svg",
    depth: 9,
  },
  plane: { src: manifest["paper-plane"] || "/images/hero-plane.svg", depth: 17 },
  laptop: { src: manifest.laptop || "/images/hero-laptop.svg", depth: 10 },
  flame: { src: manifest.flame || "/images/hero-flame.svg", depth: 14 },
  smoke: { src: manifest.smoke || "/images/hero-smoke.svg", depth: 15 },
  rocket: { src: manifest.rocket || "/images/hero-rocket.svg", depth: 18 },
  sparkles: { src: manifest.sparkles || "/images/hero-sparkles.svg", depth: 16 },
  poster: manifest.poster || "/images/hero-poster.svg",
};

const FLOATING_TILES = [
  {
    key: "target",
    src: manifest["tile-target"] || "/images/hero-tile-target.svg",
    label: "Ads",
    posClass: "left-[29%] top-[3%] h-[19%] w-[19%]",
    animClass: "animate-float-slow",
    depth: 17,
  },
  {
    key: "megaphone",
    src: manifest["tile-megaphone"] || "/images/hero-tile-megaphone.svg",
    label: "Reach",
    posClass: "left-[11%] bottom-[21%] h-[19%] w-[19%]",
    animClass: "animate-float-alt",
    depth: 16,
  },
  {
    key: "globe",
    src: manifest["tile-globe"] || "/images/hero-tile-globe.svg",
    label: "SEO",
    posClass: "right-[2%] top-[44%] h-[17.5%] w-[17.5%] hidden sm:block",
    animClass: "animate-float-slow",
    depth: 15,
  },
  {
    key: "chart",
    src: manifest["tile-chart"] || "/images/hero-tile-chart.svg",
    label: "Growth",
    posClass: "right-[7%] bottom-[13%] h-[19%] w-[19%]",
    animClass: "animate-float-alt",
    depth: 18,
  },
] as const;

/**
 * Option A layered 3D SVG hero scene matching Image H composition in Red + Green palette:
 * angled laptop, launching growth rocket + flickering flame + billowing smoke, 4 hoverable floating
 * marketing tiles, flying paper plane on dashed path, sparkles, and top-right dot matrix.
 * Includes IntersectionObserver + tab-visibility loop pause, reduced-motion static poster, and missing-image fallback.
 */
export function HeroVisualStage() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [failedSrcs, setFailedSrcs] = useState<Set<string>>(() => new Set());
  const [hoveredTile, setHoveredTile] = useState<string | null>(null);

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

  const markFailed = (src: string) => {
    setFailedSrcs((prev) => {
      if (prev.has(src)) return prev;
      const next = new Set(prev);
      next.add(src);
      return next;
    });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || reducedMotion) return;
    const container = containerRef.current;
    const stage = stageRef.current;
    if (!container || !stage) return;
    const rect = container.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;

    stage.style.transform = `perspective(1100px) rotateX(${(-ny * 5).toFixed(2)}deg) rotateY(${(nx * 6).toFixed(2)}deg)`;

    const layers = stage.querySelectorAll<HTMLElement>("[data-depth]");
    for (const el of layers) {
      const depth = Number(el.dataset.depth || "10");
      el.style.transform = `translate3d(${(nx * depth).toFixed(1)}px, ${(ny * depth).toFixed(1)}px, 0)`;
    }
  };

  const handlePointerLeave = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.transform = "";
    const layers = stage.querySelectorAll<HTMLElement>("[data-depth]");
    for (const el of layers) {
      el.style.transform = "";
    }
  };

  const posterFailed = failedSrcs.has(LAYER_CONFIG.poster);

  if (reducedMotion || failedSrcs.has(LAYER_CONFIG.laptop.src)) {
    return (
      <div
        aria-hidden="true"
        className="relative mx-auto aspect-[640/560] w-full max-w-[420px] select-none lg:max-w-[590px]"
      >
        {posterFailed ? (
          <div className="flex h-full w-full flex-col items-center justify-center rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--green-100)] p-8 shadow-lg">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--red-100)] text-[var(--red-600)] shadow-sm">
              <Rocket className="h-8 w-8" />
            </span>
            <Layers className="mt-3 h-5 w-5 text-[var(--green-700)]" />
          </div>
        ) : (
          <Image
            src={LAYER_CONFIG.poster}
            alt="KarrierXcel digital marketing 3D illustration"
            width={640}
            height={560}
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 580px"
            onError={() => markFailed(LAYER_CONFIG.poster)}
            className="h-full w-full object-contain"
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
      className="perspective-stage relative mx-auto aspect-[640/560] w-full max-w-[420px] select-none md:max-w-[500px] lg:max-w-[600px]"
    >
      <div
        ref={stageRef}
        className="preserve-3d relative h-full w-full transition-transform duration-300 ease-out"
      >
        {/* 1. Background soft gradient glows */}
        {!failedSrcs.has(LAYER_CONFIG.glow.src) && (
          <div
            data-depth={LAYER_CONFIG.glow.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.glow.src}
              alt=""
              width={640}
              height={560}
              unoptimized
              priority
              onError={() => markFailed(LAYER_CONFIG.glow.src)}
              className="h-full w-full object-contain"
            />
          </div>
        )}

        {/* 2. Top-right dotted grid */}
        {!failedSrcs.has(LAYER_CONFIG.dots.src) && (
          <div
            data-depth={LAYER_CONFIG.dots.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.dots.src}
              alt=""
              width={640}
              height={560}
              unoptimized
              onError={() => markFailed(LAYER_CONFIG.dots.src)}
              className="h-full w-full object-contain opacity-90"
            />
          </div>
        )}

        {/* 3. Dashed paper-plane loop curve */}
        {!failedSrcs.has(LAYER_CONFIG.planePath.src) && (
          <div
            data-depth={LAYER_CONFIG.planePath.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.planePath.src}
              alt=""
              width={640}
              height={560}
              unoptimized
              onError={() => markFailed(LAYER_CONFIG.planePath.src)}
              className="h-full w-full object-contain"
            />
          </div>
        )}

        {/* 4. Sleek angled laptop base */}
        <div
          data-depth={LAYER_CONFIG.laptop.depth}
          className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
        >
          <Image
            src={LAYER_CONFIG.laptop.src}
            alt="KarrierXcel digital marketing 3D illustration"
            width={640}
            height={560}
            priority
            unoptimized
            sizes="(max-width: 1024px) 100vw, 600px"
            onError={() => markFailed(LAYER_CONFIG.laptop.src)}
            className="h-full w-full object-contain"
          />
        </div>

        {/* 5. Flickering rocket flame plume */}
        {!failedSrcs.has(LAYER_CONFIG.flame.src) && (
          <div
            data-depth={LAYER_CONFIG.flame.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.flame.src}
              alt=""
              width={640}
              height={560}
              unoptimized
              onError={() => markFailed(LAYER_CONFIG.flame.src)}
              className="animate-flame-flicker h-full w-full object-contain"
            />
          </div>
        )}

        {/* 6. Billowing mint & rose launch smoke */}
        {!failedSrcs.has(LAYER_CONFIG.smoke.src) && (
          <div
            data-depth={LAYER_CONFIG.smoke.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.smoke.src}
              alt=""
              width={640}
              height={560}
              unoptimized
              onError={() => markFailed(LAYER_CONFIG.smoke.src)}
              className="animate-smoke-drift h-full w-full object-contain"
            />
          </div>
        )}

        {/* 7. Launching 3D Rocket */}
        {!failedSrcs.has(LAYER_CONFIG.rocket.src) && (
          <div
            data-depth={LAYER_CONFIG.rocket.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.rocket.src}
              alt=""
              width={640}
              height={560}
              priority
              unoptimized
              onError={() => markFailed(LAYER_CONFIG.rocket.src)}
              className="animate-rocket-bob h-full w-full object-contain"
            />
          </div>
        )}

        {/* 8. Paper plane flying top-left */}
        {!failedSrcs.has(LAYER_CONFIG.plane.src) && (
          <div
            data-depth={LAYER_CONFIG.plane.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.plane.src}
              alt=""
              width={640}
              height={560}
              unoptimized
              onError={() => markFailed(LAYER_CONFIG.plane.src)}
              className="animate-float-alt h-full w-full object-contain"
            />
          </div>
        )}

        {/* 9. Twinkling 4-point sparkles */}
        {!failedSrcs.has(LAYER_CONFIG.sparkles.src) && (
          <div
            data-depth={LAYER_CONFIG.sparkles.depth}
            className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
          >
            <Image
              src={LAYER_CONFIG.sparkles.src}
              alt=""
              width={640}
              height={560}
              unoptimized
              onError={() => markFailed(LAYER_CONFIG.sparkles.src)}
              className="animate-sparkle-twinkle h-full w-full object-contain"
            />
          </div>
        )}

        {/* 10. Four Floating White 3D Icon Tiles (hover tooltip on desktop, zero tab stops) */}
        {FLOATING_TILES.map((tile) => {
          if (failedSrcs.has(tile.src)) return null;
          const isHovered = hoveredTile === tile.key;
          return (
            <div
              key={tile.key}
              data-depth={tile.depth}
              onMouseEnter={() => setHoveredTile(tile.key)}
              onMouseLeave={() => setHoveredTile(null)}
              className={`absolute ${tile.posClass} transition-transform duration-300 ease-out`}
            >
              <div
                className={`${tile.animClass} relative h-full w-full transition-transform duration-200 ${
                  isHovered ? "-translate-y-1.5 scale-105" : ""
                }`}
              >
                <Image
                  src={tile.src}
                  alt=""
                  width={120}
                  height={120}
                  unoptimized
                  onError={() => markFailed(tile.src)}
                  className="h-full w-full object-contain"
                />
                {isHovered && (
                  <span className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--green-700)] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-md">
                    {tile.label}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
