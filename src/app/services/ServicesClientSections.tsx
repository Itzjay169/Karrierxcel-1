"use client";

import { useCallback, useMemo, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { useQuoteModal } from "@/components/QuoteModalContext";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryKey,
  type ServiceItem,
} from "@/data/services";

export type FilterKey = "all" | ServiceCategoryKey;

const VALID_KEYS = new Set<string>(SERVICE_CATEGORIES.map((c) => c.key));

function normalizeCategoryKey(value?: string | null): FilterKey {
  if (value && VALID_KEYS.has(value)) {
    return value as ServiceCategoryKey;
  }
  return "all";
}

const FILTER_EVENT = "kx:service-filter-change";

function subscribeToUrlFilter(onStoreChange: () => void) {
  window.addEventListener("hashchange", onStoreChange);
  window.addEventListener("popstate", onStoreChange);
  window.addEventListener(FILTER_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("hashchange", onStoreChange);
    window.removeEventListener("popstate", onStoreChange);
    window.removeEventListener(FILTER_EVENT, onStoreChange);
  };
}

function getClientFilterSnapshot(fallback: FilterKey): FilterKey {
  if (typeof window === "undefined") {
    return fallback;
  }
  const hash = window.location.hash.replace(/^#/, "");
  if (hash && VALID_KEYS.has(hash)) {
    return hash as ServiceCategoryKey;
  }
  const query = new URLSearchParams(window.location.search).get("category");
  if (query && VALID_KEYS.has(query)) {
    return query as ServiceCategoryKey;
  }
  if (window.location.search === "" && window.location.hash === "") {
    return "all";
  }
  return fallback;
}

/* ------------------------------------------------------------------ */
/*  Category Filter Tabs (accessible tablist, zero horizontal overflow)*/
/* ------------------------------------------------------------------ */

function CategoryTabs({
  active,
  onChange,
  counts,
}: {
  active: FilterKey;
  onChange: (key: FilterKey) => void;
  counts: Map<FilterKey, number>;
}) {
  const tabsRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const tabs = tabsRef.current?.querySelectorAll<HTMLButtonElement>(
      '[role="tab"]',
    );
    if (!tabs || tabs.length === 0) return;
    const idx = Array.from(tabs).findIndex(
      (t) => t === document.activeElement,
    );
    if (idx === -1) return;

    let next = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      next = (idx + 1) % tabs.length;
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      next = (idx - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      e.preventDefault();
      next = 0;
    } else if (e.key === "End") {
      e.preventDefault();
      next = tabs.length - 1;
    } else {
      return;
    }
    tabs[next].focus();
    tabs[next].click();
  };

  const allTabs: { key: FilterKey; label: string }[] = [
    { key: "all", label: "All Services" },
    ...SERVICE_CATEGORIES.map((c) => ({
      key: c.key as FilterKey,
      label: c.label,
    })),
  ];

  return (
    <div className="sticky top-[80px] z-20 w-full border-y border-[var(--border)] bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div
          ref={tabsRef}
          role="tablist"
          aria-label="Filter services by category"
          onKeyDown={handleKeyDown}
          className="flex gap-2 overflow-x-auto py-3"
        >
          {allTabs.map((tab) => {
            const isActive = active === tab.key;
            const count = counts.get(tab.key) ?? 0;
            return (
              <button
                key={tab.key}
                id={`tab-${tab.key}`}
                role="tab"
                type="button"
                aria-selected={isActive}
                aria-controls="services-grid"
                tabIndex={isActive ? 0 : -1}
                onClick={() => onChange(tab.key)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  isActive
                    ? "bg-[var(--red-600)] text-white shadow-sm"
                    : "bg-[var(--bg-soft)] text-[var(--ink)] hover:bg-[var(--red-100)] hover:text-[var(--red-700)]"
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
                    isActive
                      ? "bg-white text-[var(--red-700)]"
                      : "bg-white text-[var(--ink)]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Webifyy-Inspired Red & White Service Card                          */
/* ------------------------------------------------------------------ */

function ServiceCard({ service }: { service: ServiceItem }) {
  const { openQuoteModal } = useQuoteModal();
  const Icon = service.icon;

  return (
    <article
      id={service.slug}
      className="group flex h-full scroll-mt-40 flex-col rounded-2xl border border-[var(--border)] bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[var(--red-100)] hover:shadow-lg"
    >
      {/* Top Visual Card (Webifyy-inspired visual header + circular arrow link + red-tint icon circle) */}
      <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg-soft)]">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          loading="lazy"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span
          className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--red-100)] bg-white/95 text-[var(--red-600)] shadow-sm transition-colors group-hover:bg-[var(--red-600)] group-hover:text-white"
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </span>
        <Link
          href={`/services/${service.slug}`}
          aria-label={`Learn more about ${service.title}`}
          className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--red-600)] text-white shadow-sm transition-all duration-200 hover:scale-105 hover:bg-[var(--red-700)]"
        >
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Title + Short Accent Bar */}
      <h3 className="text-base font-bold text-[var(--ink)]">
        <Link
          href={`/services/${service.slug}`}
          className="transition-colors hover:text-[var(--red-700)]"
        >
          {service.title}
        </Link>
      </h3>
      <span
        className="mt-2 h-0.5 w-8 rounded-full bg-[var(--red-600)] transition-all duration-200 group-hover:w-12"
        aria-hidden="true"
      />

      {/* Description */}
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--text)]">
        {service.description}
      </p>

      {/* 3 Included Bullets */}
      <ul className="mt-3.5 space-y-1.5 border-t border-[var(--border)] pt-3">
        {service.bullets.map((b) => (
          <li
            key={b}
            className="flex items-start gap-2 text-xs leading-snug text-[var(--text)]"
          >
            <CheckCircle2
              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--red-600)]"
              aria-hidden="true"
            />
            <span>{b}</span>
          </li>
        ))}
      </ul>

      {/* Actions */}
      <div className="mt-4 flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => openQuoteModal(service.title)}
          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--red-600)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-700)] hover:shadow-md"
        >
          Get Quote
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center justify-center rounded-full border border-[var(--border)] bg-white px-3.5 py-2.5 text-xs font-semibold text-[var(--ink)] transition hover:border-[var(--red-600)] hover:bg-[var(--bg-soft)] hover:text-[var(--red-700)]"
        >
          Details
        </Link>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Client Component                                              */
