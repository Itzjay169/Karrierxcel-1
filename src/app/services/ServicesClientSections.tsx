"use client";

import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { LayoutGroup, m } from "motion/react";
import { ArrowRight, CheckCircle2, ChevronDown } from "lucide-react";
import { MotionReveal } from "@/components/MotionReveal";
import { ServiceImage } from "@/components/ServiceImage";
import { TiltCard3D } from "@/components/TiltCard3D";
import { useQuoteModal } from "@/components/QuoteModalContext";
import {
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryKey,
  type ServiceItem,
} from "@/data/services";

export type FilterKey = "all" | ServiceCategoryKey;

const VALID_KEYS = new Set<string>(SERVICE_CATEGORIES.map((c) => c.key));
const MOBILE_INITIAL_BATCH = 10;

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
/*  Category Filter Tabs (animated layoutId pill + horizontal scroll) */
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
    <div
      style={{ top: "var(--nav-offset, 80px)" }}
      className="sticky z-20 w-full border-y border-[var(--border)] bg-white/95 backdrop-blur-md transition-[top] duration-300"
    >
      <div className="mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <LayoutGroup id="services-category-tabs">
          <div
            ref={tabsRef}
            role="tablist"
            aria-label="Filter services by category"
            onKeyDown={handleKeyDown}
            className="no-scrollbar flex snap-x snap-mandatory gap-2 overflow-x-auto py-3"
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
                  className={`relative inline-flex min-h-[44px] shrink-0 snap-start cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                    isActive
                      ? "text-white"
                      : "bg-[var(--cool-grey)] text-[var(--ink)] hover:bg-[var(--red-100)] hover:text-[var(--red-700)]"
                  }`}
                >
                  {isActive && (
                    <m.span
                      layoutId="services-active-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-full bg-[var(--red-600)] shadow-sm"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                  <span
                    className={`relative z-10 inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-bold ${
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
        </LayoutGroup>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Webifyy-Inspired 3D Interactive Service Card                       */
/* ------------------------------------------------------------------ */

function ServiceCard({
  service,
  eager = false,
}: {
  service: ServiceItem;
  eager?: boolean;
}) {
  const { openQuoteModal } = useQuoteModal();
  const Icon = service.icon;

  return (
    <TiltCard3D className="h-full rounded-2xl">
      <article
        id={service.slug}
        className="group card-hover-lift flex h-full scroll-mt-40 flex-col rounded-2xl border border-[var(--border)] bg-white p-4 shadow-xs hover:border-[var(--navy-100)] hover:shadow-lg sm:p-5"
      >
        {/* Top Responsive Portrait Poster Frame */}
        <div className="relative mb-4 aspect-[3/4] max-h-[380px] w-full overflow-hidden rounded-xl border border-[var(--border)] bg-gradient-to-br from-[var(--ivory)] via-white to-[var(--cool-grey)] sm:max-h-[420px] lg:max-h-none">
          <ServiceImage
            src={service.image}
            alt={service.imageAlt}
            slug={service.slug}
            categoryKey={service.categoryKey}
            eager={eager}
            sizes="(max-width: 640px) calc(100vw - 64px), (max-width: 1024px) calc(50vw - 48px), 360px"
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <span
            className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--navy-100)] bg-white/95 text-[var(--navy)] shadow-sm transition-all duration-200 group-hover:scale-110 group-hover:rotate-6 group-hover:bg-[var(--red-600)] group-hover:text-white"
            aria-hidden="true"
          >
            <Icon className="h-5 w-5" />
          </span>
          <Link
            href={`/services/${service.slug}`}
            aria-label={`Learn more about ${service.title}`}
            className="btn-press absolute right-3 top-3 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[var(--red-600)] text-white shadow-sm hover:bg-[var(--red-700)]"
          >
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Title + Expanding Gradient Accent Bar */}
        <h3 className="text-base font-bold text-[var(--ink)]">
          <Link
            href={`/services/${service.slug}`}
            className="transition-colors hover:text-[var(--red-700)]"
          >
            {service.title}
          </Link>
        </h3>
        <span
          className="mt-2 h-0.5 w-8 rounded-full bg-gradient-to-r from-[var(--red-600)] to-[var(--gold)] transition-all duration-200 group-hover:w-12"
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
                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--teal)]"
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
            className="btn-press btn-shimmer inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[var(--red-600)] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[var(--red-700)] hover:shadow-md"
          >
            <span>Get Quote</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </button>
          <Link
            href={`/services/${service.slug}`}
            className="btn-press inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--navy)] hover:bg-[var(--navy-100)] hover:text-[var(--navy)]"
          >
            Details
          </Link>
        </div>
      </article>
    </TiltCard3D>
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
  const [showAllMobile, setShowAllMobile] = useState(false);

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

  const canBatchMobile = activeFilter === "all" && !showAllMobile;

  // Precompute global card index per service so CSS mobile batching causes zero hydration shift
  let runningCardIndex = 0;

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
                className="min-h-[44px] cursor-pointer px-2 font-semibold text-[var(--red-700)] underline underline-offset-2 hover:text-[var(--red-600)]"
              >
                Show all {SERVICES.length} services
              </button>
            )}
          </div>

          {categoriesToShow.map((cat, catIdx) => {
            const services = servicesByCategory.get(cat.key) ?? [];
            const CatIcon = cat.icon;
            const categoryStartsAfterBatch = runningCardIndex >= MOBILE_INITIAL_BATCH;

            return (
              <section
                key={cat.key}
                id={cat.key}
                className={`scroll-mt-40 ${
                  canBatchMobile && categoryStartsAfterBatch
                    ? "hidden sm:block"
                    : ""
                }`}
              >
                <MotionReveal>
                  <div className="mb-8 flex flex-row items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--ivory)] p-4 sm:gap-5 sm:p-6">
                    <div className="min-w-0 flex-1">
                      <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--red-100)] bg-white px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--red-700)] sm:gap-2 sm:px-3.5 sm:py-1 sm:text-xs">
                        <span aria-hidden="true">✦</span>
                        <span>{cat.label}</span>
                        <span aria-hidden="true">✦</span>
                      </div>
                      <h2 className="mt-2.5 flex flex-wrap items-center gap-2 text-lg font-bold text-[var(--ink)] sm:mt-3 sm:gap-3 sm:text-2xl">
                        <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--navy-100)] text-[var(--navy)] sm:h-10 sm:w-10">
                          <CatIcon className="h-4 w-4 sm:h-5 sm:w-5" aria-hidden="true" />
                        </span>
                        <span>{cat.label}</span>
                        <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[var(--red-700)] shadow-2xs">
                          {services.length} Services
                        </span>
                      </h2>
                      <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[var(--text)] sm:text-sm">
                        {cat.intro}
                      </p>
                    </div>

                    {/* Manifest-backed responsive category poster */}
                    <div className="relative aspect-[3/4] w-[72px] shrink-0 overflow-hidden rounded-xl border border-[var(--border)] bg-white shadow-xs min-[420px]:w-24 sm:w-32">
                      <ServiceImage
                        src={cat.image}
                        alt={cat.imageAlt}
                        categoryKey={cat.key}
                        eager={catIdx === 0}
                        sizes="(max-width: 420px) 72px, (max-width: 640px) 96px, 128px"
                        className="p-0.5"
                      />
                    </div>
                  </div>
                </MotionReveal>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {services.map((svc, idx) => {
                    const globalIdx = runningCardIndex++;
                    const hideOnMobile =
                      canBatchMobile && globalIdx >= MOBILE_INITIAL_BATCH;

                    return (
                      <MotionReveal
                        key={svc.id}
                        delayMs={(idx % 3) * 45}
                        className={`h-full ${
                          hideOnMobile ? "hidden sm:block" : ""
                        }`}
                      >
                        <ServiceCard
                          service={svc}
                          eager={catIdx === 0 && idx < 3}
                        />
                      </MotionReveal>
                    );
                  })}
                </div>
              </section>
            );
          })}

          {canBatchMobile && (
            <div className="pt-2 text-center sm:hidden">
              <button
                type="button"
                onClick={() => setShowAllMobile(true)}
                className="btn-press inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--navy)] bg-white px-7 py-3 text-sm font-semibold text-[var(--navy)] shadow-xs hover:bg-[var(--navy)] hover:text-white"
              >
                <span>
                  Show More ({SERVICES.length - MOBILE_INITIAL_BATCH} Remaining)
                </span>
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
