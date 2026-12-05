"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "motion/react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/content";
import { useQuoteModal } from "./QuoteModalContext";

export function Navbar() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const lastScrollY = useRef(0);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const hamburgerBtnRef = useRef<HTMLButtonElement | null>(null);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    if (mobileOpen) {
      setMobileOpen(false);
    }
  }

  useEffect(() => {
    const syncOffsetVar = (isHidden: boolean) => {
      document.documentElement.style.setProperty(
        "--nav-offset",
        isHidden ? "0px" : "80px",
      );
    };

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 14);

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const focusInside = headerRef.current?.contains(document.activeElement);

      if (reduced || mobileOpen || focusInside || y <= 140) {
        setHidden(false);
        syncOffsetVar(false);
      } else {
        const delta = y - lastScrollY.current;
        if (delta > 8) {
          setHidden(true);
          syncOffsetVar(true);
        } else if (delta < -6) {
          setHidden(false);
          syncOffsetVar(false);
        }
      }
      lastScrollY.current = y;
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.documentElement.style.setProperty("--nav-offset", "80px");
    };
  }, [mobileOpen]);

  // Body scroll lock, Esc close, and focus trap inside mobile drawer
  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        hamburgerBtnRef.current?.focus();
        return;
      }

      if (event.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 w-full transition-transform duration-300 ease-out ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${scrolled ? "py-2 px-2 sm:px-4" : ""}`}
      >
        <div
          className={`mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-2 px-3 transition-all duration-300 sm:h-[72px] sm:gap-4 sm:px-6 ${
            scrolled
              ? "rounded-full border border-[var(--border)] bg-white/92 shadow-lg shadow-emerald-950/5 backdrop-blur-md lg:px-7"
              : "bg-transparent lg:px-8"
          }`}
        >
          {/* Left: Logo */}
          <Link
            href="/"
            className="inline-flex shrink-0 cursor-pointer items-center rounded-lg focus-visible:outline-2"
            aria-label="KarrierXcel Home"
          >
            <Image
              src={SITE_CONFIG.logo.src}
              alt={SITE_CONFIG.logo.alt}
              width={SITE_CONFIG.logo.width}
              height={SITE_CONFIG.logo.height}
              sizes="64px"
              loading="eager"
              fetchPriority="high"
              className="h-9 w-auto sm:h-12"
            />
          </Link>

          {/* Center: Navigation Links */}
          <nav aria-label="Primary Navigation" className="hidden md:flex">
            <ul className="flex items-center gap-1 lg:gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`link-underline-slide relative inline-flex cursor-pointer items-center rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors duration-200 ${
                        isActive
                          ? "text-[var(--red-700)]"
                          : "text-[var(--ink)] hover:bg-[var(--ivory)] hover:text-[var(--red-700)]"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <m.span
                          layoutId="navbar-active-underline"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 30,
                          }}
                          className="absolute bottom-1 left-3 right-3 h-[2.5px] rounded-full bg-[var(--red-600)]"
                          aria-hidden="true"
                        />
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Phone + CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={SITE_CONFIG.contact.phoneHref}
              className="hidden cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-sm font-semibold text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--green-100)] hover:text-[var(--green-700)] lg:inline-flex"
            >
              <Phone
                className="h-4 w-4 text-[var(--green-700)]"
                aria-hidden="true"
              />
              <span>{SITE_CONFIG.contact.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => openQuoteModal()}
              aria-label="Get Free Quote"
              className="group btn-3d-red btn-shimmer inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-white sm:min-h-[44px] sm:gap-2 sm:px-5 sm:py-2 sm:text-sm"
            >
              <span className="whitespace-nowrap">Get Free Quote</span>
              <span
                aria-hidden="true"
                className="hidden h-5 w-5 items-center justify-center rounded-full bg-white/20 text-white transition-transform duration-200 group-hover:rotate-45 sm:inline-flex"
              >
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              ref={hamburgerBtnRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] bg-white/80 text-[var(--ink)] transition-colors duration-200 hover:border-[var(--red-600)] hover:bg-[var(--red-100)] md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer rendered outside backdrop-blur header so fixed positioning spans the full viewport */}
      <AnimatePresence>
        {mobileOpen && (
          <m.div
            key="mobile-nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-xs md:hidden"
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setMobileOpen(false);
                hamburgerBtnRef.current?.focus();
              }
            }}
          >
            <m.div
              ref={drawerRef}
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-white p-6 shadow-2xl"
            >
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <Image
                    src={SITE_CONFIG.logo.src}
                    alt={SITE_CONFIG.brandName}
                    width={SITE_CONFIG.logo.width}
                    height={SITE_CONFIG.logo.height}
                    sizes="64px"
                    className="h-10 w-auto"
                  />
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      hamburgerBtnRef.current?.focus();
                    }}
                    aria-label="Close navigation menu"
                    className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--red-600)] hover:bg-[var(--red-100)] hover:text-[var(--red-700)]"
                  >
                    <X className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>

                <nav aria-label="Mobile Primary Navigation">
                  <ul className="space-y-2">
                    {NAV_ITEMS.map((item) => {
                      const isActive =
                        item.href === "/"
                          ? pathname === "/"
                          : pathname.startsWith(item.href);

                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            aria-current={isActive ? "page" : undefined}
                            className={`flex min-h-[48px] cursor-pointer items-center rounded-xl px-4 py-3 text-base font-semibold transition-colors duration-200 ${
                              isActive
                                ? "bg-[var(--red-100)] text-[var(--red-700)]"
                                : "text-[var(--ink)] hover:bg-[var(--ivory)] hover:text-[var(--red-700)]"
                            }`}
                          >
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>

              <div className="space-y-3 border-t border-[var(--border)] pt-5">
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--ink)] transition-colors duration-200 hover:border-[var(--navy)] hover:bg-[var(--navy-100)]"
                >
                  <Phone
                    className="h-4 w-4 text-[var(--red-600)]"
                    aria-hidden="true"
                  />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openQuoteModal();
                  }}
                  className="btn-press flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[var(--red-600)] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--red-700)]"
                >
                  Get Free Quote
                </button>
              </div>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
