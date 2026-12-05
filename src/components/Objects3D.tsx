import type { CSSProperties } from "react";

type Theme3D = "red" | "green" | "gold" | "glass";

interface IsometricCube3DProps {
  size?: number;
  theme?: Theme3D;
  className?: string;
  staticTilt?: boolean;
}

const CUBE_PALETTES: Record<
  Theme3D,
  {
    front: string;
    back: string;
    right: string;
    left: string;
    top: string;
    bottom: string;
    border: string;
    glow: string;
  }
> = {
  red: {
    front: "linear-gradient(145deg, #ef5350 0%, #c62828 100%)",
    back: "linear-gradient(145deg, #991b1b 0%, #7f1d1d 100%)",
    right: "linear-gradient(160deg, #b91c1c 0%, #7f1d1d 100%)",
    left: "linear-gradient(145deg, #f87171 0%, #dc2626 100%)",
    top: "linear-gradient(135deg, #fca5a5 0%, #ef4444 100%)",
    bottom: "linear-gradient(135deg, #7f1d1d 0%, #450a0a 100%)",
    border: "rgba(255, 255, 255, 0.35)",
    glow: "rgba(185, 28, 28, 0.32)",
  },
  green: {
    front: "linear-gradient(145deg, #34d399 0%, #12805c 100%)",
    back: "linear-gradient(145deg, #065f46 0%, #064e3b 100%)",
    right: "linear-gradient(160deg, #0b5a41 0%, #073b2a 100%)",
    left: "linear-gradient(145deg, #6ee7b7 0%, #10b981 100%)",
    top: "linear-gradient(135deg, #a7f3d0 0%, #34d399 100%)",
    bottom: "linear-gradient(135deg, #073b2a 0%, #022c22 100%)",
    border: "rgba(255, 255, 255, 0.42)",
    glow: "rgba(11, 90, 65, 0.3)",
  },
  gold: {
    front: "linear-gradient(145deg, #fde68a 0%, #d97706 100%)",
    back: "linear-gradient(145deg, #92400e 0%, #78350f 100%)",
    right: "linear-gradient(160deg, #b45309 0%, #78350f 100%)",
    left: "linear-gradient(145deg, #fef3c7 0%, #f59e0b 100%)",
    top: "linear-gradient(135deg, #fffbeb 0%, #fcd34d 100%)",
    bottom: "linear-gradient(135deg, #78350f 0%, #451a03 100%)",
    border: "rgba(255, 255, 255, 0.55)",
    glow: "rgba(217, 119, 6, 0.3)",
  },
  glass: {
    front: "linear-gradient(145deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.16) 100%)",
    back: "linear-gradient(145deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.06) 100%)",
    right: "linear-gradient(160deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.1) 100%)",
    left: "linear-gradient(145deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.22) 100%)",
    top: "linear-gradient(135deg, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0.32) 100%)",
    bottom: "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.04) 100%)",
    border: "rgba(255, 255, 255, 0.58)",
    glow: "rgba(255, 255, 255, 0.22)",
  },
};

/**
 * True 6-face CSS 3D cube in perspective with studio face lighting and soft floor shadow.
 */