/* ------------------------------------------------------------------ */

export function ServicesGrid({
  initialCategory,
}: {
  initialCategory?: string;
}) {
  const ssrFallback = normalizeCategoryKey(initialCategory);

  const activeFilter = useSyncExternalStore(
    subscribeToUrlFilter,
    () => getClientFilterSnapshot(ssrFallback),
    () => ssrFallback,
  );

  const handleFilterChange = useCallback((key: FilterKey) => {
    const nextUrl =
      key === "all" ? "/services" : `/services?category=${key}#${key}`;
    window.history.replaceState(null, "", nextUrl);
    window.dispatchEvent(new Event(FILTER_EVENT));
  }, []);

  const counts = useMemo(() => {
    const map = new Map<FilterKey, number>();
    map.set("all", SERVICES.length);
    for (const cat of SERVICE_CATEGORIES) {
      map.set(
        cat.key,
        SERVICES.filter((s) => s.categoryKey === cat.key).length,
      );
    }
    return map;
  }, []);

  const categoriesToShow = useMemo(() => {
    if (activeFilter === "all") return SERVICE_CATEGORIES;
    return SERVICE_CATEGORIES.filter((c) => c.key === activeFilter);
  }, [activeFilter]);

  const servicesByCategory = useMemo(() => {
    const map = new Map<ServiceCategoryKey, ServiceItem[]>();
    for (const cat of SERVICE_CATEGORIES) {
      map.set(
        cat.key,
        SERVICES.filter((s) => s.categoryKey === cat.key),
      );
    }
    return map;
  }, []);

  const visibleCount =
    activeFilter === "all"
      ? SERVICES.length
      : (counts.get(activeFilter) ?? 0);

  return (
    <>
      <CategoryTabs
        active={activeFilter}
        onChange={handleFilterChange}
        counts={counts}
      />

      <div
        id="services-grid"
        role="tabpanel"
        aria-labelledby={`tab-${activeFilter}`}
        className="bg-white py-12 lg:py-16"
      >
        <div className="mx-auto max-w-[1240px] space-y-16 px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-4 text-sm text-[var(--text)]">
            <p>
              Showing{" "}
              <strong className="font-semibold text-[var(--ink)]">
                {visibleCount}
              </strong>{" "}
              {visibleCount === 1 ? "service" : "services"}
              {activeFilter !== "all"
                ? ` in ${
                    SERVICE_CATEGORIES.find((c) => c.key === activeFilter)
                      ?.label ?? ""
                  }`
                : ` across ${SERVICE_CATEGORIES.length} categories`}
            </p>
            {activeFilter !== "all" && (
              <button
                type="button"
                onClick={() => handleFilterChange("all")}
                className="cursor-pointer font-semibold text-[var(--red-700)] underline underline-offset-2 hover:text-[var(--red-600)]"
              >
                Show all {SERVICES.length} services
              </button>
            )}
          </div>

          {categoriesToShow.map((cat) => {
            const services = servicesByCategory.get(cat.key) ?? [];
            const CatIcon = cat.icon;
            return (
              <section key={cat.key} id={cat.key} className="scroll-mt-40">
                <MotionReveal>
                  <div className="mb-8">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[var(--red-100)] bg-[var(--bg-soft)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--red-700)]">
                      <span aria-hidden="true">✦</span>
                      <span>{cat.label}</span>
                      <span aria-hidden="true">✦</span>
                    </div>
                    <h2 className="mt-3 flex flex-wrap items-center gap-3 text-xl font-bold text-[var(--ink)] sm:text-2xl">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--red-100)] text-[var(--red-600)]">
                        <CatIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span>{cat.label}</span>
                      <span className="rounded-full bg-[var(--bg-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--red-700)]">
                        {services.length} Services
                      </span>
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-[var(--text)]">
                      {cat.intro}
                    </p>
                  </div>
                </MotionReveal>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((svc) => (
                    <MotionReveal key={svc.id} className="h-full">
                      <ServiceCard service={svc} />
                    </MotionReveal>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
