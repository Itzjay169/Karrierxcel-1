"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "@/data/content";

/**
 * Interactive 5-step process tabs and deliverable detail panel (shared across Home & Services).
 */
export function ProcessStepper() {
  const [activeStep, setActiveStep] = useState(0);
  const step = PROCESS_STEPS[activeStep];

  return (
    <div className="mt-12">
      {/* Tabs */}
      <div
        className="flex flex-wrap justify-center gap-2"
        role="tablist"
        aria-label="Process steps"
      >
        {PROCESS_STEPS.map((s, idx) => (
          <button
            key={s.step}
            type="button"
            role="tab"
            aria-selected={idx === activeStep}
            aria-controls={`step-panel-${s.step}`}
            id={`step-tab-${s.step}`}
            onClick={() => setActiveStep(idx)}
            className={`cursor-pointer rounded-full px-5 py-2.5 text-sm font-semibold transition ${
              idx === activeStep
                ? "bg-[var(--red-600)] text-white shadow-md"
                : "border border-[var(--border)] bg-white text-[var(--ink)] hover:bg-[var(--bg-soft)]"
            }`}
          >
            {s.step}. {s.title}
          </button>
        ))}
      </div>

      {/* Panel */}
      <div
        role="tabpanel"
        id={`step-panel-${step.step}`}
        aria-labelledby={`step-tab-${step.step}`}
        className="mx-auto mt-8 max-w-2xl rounded-2xl border border-[var(--border)] bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="mb-1 text-xs font-semibold uppercase tracking-wider text-[var(--red-600)]">
          Step {step.step}
        </div>
        <h3 className="text-xl font-bold text-[var(--ink)]">{step.title}</h3>
        <p className="mt-1 text-sm text-[var(--text)]">{step.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text)]">
          {step.description}
        </p>
        <ul className="mt-4 space-y-2">
          {step.deliverables.map((d) => (
            <li
              key={d}
              className="flex items-start gap-2 text-sm text-[var(--text)]"
            >
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--red-600)]"
                aria-hidden="true"
              />
              <span>{d}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
