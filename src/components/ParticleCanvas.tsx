"use client";

import { useEffect, useRef } from "react";

interface ParticleCanvasProps {
  /** "full" for Marketing Channels (40-65 desktop); "light" for subtle background sections */
  density?: "full" | "light";
  /** Optional center attraction multiplier for hub sections */
  attractCenter?: boolean;
  /** Particle palette tailored to background tone */
  palette?: "brand" | "on-red";
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
  alpha: number;
}

const BRAND_PALETTE = [
  "179, 38, 58", // Crimson #B3263A
  "18, 128, 92", // Emerald #12805C
  "11, 90, 65", // Deep Green #0B5A41
  "201, 162, 39", // Warm Gold #C9A227
];

const ON_RED_PALETTE = [
  "255, 255, 255", // Crisp White
  "254, 243, 199", // Warm Amber
  "255, 228, 230", // Soft Rose Light
  "253, 230, 138", // Luminous Gold
];

/**
 * High-performance canvas particle field with IntersectionObserver + visibility pause,
 * responsive particle budget (desktop 45-60 / tablet 18 / phone 10), and static reduced-motion fallback.
 */
export function ParticleCanvas({
  density = "full",
  attractCenter = false,
  palette = "brand",
  className = "",
}: ParticleCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0,
    y: 0,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let rafId = 0;
    let inView = true;
    let tabVisible = document.visibilityState === "visible";

    const getParticleTargetCount = (w: number): number => {
      if (density === "light") {
        if (w < 640) return 0;
        if (w < 1024) return 12;
        return 24;
      }
      if (w < 640) return 10;
      if (w < 1024) return 22;
      return 52;
    };

    const initParticles = () => {
      const rect = parent.getBoundingClientRect();
      width = Math.max(300, rect.width);
      height = Math.max(240, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const paletteColors = palette === "on-red" ? ON_RED_PALETTE : BRAND_PALETTE;
      const count = getParticleTargetCount(width);
      particles = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: 1.6 + (i % 3) * 0.9,
        color: paletteColors[i % paletteColors.length],
        alpha: (palette === "on-red" ? 0.24 : 0.16) + ((i * 7) % 24) / 100,
      }));
    };

    const drawFrame = (stepMotion: boolean) => {
      ctx.clearRect(0, 0, width, height);
      if (particles.length === 0) return;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const linkDist = width < 768 ? 85 : 125;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (stepMotion) {
          // Gentle mouse repulsion/interaction on fine pointer desktop
          if (pointerRef.current.active) {
            const dx = pointerRef.current.x - p.x;
            const dy = pointerRef.current.y - p.y;
            const distSq = dx * dx + dy * dy;
            if (distSq > 4 && distSq < 19600) {
              const force = (1 - Math.sqrt(distSq) / 140) * 0.035;
              p.vx -= dx * force;
              p.vy -= dy * force;
            }
          }

          p.x += p.vx;
          p.y += p.vy;

          // Keep velocity calm & damped
          p.vx *= 0.992;
          p.vy *= 0.992;
          if (Math.abs(p.vx) < 0.06) p.vx += (Math.random() - 0.5) * 0.03;
          if (Math.abs(p.vy) < 0.06) p.vy += (Math.random() - 0.5) * 0.03;

          if (p.x < 0) p.x = width;
          else if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          else if (p.y > height) p.y = 0;
        }

        // Brighten subtly near the center hub
        let boost = 0;
        if (attractCenter) {
          const dCenter = Math.hypot(p.x - cx, p.y - cy);
          if (dCenter < 220) {
            boost = (1 - dCenter / 220) * 0.18;
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${Math.min(0.45, p.alpha + boost)})`;
        ctx.fill();

        // Thin soft connecting lines between nearby dots
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < linkDist) {
            const lineAlpha = (1 - dist / linkDist) * (density === "full" ? 0.14 : 0.08);
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(${p.color}, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }
    };

    const tick = () => {
      if (!inView || !tabVisible || reducedMotion) {
        rafId = 0;
        return;
      }
      drawFrame(true);
      rafId = requestAnimationFrame(tick);
    };

    const ensureLoop = () => {
      if (!rafId && inView && tabVisible && !reducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    initParticles();
    drawFrame(false);
    ensureLoop();

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? false;
        if (inView) {
          ensureLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(parent);

    const onVisibility = () => {
      tabVisible = document.visibilityState === "visible";
      if (tabVisible) {
        ensureLoop();
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };
    document.addEventListener("visibilitychange", onVisibility);

    const onResize = () => {
      initParticles();
      drawFrame(false);
    };
    window.addEventListener("resize", onResize, { passive: true });

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reducedMotion) return;
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        pointerRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          active: true,
        };
      } else {
        pointerRef.current.active = false;
      }
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, [attractCenter, density, palette]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 h-full w-full ${className}`}
    />
  );
}