export function IsometricCube3D({
  size = 56,
  theme = "red",
  className = "",
  staticTilt = false,
}: IsometricCube3DProps) {
  const palette = CUBE_PALETTES[theme];
  const half = size / 2;

  const baseFaceStyle: CSSProperties = {
    position: "absolute",
    inset: 0,
    borderRadius: Math.max(8, Math.round(size * 0.16)),
    border: `1px solid ${palette.border}`,
    boxShadow: "inset 0 1px 2px rgba(255,255,255,0.45)",
    backfaceVisibility: "visible",
  };

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
      style={{
        width: size,
        height: size,
        perspective: 700,
      }}
    >
      <div
        className={`preserve-3d relative h-full w-full ${
          staticTilt ? "" : "animate-cube-spin"
        }`}
        style={
          staticTilt
            ? { transform: "rotateX(-24deg) rotateY(32deg)" }
            : undefined
        }
      >
        <div
          style={{
            ...baseFaceStyle,
            background: palette.front,
            transform: `translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...baseFaceStyle,
            background: palette.back,
            transform: `rotateY(180deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...baseFaceStyle,
            background: palette.right,
            transform: `rotateY(90deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...baseFaceStyle,
            background: palette.left,
            transform: `rotateY(-90deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...baseFaceStyle,
            background: palette.top,
            transform: `rotateX(90deg) translateZ(${half}px)`,
          }}
        />
        <div
          style={{
            ...baseFaceStyle,
            background: palette.bottom,
            transform: `rotateX(-90deg) translateZ(${half}px)`,
          }}
        />
      </div>
      <div
        className="mx-auto mt-2 h-2 w-[78%] rounded-full blur-xs"
        style={{ background: palette.glow }}
      />
    </div>
  );
}

type SphereTheme = "red" | "green" | "gold" | "pearl";

const SPHERE_THEMES: Record<
  SphereTheme,
  { surface: string; glow: string }
> = {
  red: {
    surface:
      "radial-gradient(circle at 30% 26%, #fecaca 0%, #ef4444 26%, #b91c1c 68%, #7f1d1d 100%)",
    glow: "0 14px 24px -6px rgba(185, 28, 28, 0.45), inset 0 -4px 8px rgba(69, 10, 10, 0.4)",
  },
  green: {
    surface:
      "radial-gradient(circle at 30% 26%, #a7f3d0 0%, #2fae84 28%, #12805c 68%, #073b2a 100%)",
    glow: "0 14px 24px -6px rgba(11, 90, 65, 0.42), inset 0 -4px 8px rgba(7, 59, 42, 0.4)",
  },
  gold: {
    surface:
      "radial-gradient(circle at 30% 26%, #fffbeb 0%, #fcd34d 28%, #d97706 72%, #78350f 100%)",
    glow: "0 14px 24px -6px rgba(180, 83, 9, 0.38), inset 0 -4px 8px rgba(120, 53, 15, 0.35)",
  },
  pearl: {
    surface:
      "radial-gradient(circle at 30% 26%, #ffffff 0%, #f1f5f9 36%, #cbd5e1 78%, #94a3b8 100%)",
    glow: "0 14px 24px -6px rgba(15, 23, 42, 0.22), inset 0 -4px 8px rgba(100, 116, 139, 0.25)",
  },
};

/**
 * 3D sculpted glossy sphere with Fresnel rim, top-left specular hotspot, and cast ambient glow.
 */
export function ClaySphere3D({
  size = 44,
  theme = "red",
  className = "",
  floatAlt = false,
}: {
  size?: number;
  theme?: SphereTheme;
  className?: string;
  floatAlt?: boolean;
}) {
  const s = SPHERE_THEMES[theme];
  const hasExplicitPosition = /\b(absolute|fixed|sticky)\b/.test(className);
  return (
    <div
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        background: s.surface,
        boxShadow: s.glow,
      }}
      className={`pointer-events-none shrink-0 rounded-full select-none ${
        hasExplicitPosition ? "" : "relative"
      } ${floatAlt ? "animate-float-alt" : "animate-float-slow"} ${className}`}
    >
      {/* Crisp top-left studio specular glint */}
      <span
        className="absolute left-[18%] top-[14%] h-[24%] w-[32%] -rotate-25 rounded-full bg-white/75 blur-[0.5px]"
      />
      {/* Bottom warm bounce light crescent */}
      <span
        className="absolute bottom-[10%] right-[16%] h-[14%] w-[34%] -rotate-20 rounded-full bg-white/25 blur-[1px]"
      />
    </div>
  );
}

/**
 * Tilted 3D perspective ring framing central showcase pedestals & emblems.
 */
export function OrbitalHalo3D({
  className = "",
  tone = "brand",
}: {
  className?: string;
  tone?: "brand" | "on-red";
}) {
  const ringBorder =
    tone === "on-red"
      ? "border-white/35"
      : "border-[var(--red-600)]/25";
  const ringAccent =
    tone === "on-red"
      ? "border-amber-200/70"
      : "border-[var(--green-600)]/40";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center select-none ${className}`}
      style={{ perspective: 900 }}
    >
      <div
        className={`relative h-[92%] w-[112%] rounded-full border-2 ${ringBorder}`}
        style={{ transform: "rotateX(72deg) rotateZ(-14deg)" }}
      >
        <div
          className={`animate-hub-spin absolute -inset-2 rounded-full border border-dashed ${ringAccent}`}
        >
          <span
            className="clay-icon-red absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full"
          />
        </div>
      </div>
    </div>
  );
}
