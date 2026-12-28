"use client";

import * as React from "react";
import { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowUpRight, Menu, Monitor, X } from "lucide-react";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import type { MobileMenuNavItem } from "@/components/ui/fullscreen-mobile-menu";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SITE_CONFIG } from "@/config/site";
import { EDITORIAL_NAV_LINKS } from "@/features/editorial/data/editorial-data";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

const FullscreenMobileMenu = dynamic(
  () =>
    import("@/components/ui/fullscreen-mobile-menu").then(
      (mod) => mod.FullscreenMobileMenu
    ),
  { ssr: false }
);

export interface EditorialNavbarProps {
  onSwitchToOs: () => void;
  /** Prefix for hash links when navbar is mounted outside `/` (e.g. `/contact`, `/skills`). */
  sectionPrefix?: string;
  /** Optional scroll container ref when mounted inside a custom scroll region. */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

function DualArrowUpRight() {
  return (
    <span className="classic-arrow-swap" aria-hidden="true">
      <ArrowUpRight className="size-3.5" strokeWidth={2} />
      <ArrowUpRight className="size-3.5" strokeWidth={2} />
    </span>
  );
}

export function EditorialNavbar({
  onSwitchToOs,
  sectionPrefix = "",
  scrollContainerRef,
}: EditorialNavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const brandHref = sectionPrefix ? `${sectionPrefix}#home` : "#home";

  const resolvedNavItems = useMemo<readonly MobileMenuNavItem[]>(
    () =>
      EDITORIAL_NAV_LINKS.map((item) => ({
        id: String(item.id),
        label: item.name,
        href: item.href.startsWith("#")
          ? `${sectionPrefix}${item.href}`
          : item.href,
      })),
    [sectionPrefix]
  );

  useEffect(() => {
    const containerEl = scrollContainerRef?.current ?? null;

    const handleScroll = () => {
      const containerTop = containerEl ? containerEl.scrollTop : 0;
      const windowTop = typeof window !== "undefined" ? window.scrollY : 0;
      setIsScrolled(containerTop > 18 || windowTop > 18);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    containerEl?.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      containerEl?.removeEventListener("scroll", handleScroll);
    };
  }, [scrollContainerRef]);

  const elevated = isScrolled && !isOpen;

  return (
    <>
      <header
        className={cn(
          "fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300",
          isOpen
            ? "border-transparent bg-transparent py-6"
            : elevated
              ? "bg-editorial-overlay border-editorial-elevated/80 py-3.5 backdrop-blur-xl"
              : "border-transparent bg-transparent py-6"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 sm:px-10">
          {/* Left: Unobstructed AWAIS° Wordmark */}
          <div className="flex flex-1 items-center justify-start">
            {brandHref.startsWith("/") ? (
              <Link
                href={brandHref}
                onClick={() => setIsOpen(false)}
                aria-label="Awais — Home"
                className="focus-visible:outline-ring inline-flex items-center opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2"
              >
                <BrandWordmark size="md" priority />
              </Link>
            ) : (
              <a
                href={brandHref}
                onClick={() => setIsOpen(false)}
                aria-label="Awais — Home"
                className="focus-visible:outline-ring inline-flex items-center opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2"
              >
                <BrandWordmark size="md" priority />
              </a>
            )}
          </div>

          {/* Center: Mathematically Centered Portfolio Nav Links */}
          <nav
            className="hidden shrink-0 md:flex"
            aria-label="Portfolio navigation"
          >
            <ul className="relative z-20 flex flex-row items-center gap-7 lg:gap-9">
              {resolvedNavItems.map((item) => {
                const linkClass =
                  "unified-nav-link text-editorial-text-600 hover:text-editorial-text focus-visible:text-editorial-text focus-visible:outline-none";

                return (
                  <li key={item.id}>
                    {item.href.startsWith("/") ? (
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    ) : (
                      <a href={item.href} className={linkClass}>
                        {item.label}
                      </a>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Right: Minimal Theme Toggle + Ghost Secondary Action + Prominent Matte Petrol CTA */}
          <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2.5">
            <ThemeToggle
              variant="bare"
              className="text-editorial-text-600 hover:text-editorial-text hover:bg-editorial-elevated/60 h-9 w-9 rounded-full"
            />

            <button
              type="button"
              aria-label="Switch to Awais OS"
              onClick={() => {
                setIsOpen(false);
                trackEvent("mode_switched", {
                  from: "editorial",
                  to: "os",
                  surface: "navbar",
                });
                onSwitchToOs();
              }}
              className="text-editorial-text-600 hover:text-editorial-text hover:bg-editorial-elevated/60 focus-visible:outline-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <Monitor className="size-3.5" aria-hidden="true" />
              <span className="hidden lg:inline">Awais OS</span>
            </button>

            <Link
              href="/contact"
              onClick={() =>
                trackEvent("cta_clicked", {
                  cta: "lets_talk",
                  location: "editorial_navbar",
                  destination: "/contact",
                })
              }
              className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover focus-visible:outline-ring hidden items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold tracking-[-0.01em] focus-visible:outline-2 sm:inline-flex"
            >
              <span>Let&apos;s Talk</span>
              <DualArrowUpRight />
            </Link>

            <button
              type="button"
              onClick={() => setIsOpen((prev) => !prev)}
              className="text-editorial-text-700 hover:text-editorial-text hover:bg-editorial-elevated/60 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full transition-colors focus:outline-none md:hidden"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
            >
              {isOpen ? (
                <X className="size-5" aria-hidden="true" />
              ) : (
                <Menu className="size-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Classic Fullscreen Architectural Mobile Menu (loaded strictly when opened) */}
      {isOpen ? (
        <FullscreenMobileMenu
          isOpen={isOpen}
          onClose={() => setIsOpen(false)}
          items={resolvedNavItems}
          hideAtClass="md:hidden"
          surface="editorial"
          primaryAction={
            <Link
              href="/contact"
              onClick={() => {
                setIsOpen(false);
                trackEvent("cta_clicked", {
                  cta: "lets_talk",
                  location: "editorial_mobile_menu",
                  destination: "/contact",
                });
              }}
              className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold"
            >
              <span>Let&apos;s Talk</span>
              <DualArrowUpRight />
            </Link>
          }
          footer={
            <div className="flex flex-col items-center gap-2">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                onClick={() =>
                  trackEvent("outbound_link_clicked", {
                    target: "email",
                    location: "editorial_mobile_menu",
                  })
                }
                className="text-editorial-text-500 hover:text-editorial-text font-mono text-xs transition-colors"
              >
                {SITE_CONFIG.email}
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  trackEvent("mode_switched", {
                    from: "editorial",
                    to: "os",
                    surface: "mobile_menu",
                  });
                  onSwitchToOs();
                }}
                className="text-editorial-text-600 hover:text-editorial-accent-bright inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium transition-colors"
              >
                <Monitor className="size-3.5" aria-hidden="true" />
                <span>Switch to Awais OS</span>
              </button>
            </div>
          }
        />
      ) : null}
    </>
  );
}
