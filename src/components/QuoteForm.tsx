"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { m } from "motion/react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  MessageCircle,
  Send,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/content";
import {
  getGroupedServiceOptions,
  VALID_SERVICE_VALUES,
} from "@/data/services";
import {
  buildWhatsAppUrl,
  EnquiryInput,
  enquirySchema,
} from "@/lib/validation";

interface QuoteFormProps {
  defaultService?: string;
  source?: "quote-modal" | "home-brief" | "contact-page";
  onSuccess?: () => void;
  compact?: boolean;
}

const GROUPED_OPTIONS = getGroupedServiceOptions();
const FIRST_SERVICE = VALID_SERVICE_VALUES[0];
const VALID_SERVICE_SET = new Set<string>(VALID_SERVICE_VALUES);

function resolveServiceOption(service?: string): string {
  if (service && VALID_SERVICE_SET.has(service)) {
    return service;
  }
  if (service) {
    return "Something else";
  }
  return FIRST_SERVICE;
}

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback": () => void;
        },
      ) => string;
      reset: (widgetId?: string) => void;
    };
  }
}

export function QuoteForm({
  defaultService = "",
  source = "quote-modal",
  onSuccess,
  compact = false,
}: QuoteFormProps) {
  const uid = useId();
  const [csrfToken, setCsrfToken] = useState("");
  const csrfTokenRef = useRef("");
  const csrfPromiseRef = useRef<Promise<string> | null>(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [shakeCount, setShakeCount] = useState(0);
  const [submitStatus, setSubmitStatus] = useState<{
    type: "idle" | "success" | "error";
    message: string;
  }>({ type: "idle", message: "" });

  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetId = useRef<string | undefined>(undefined);
  const turnstileSiteKey =
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";

  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      name: "",
      mobile: "",
      email: "",
      company: "",
      service: resolveServiceOption(defaultService),
      brief: "",
      source,
      website: "",
      turnstileToken: "",
    },
  });

  useEffect(() => {
    if (defaultService) {
      setValue("service", resolveServiceOption(defaultService));
    }
  }, [defaultService, setValue]);

  const fetchCsrfToken = async (): Promise<string> => {
    if (csrfPromiseRef.current) {
      return csrfPromiseRef.current;
    }

    const promise = (async () => {
      try {
        const res = await fetch("/api/csrf", {
          method: "GET",
          credentials: "same-origin",
          cache: "no-store",
        });
        if (!res.ok) return "";
        const data = (await res.json()) as { csrfToken?: string };
        const token = data.csrfToken ?? "";
        csrfTokenRef.current = token;
        setCsrfToken(token);
        return token;
      } catch {
        return "";
      } finally {
        csrfPromiseRef.current = null;
      }
    })();

    csrfPromiseRef.current = promise;
    return promise;
  };

  const ensureCsrf = () => {
    if (!csrfTokenRef.current && !csrfToken) {
      void fetchCsrfToken();
    }
  };

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) {
      return;
    }

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current) return;
      if (turnstileWidgetId.current) return;
      turnstileWidgetId.current = window.turnstile.render(turnstileRef.current, {
        sitekey: turnstileSiteKey,
        callback: (token) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
      });
    };

    if (window.turnstile) {
      renderWidget();
      return;
    }

    const scriptId = "cf-turnstile-script";
    const existingScript = document.getElementById(scriptId);
    if (!existingScript) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src =
        "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      document.head.appendChild(script);
    } else {
      existingScript.addEventListener("load", renderWidget);
      return () => existingScript.removeEventListener("load", renderWidget);
    }
  }, [turnstileSiteKey]);

  const onInvalid = () => {
    setShakeCount((c) => c + 1);
  };

  const onSubmit = async (values: EnquiryInput) => {
    setSubmitStatus({ type: "idle", message: "" });

    try {
      const token = csrfTokenRef.current || (await fetchCsrfToken());
      if (!token) {
        setShakeCount((c) => c + 1);
        setSubmitStatus({
          type: "error",
          message:
            "Security session could not be initialized. Please refresh and try again.",
        });
        return;
      }

      const res = await fetch("/api/enquiry", {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
          "x-csrf-token": token,
        },
        body: JSON.stringify({
          ...values,
          source,
          turnstileToken,
        }),
      });

      const body = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !body.ok) {
        if (res.status === 403) {
          csrfTokenRef.current = "";
          setCsrfToken("");
          void fetchCsrfToken();
        }
        setShakeCount((c) => c + 1);
        setSubmitStatus({
          type: "error",
          message:
            body.error ||
            "Unable to submit your enquiry right now. Please try WhatsApp.",
        });
        return;
      }

      setSubmitStatus({
        type: "success",
        message:
          body.message ||
          "Thank you! Our KarrierXcel advisor will contact you shortly.",
      });
      reset({
        name: "",
        mobile: "",
        email: "",
        company: "",
        service: resolveServiceOption(defaultService),
        brief: "",
        source,
        website: "",
        turnstileToken: "",
      });
      setTurnstileToken("");
      if (turnstileWidgetId.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetId.current);
      }
      csrfTokenRef.current = "";
      void fetchCsrfToken();
      if (onSuccess) {
        onSuccess();
      }
    } catch {
      setShakeCount((c) => c + 1);
      setSubmitStatus({
        type: "error",
        message:
          "Network error while sending your enquiry. Please try again or reach us on WhatsApp.",
      });
    }
  };

  const handleSendWhatsApp = async () => {
    const valid = await trigger([
      "name",
      "mobile",
      "email",
      "company",
      "service",
      "brief",
    ]);
    if (!valid) {
      setShakeCount((c) => c + 1);
      return;
    }

    const current = getValues();
    const url = buildWhatsAppUrl(
      {
        name: current.name,
        mobile: current.mobile,
        email: current.email,
        company: current.company,
        service: current.service,
        brief: current.brief,
      },
      SITE_CONFIG.contact.whatsappDigits,
    );

    window.open(url, "_blank", "noopener,noreferrer");
  };

  const fieldClass = (hasError: boolean) =>
    `w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-slate-400 transition-[border-color,box-shadow,background-color] duration-200 focus:outline-none focus:ring-3 ${
      hasError
        ? "border-[var(--red-600)] bg-[var(--red-100)]/25 focus:border-[var(--red-700)] focus:ring-[var(--red-100)]"
        : "border-[var(--border)] focus:border-[var(--navy)] focus:ring-[var(--navy-100)]"
    }`;

  return (
    <form
      onFocusCapture={ensureCsrf}
      onSubmit={(e) => {
        void handleSubmit(onSubmit, onInvalid)(e);
      }}
      noValidate
      className={compact ? "space-y-3.5" : "space-y-4"}
    >
      {/* Honeypot field to trap automated bots */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor={`${uid}-website`}>Leave this field empty</label>
        <input
          id={`${uid}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("website")}
        />
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div
          key={`name-${errors.name ? shakeCount : 0}`}
          className={`group ${errors.name && shakeCount > 0 ? "animate-form-shake" : ""}`}
        >
          <label
            htmlFor={`${uid}-name`}
            className="mb-1 block text-xs font-semibold text-[var(--ink)] transition-colors duration-150 group-focus-within:text-[var(--navy)]"
          >
            Full Name <span className="text-[var(--red-600)]">*</span>
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            autoComplete="name"
            placeholder="e.g. Jaykishan Das"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${uid}-name-err` : undefined}
            className={fieldClass(Boolean(errors.name))}
            {...register("name")}
          />
          {errors.name && (
            <p
              id={`${uid}-name-err`}
              role="alert"
              className="mt-1 flex items-center gap-1 text-xs font-medium text-[var(--red-700)]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.name.message}</span>
            </p>
          )}
        </div>

        <div
          key={`mobile-${errors.mobile ? shakeCount : 0}`}
          className={`group ${errors.mobile && shakeCount > 0 ? "animate-form-shake" : ""}`}
        >
          <label
            htmlFor={`${uid}-mobile`}
            className="mb-1 block text-xs font-semibold text-[var(--ink)] transition-colors duration-150 group-focus-within:text-[var(--navy)]"
          >
            Mobile Number <span className="text-[var(--red-600)]">*</span>
          </label>
          <div className="flex">
            <span className="inline-flex items-center rounded-l-xl border border-r-0 border-[var(--border)] bg-[var(--ivory)] px-3 text-xs font-semibold text-[var(--navy)]">
              +91
            </span>
            <input
              id={`${uid}-mobile`}
              type="tel"
              inputMode="numeric"
              maxLength={10}
              autoComplete="tel-national"
              placeholder="8596907823"
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? `${uid}-mobile-err` : undefined}
              className={`${fieldClass(Boolean(errors.mobile))} rounded-l-none`}
              {...register("mobile")}
            />
          </div>
          {errors.mobile && (
            <p
              id={`${uid}-mobile-err`}
              role="alert"
              className="mt-1 flex items-center gap-1 text-xs font-medium text-[var(--red-700)]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.mobile.message}</span>
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <div
          key={`email-${errors.email ? shakeCount : 0}`}
          className={`group ${errors.email && shakeCount > 0 ? "animate-form-shake" : ""}`}
        >
          <label
            htmlFor={`${uid}-email`}
            className="mb-1 block text-xs font-semibold text-[var(--ink)] transition-colors duration-150 group-focus-within:text-[var(--navy)]"
          >
            Email Address
          </label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? `${uid}-email-err` : undefined}
            className={fieldClass(Boolean(errors.email))}
            {...register("email")}
          />
          {errors.email && (
            <p
              id={`${uid}-email-err`}
              role="alert"
              className="mt-1 flex items-center gap-1 text-xs font-medium text-[var(--red-700)]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{errors.email.message}</span>
            </p>
          )}
        </div>

        <div className="group">
          <label
            htmlFor={`${uid}-company`}
            className="mb-1 block text-xs font-semibold text-[var(--ink)] transition-colors duration-150 group-focus-within:text-[var(--navy)]"
          >
            College / Company / Website
          </label>
          <input
            id={`${uid}-company`}
            type="text"
            placeholder="Optional"
            aria-invalid={Boolean(errors.company)}
            className={fieldClass(Boolean(errors.company))}
            {...register("company")}
          />
          {errors.company && (
            <p
              role="alert"
              className="mt-1 text-xs font-medium text-[var(--red-700)]"
            >
              {errors.company.message}
            </p>
          )}
        </div>
      </div>

      <div className="group">
        <label
          htmlFor={`${uid}-service`}
          className="mb-1 block text-xs font-semibold text-[var(--ink)] transition-colors duration-150 group-focus-within:text-[var(--navy)]"
        >
          Service Interested In{" "}
          <span className="text-[var(--red-600)]">*</span>
        </label>
        <select
          id={`${uid}-service`}
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? `${uid}-service-err` : undefined}
          className={fieldClass(Boolean(errors.service))}
          {...register("service")}
        >
          {GROUPED_OPTIONS.map((group) => (
            <optgroup key={group.label} label={group.label}>
              {group.options.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </optgroup>
          ))}
          <optgroup label="Other">
            <option value="Multiple Services / Not Sure">
              Multiple Services / Not Sure
            </option>
            <option value="Something else">Something else</option>
          </optgroup>
        </select>
        {errors.service && (
          <p
            id={`${uid}-service-err`}
            role="alert"
            className="mt-1 text-xs font-medium text-[var(--red-700)]"
          >
            {errors.service.message}
          </p>
        )}
      </div>

      <div className="group">
        <label
          htmlFor={`${uid}-brief`}
          className="mb-1 block text-xs font-semibold text-[var(--ink)] transition-colors duration-150 group-focus-within:text-[var(--navy)]"
        >
          Brief About Your Goal or Project
        </label>
        <textarea
          id={`${uid}-brief`}
          rows={compact ? 3 : 4}
          placeholder="Tell us about your project, goals, or the service you need..."
          aria-invalid={Boolean(errors.brief)}
          className={fieldClass(Boolean(errors.brief))}
          {...register("brief")}
        />
        {errors.brief && (
          <p
            role="alert"
            className="mt-1 text-xs font-medium text-[var(--red-700)]"
          >
            {errors.brief.message}
          </p>
        )}
      </div>

      {turnstileSiteKey && (
        <div className="pt-1">
          <div ref={turnstileRef} />
        </div>
      )}

      {submitStatus.type !== "idle" && (
        <m.div
          key={`status-${shakeCount}-${submitStatus.type}`}
          role={submitStatus.type === "error" ? "alert" : "status"}
          initial={{ opacity: 0, y: 6, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.2 }}
          className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm ${
            submitStatus.type === "success"
              ? "border-[var(--teal)]/30 bg-[var(--teal-100)] text-[var(--ink)]"
              : "animate-form-shake border-[var(--red-600)]/40 bg-[var(--red-100)] text-[var(--red-700)]"
          }`}
        >
          {submitStatus.type === "success" ? (
            <m.span
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 420, damping: 20 }}
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[var(--teal-text)]"
                aria-hidden="true"
              />
            </m.span>
          ) : (
            <AlertCircle
              className="mt-0.5 h-4 w-4 shrink-0 text-[var(--red-700)]"
              aria-hidden="true"
            />
          )}
          <span>{submitStatus.message}</span>
        </m.div>
      )}

      <div className="flex flex-col gap-3 pt-1 sm:flex-row">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-press btn-shimmer inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[var(--red-600)] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--red-700)] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              <span>Send</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleSendWhatsApp}
          disabled={isSubmitting}
          className="btn-press inline-flex min-h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] bg-white px-5 py-3 text-sm font-semibold text-[var(--ink)] hover:border-emerald-700 hover:bg-emerald-50 hover:text-emerald-950 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <MessageCircle
            className="h-4 w-4 text-emerald-700"
            aria-hidden="true"
          />
          <span>Send via WhatsApp</span>
        </button>
      </div>
    </form>
  );
}
