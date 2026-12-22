"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, Monitor, X } from "lucide-react";
import { BrandWordmark } from "@/components/ui/brand-wordmark";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { EDITORIAL_NAV_LINKS } from "@/features/editorial/data/editorial-data";
import { cn } from "@/lib/utils";

export interface EditorialNavbarProps {
  onSwitchToOs: () => void;
  /** Prefix for hash links when navbar is mounted outside `/editorial` (e.g. `/contact`). */
  sectionPrefix?: string;
  /** Optional scroll container ref when Editorial is mounted inside the `/` fixed overlay. */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

function NavItems({
  onClick,
  sectionPrefix = "",
  mobile = false,
}: {
  onClick?: () => void;
  sectionPrefix?: string;
  mobile?: boolean;
}) {
  return (
    <ul
      className={cn(
        "relative z-20 flex",
        mobile
          ? "flex-col items-stretch gap-1"
          : "flex-row items-center gap-6 lg:gap-8"
      )}
    >
      {EDITORIAL_NAV_LINKS.map((item) => {
        const resolvedHref = item.href.startsWith("#")
          ? `${sectionPrefix}${item.href}`
          : item.href;

        const linkClass = mobile
          ? "text-editorial-text-700 hover:text-editorial-accent-bright hover:bg-editorial-elevated/60 block rounded-xl px-4 py-2.5 text-base font-medium transition-colors"
          : "unified-nav-link text-editorial-text-600 hover:text-editorial-accent-bright focus-visible:text-editorial-accent-bright focus-visible:outline-none";

        return (
          <li key={item.id}>
            {resolvedHref.startsWith("/") ? (
              <Link href={resolvedHref} className={linkClass} onClick={onClick}>
                {item.name}
              </Link>
            ) : (
              <a href={resolvedHref} className={linkClass} onClick={onClick}>
                {item.name}
              </a>
            )}
          </li>
        );
      })}
    </ul>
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

  const elevated = isScrolled || isOpen;

  return (
    <header
      className={cn(
        "fixed top-0 right-0 left-0 z-50 border-b transition-all duration-300",
        elevated
          ? "bg-editorial-overlay border-editorial-elevated/80 py-3.5 backdrop-blur-xl"
          : "border-transparent bg-transparent py-6"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 sm:px-10">
        {/* Left: Identical AWAIS° Wordmark with Generous Breathing Room */}
        <div className="flex shrink-0 items-center pr-2">
          {brandHref.startsWith("/") ? (
            <Link
              href={brandHref}
              aria-label="Awais — Home"
              className="focus-visible:outline-ring inline-flex items-center opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2"
            >
              <BrandWordmark size="md" priority />
            </Link>
          ) : (
            <a
              href={brandHref}
              aria-label="Awais — Home"
              className="focus-visible:outline-ring inline-flex items-center opacity-95 transition-opacity hover:opacity-100 focus-visible:outline-2"
            >
              <BrandWordmark size="md" priority />
            </a>
          )}
        </div>

        {/* Center: Clear Navigation Links with Animated Accent Underline */}
        <nav className="hidden md:flex" aria-label="Editorial navigation">
          <NavItems sectionPrefix={sectionPrefix} />
        </nav>

        {/* Right: Theme Toggle + Secondary OS Switch + Prominent Primary CTA */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ThemeToggle
            variant="bare"
            className="text-editorial-text-600 hover:text-editorial-text hover:bg-editorial-elevated/65 h-9 w-9 rounded-full"
          />

          <button
            type="button"
            onClick={onSwitchToOs}
            className="border-editorial-elevated bg-editorial-surface/75 text-editorial-text hover:border-editorial-accent-bright/50 hover:text-editorial-accent-bright focus-visible:outline-ring inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold backdrop-blur-md transition-all focus-visible:outline-2"
          >
            <Monitor className="size-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">macOS Mode</span>
            <span className="lg:hidden">OS</span>
          </button>

          <Link
            href="/contact"
            className="unified-nav-cta bg-editorial-accent text-editorial-accent-foreground focus-visible:outline-ring hidden items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold hover:opacity-95 focus-visible:outline-2 sm:inline-flex"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="text-editorial-text-700 hover:text-editorial-text hover:bg-editorial-elevated/60 inline-flex h-9 w-9 items-center justify-center rounded-full transition-colors focus:outline-none md:hidden"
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

      {/* Mobile Navigation Drawer */}
      <div
        className={cn(
          "bg-editorial-surface/95 border-editorial-elevated overflow-hidden backdrop-blur-xl transition-all duration-300 ease-in-out md:hidden",
          isOpen ? "mt-3.5 max-h-96 border-t" : "max-h-0"
        )}
      >
        <nav
          className="flex flex-col gap-3 px-6 py-5"
          aria-label="Mobile editorial navigation"
        >
          <NavItems
            mobile
            sectionPrefix={sectionPrefix}
            onClick={() => setIsOpen(false)}
          />
          <Link
            href="/contact"
            onClick={() => setIsOpen(false)}
            className="unified-nav-cta bg-editorial-accent text-editorial-accent-foreground mt-1 inline-flex items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-sm font-semibold"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
