"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { PROCESS_STEPS, FAQS } from "@/data/content";
import { useQuoteModal } from "@/components/QuoteModalContext";
import { MotionReveal } from "@/components/MotionReveal";

type Variant =
  | "hero-cta"
  | "services-cta"
  | "final-cta"
  | "process-stepper"
  | "faq-accordion";

export function HomeClientSections({ variant }: { variant: Variant }) {
  const { openQuoteModal } = useQuoteModal();

  if (variant === "hero-cta") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--red-600)] px-7 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-700)] hover:shadow-lg"
      >
        Get Free Quote
      </button>
    );
  }

  if (variant === "services-cta") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--red-600)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        Get Free Quote
      </button>
    );
  }

  if (variant === "final-cta") {
    return (
      <button
        type="button"
        onClick={() => openQuoteModal()}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-semibold text-[var(--red-600)] shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
      >
        Get Free Quote
      </button>
    );
  }

  if (variant === "process-stepper") {
    return <ProcessStepper />;
  }

  if (variant === "faq-accordion") {
    return <FaqAccordion />;
  }

  return null;
}

/* ---- Process Stepper ---- */
function ProcessStepper() {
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
            <li key={d} className="flex items-start gap-2 text-sm text-[var(--text)]">
              <span className="mt-0.5 text-[var(--red-600)]">✓</span>
              {d}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---- FAQ Accordion ---- */
function FaqAccordion() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <div className="space-y-3" role="region" aria-label="Frequently Asked Questions">
      {FAQS.map((faq) => {
        const isOpen = openId === faq.id;
        return (
          <MotionReveal key={faq.id}>
            <div className="rounded-xl border border-[var(--border)] bg-white shadow-xs">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : faq.id)}
                aria-expanded={isOpen}
                aria-controls={`faq-answer-${faq.id}`}
                id={`faq-btn-${faq.id}`}
                className="flex w-full cursor-pointer items-center justify-between gap-3 px-5 py-4 text-left text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--red-700)]"
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 transition-transform ${
                    isOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              <div
                id={`faq-answer-${faq.id}`}
                role="region"
                aria-labelledby={`faq-btn-${faq.id}`}
                className={`overflow-hidden transition-all duration-200 ${
                  isOpen ? "max-h-96 pb-5" : "max-h-0"
                }`}
              >
                <p className="px-5 text-sm leading-relaxed text-[var(--text)]">
                  {faq.answer}
                </p>
              </div>
            </div>
          </MotionReveal>
        );
      })}
    </div>
  );
}
