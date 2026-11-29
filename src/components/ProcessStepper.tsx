"use client";

import { useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "@/data/content";

/**
 * Interactive 5-step process stepper with self-drawing connector line on scroll & smooth panel transition.
 */
export function ProcessStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const step = PROCESS_STEPS[activeStep];
  const progressFraction = activeStep / Math.max(1, PROCESS_STEPS.length - 1);

  return (
    <div className="mt-12">
      {/* Scroll-drawn Horizontal Progress Line (desktop) */}
      <div
        aria-hidden="true"
        className="relative mx-auto mb-6 hidden max-w-3xl lg:block"
      >
        <div className="h-1 w-full rounded-full bg-[var(--border)]" />
        <m.div
          initial={{ scaleX: 0.08 }}
          animate={{ scaleX: Math.max(0.08, progressFraction) }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="absolute left-0 top-0 h-1 w-full origin-left rounded-full bg-gradient-to-r from-[var(--red-600)] via-[var(--gold)] to-[var(--teal)]"
        />
      </div>

      {/* Compact Mobile Progress Bar */}
      <div
        aria-hidden="true"
        className="mx-auto mb-5 max-w-sm lg:hidden"
      >
        <div className="h-1 w-full overflow-hidden rounded-full bg-[var(--border)]">
          <m.div
            initial={{ scaleX: 0.2 }}
            animate={{ scaleX: (activeStep + 1) / PROCESS_STEPS.length }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[var(--red-600)] to-[var(--teal)]"
          />
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex flex-wrap justify-center gap-2 sm:gap-2.5"
        role="tablist"
        aria-label="Process steps"
      >
        {PROCESS_STEPS.map((s, idx) => {
          const isActive = idx === activeStep;
          const isCompleted = idx < activeStep;
          return (
            <button
              key={s.step}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`step-panel-${s.step}`}
              id={`step-tab-${s.step}`}
              onClick={() => setActiveStep(idx)}
              className={`btn-press relative inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-200 sm:min-h-[44px] sm:gap-2 sm:px-5 sm:py-2.5 sm:text-sm ${
                isActive
                  ? "bg-[var(--navy)] text-white shadow-md"
                  : isCompleted
                    ? "border border-[var(--teal)]/40 bg-[var(--teal-100)] text-[var(--teal-text)]"
                    : "border border-[var(--border)] bg-white text-[var(--ink)] hover:border-[var(--red-600)] hover:bg-[var(--red-100)] hover:text-[var(--red-700)]"
              }`}
            >
              <span
                className={`inline-flex h-5 w-5 items-center justify-center rounded-full text-xs font-bold ${
                  isActive
                    ? "bg-[var(--red-600)] text-white"
                    : "bg-[var(--cool-grey)] text-[var(--navy)]"
                }`}
              >
                {s.step}
              </span>
              <span>{s.title}</span>
            </button>
          );
        })}
      </div>

      {/* Panel */}
      <AnimatePresence mode="wait">
        <m.div
          key={step.step}
          role="tabpanel"
          id={`step-panel-${step.step}`}
          aria-labelledby={`step-tab-${step.step}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--red-700)]">
            <span>Step {step.step}</span>
            <span className="h-1 w-1 rounded-full bg-[var(--gold)]" aria-hidden="true" />
            <span className="text-[var(--navy)]">{step.subtitle}</span>
          </div>
          <h3 className="mt-1 text-xl font-bold text-[var(--ink)]">
            {step.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
            {step.description}
          </p>
          <ul className="mt-4 space-y-2.5 border-t border-[var(--border)] pt-4">
            {step.deliverables.map((d) => (
              <li
                key={d}
                className="flex items-start gap-2.5 text-sm text-[var(--text)]"
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--teal-100)] text-[var(--teal-text)]">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </m.div>
      </AnimatePresence>
    </div>
  );
}
