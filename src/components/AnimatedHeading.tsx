"use client";

import React from "react";
import { m } from "motion/react";
import { SectionEyebrow } from "./SectionEyebrow";

interface AnimatedHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "left" | "center" | "center-lg-left";
  tone?: "light" | "dark" | "green-pill";
  as?: "h1" | "h2";
  id?: string;
  underlineVariant?: "bar" | "brush";
}

/**
 * Hand-drawn tapered curved SVG underline that draws on scroll via pathLength / dashoffset.
 */
export function HandDrawnUnderline({
  className = "",
  color = "#B3263A",
}: {
  className?: string;
  color?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 280 22"
      fill="none"
      className={`pointer-events-none h-4 w-48 sm:w-56 ${className}`}
    >
      <m.path
        d="M6 16 C 68 5, 196 4, 274 13"
        stroke={color}
        strokeWidth="4.5"
        strokeLinecap="round"
        initial={{ pathLength: 0.1, opacity: 0.4 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      />
      <m.path
        d="M24 19 C 110 11, 200 10, 260 16"
        stroke={color}
        strokeOpacity="0.32"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.32 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Section/hero heading block with eyebrow reveal, semantic h1/h2 sizing, and drawing underline.
 */
export function AnimatedHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  as = "h2",
  id,
  underlineVariant = "brush",
}: AnimatedHeadingProps) {
  const isCenter = align === "center";
  const textAlignClass =
    align === "center"
      ? "text-center"
      : align === "center-lg-left"
        ? "text-center lg:text-left"
        : "text-left";
  const centerMarginClass =
    align === "center"
      ? "mx-auto"
      : align === "center-lg-left"
        ? "mx-auto lg:mx-0"
        : "";
  const barAlignClass =
    align === "center"
      ? "mx-auto origin-center"
      : align === "center-lg-left"
        ? "mx-auto origin-center lg:mx-0 lg:origin-left"
        : "origin-left";

  const headingColor = tone === "dark" ? "text-white" : "text-[var(--ink)]";
  const subColor = tone === "dark" ? "text-slate-200" : "text-[var(--text)]";
  const HeadingTag = as;
  const headingClass =
    as === "h1"
      ? `heading-hero mt-2 font-extrabold ${headingColor}`
      : `heading-section mt-2 font-bold ${headingColor}`;

  return (
    <div className={textAlignClass}>
      {eyebrow && (
        <m.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionEyebrow
            label={eyebrow}
            align={align}
            tone={tone}
          />
        </m.div>
      )}
      <HeadingTag id={id} className={headingClass}>
        {title}
      </HeadingTag>

      {underlineVariant === "brush" ? (
        <HandDrawnUnderline
          color={tone === "dark" ? "#C9A227" : "#B3263A"}
          className={`mt-2.5 ${centerMarginClass}`}
        />
      ) : (
        <m.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className={`mt-3 block h-1 w-16 rounded-full bg-gradient-to-r from-[var(--red-600)] via-[var(--gold)] to-[var(--green-600)] ${barAlignClass}`}
        />
      )}

      {subtitle && (
        <p
          className={`mt-3.5 max-w-2xl text-base leading-relaxed ${subColor} ${
            isCenter ? "mx-auto" : align === "center-lg-left" ? "mx-auto lg:mx-0" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
