"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/content";
import { useQuoteModal } from "./QuoteModalContext";

export function Navbar() {
  const pathname = usePathname();
  const { openQuoteModal } = useQuoteModal();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Body scroll lock, Esc close, and focus trap inside mobile drawer
  useEffect(() => {
    if (!mobileOpen) {
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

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
        className={`sticky top-0 z-40 w-full border-b transition-all duration-200 ${
          scrolled
            ? "border-[var(--border)] bg-white/95 shadow-md backdrop-blur-md"
            : "border-transparent bg-white/95 backdrop-blur-sm"
        }`}
      >
      <div className="mx-auto flex h-20 max-w-[1240px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link
          href="/"
          className="inline-flex shrink-0 items-center rounded-lg focus-visible:outline-2"
          aria-label="KarrierXcel Home"
        >
          <Image
            src={SITE_CONFIG.logo.src}
            alt={SITE_CONFIG.logo.alt}
            width={SITE_CONFIG.logo.width}
            height={SITE_CONFIG.logo.height}
            priority
            className="h-11 w-auto sm:h-12"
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
                    className={`relative rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-[var(--bg-soft)] text-[var(--red-700)]"
                        : "text-[var(--ink)] hover:bg-[var(--bg-soft)] hover:text-[var(--red-700)]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Phone + CTA + Mobile Menu Button */}
        <div className="flex items-center gap-3">
          <a
            href={SITE_CONFIG.contact.phoneHref}
            className="hidden items-center gap-1.5 rounded-lg px-2.5 py-2 text-sm font-semibold text-[var(--ink)] transition hover:text-[var(--red-700)] lg:inline-flex"
          >
            <Phone
              className="h-4 w-4 text-[var(--red-600)]"
              aria-hidden="true"
            />
            <span>{SITE_CONFIG.contact.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => openQuoteModal()}
            className="hidden cursor-pointer items-center justify-center rounded-full bg-[var(--red-600)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-[var(--red-700)] hover:shadow-md sm:inline-flex"
          >
            Get Free Quote
          </button>

          <button
            ref={hamburgerBtnRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[var(--border)] text-[var(--ink)] transition hover:border-[var(--red-600)] hover:bg-[var(--bg-soft)] md:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </div>
      </header>

      {/* Mobile Drawer rendered outside backdrop-blur header so fixed positioning spans the full viewport */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 bg-gray-950/50 backdrop-blur-xs md:hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              setMobileOpen(false);
              hamburgerBtnRef.current?.focus();
            }
          }}
        >
          <div
            ref={drawerRef}
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="ml-auto flex h-full w-full max-w-xs flex-col justify-between bg-white p-6 shadow-2xl"
          >
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-[var(--border)] pb-4">
                <Image
                  src={SITE_CONFIG.logo.src}
                  alt={SITE_CONFIG.brandName}
                  width={SITE_CONFIG.logo.width}
                  height={SITE_CONFIG.logo.height}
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
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] text-[var(--ink)] transition hover:border-[var(--red-600)] hover:bg-[var(--bg-soft)] hover:text-[var(--red-700)]"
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
                          className={`block rounded-xl px-4 py-3 text-base font-semibold transition ${
                            isActive
                              ? "bg-[var(--bg-soft)] text-[var(--red-700)]"
                              : "text-[var(--ink)] hover:bg-[var(--bg-soft)] hover:text-[var(--red-700)]"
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
                className="flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--red-600)] hover:bg-[var(--bg-soft)]"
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
                className="w-full cursor-pointer rounded-full bg-[var(--red-600)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--red-700)]"
              >
                Get Free Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
