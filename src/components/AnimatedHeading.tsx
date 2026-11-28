"use client";

import React from "react";
import { m } from "motion/react";
import { SectionEyebrow } from "./SectionEyebrow";

interface AnimatedHeadingProps {
  eyebrow?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
}

/**
 * Section/hero heading block with eyebrow reveal, semantic h1/h2 sizing, and drawing accent underline.
 */
export function AnimatedHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  tone = "light",
  as = "h2",
  id,
}: AnimatedHeadingProps) {
  const isCenter = align === "center";
  const headingColor = tone === "dark" ? "text-white" : "text-[var(--ink)]";
  const subColor = tone === "dark" ? "text-slate-200" : "text-[var(--text)]";
  const HeadingTag = as;
  const headingClass =
    as === "h1"
      ? `heading-hero mt-2 font-extrabold ${headingColor}`
      : `heading-section mt-2 font-bold ${headingColor}`;

  return (
    <div className={isCenter ? "text-center" : "text-left"}>
      {eyebrow && (
        <m.div
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <SectionEyebrow label={eyebrow} align={align} tone={tone} />
        </m.div>
      )}
      <HeadingTag id={id} className={headingClass}>
        {title}
      </HeadingTag>
      <m.span
        aria-hidden="true"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`mt-3 block h-1 w-16 rounded-full bg-gradient-to-r from-[var(--red-600)] via-[var(--gold)] to-[var(--navy)] ${
          isCenter ? "mx-auto origin-center" : "origin-left"
        }`}
      />
      {subtitle && (
        <p
          className={`mt-3.5 max-w-2xl text-base leading-relaxed ${subColor} ${
            isCenter ? "mx-auto" : ""
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
