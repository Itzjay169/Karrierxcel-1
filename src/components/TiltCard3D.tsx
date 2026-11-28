"use client";

import React, { useRef } from "react";

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  spotlight?: boolean;
  tiltMaxDeg?: number;
}

/**
 * Webifyy-style 3D interactive perspective card with subtle cursor spotlight sweep.
 * Activates only on desktop fine-pointer devices; falls back cleanly on touch & reduced motion.
 */
export function TiltCard3D({
  children,
  className = "",
  spotlight = true,
  tiltMaxDeg = 4.5,
}: TiltCard3DProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const spotRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const rotateY = (px - 0.5) * tiltMaxDeg * 2;
    const rotateX = (0.5 - py) * tiltMaxDeg * 2;

    card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`;

    if (spotlight && spotRef.current) {
      spotRef.current.style.opacity = "1";
      spotRef.current.style.background = `radial-gradient(360px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(179, 38, 58, 0.08), rgba(20, 33, 61, 0.04) 45%, transparent 75%)`;
    }
  };

  const handlePointerLeave = () => {
    const card = cardRef.current;
    if (card) {
      card.style.transform = "";
    }
    if (spotRef.current) {
      spotRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative transition-[transform,box-shadow,border-color] duration-200 ease-out will-change-transform ${className}`}
    >
      {spotlight && (
        <div
          ref={spotRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
      {children}
    </div>
  );
}
