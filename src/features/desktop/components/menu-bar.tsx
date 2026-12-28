"use client";

import * as React from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";
import { NAV_LINKS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { useWindowStore } from "@/features/window-manager";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { AppWindowId } from "@/types";

const DynamicControlCenter = dynamic(
  () =>
    import("@/features/desktop/components/control-center").then(
      (m) => m.ControlCenter
    ),
  { ssr: false }
);

const APP_LABEL_MAP: Record<AppWindowId, string> = {
  finder: "Finder",
  safari: "Safari",
  photos: "Photos",
  contact: "Contact",
  terminal: "Terminal",
  resume: "Resume",
  about: "About Me",
  txtfile: "Notes",
  imgfile: "Quick Look",
  casestudy: "Case Study",
};

const CLOCK_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
});

let cachedClockString = "";

function formatNow(): string {
  return CLOCK_FORMATTER.format(new Date()).replace(",", "");
}

function subscribeClock(onStoreChange: () => void) {
  let timerId: number | null = null;

  const syncAndSchedule = () => {
    const next = formatNow();
    if (next !== cachedClockString) {
      cachedClockString = next;
      onStoreChange();
    }
    if (document.hidden) return;
    const msUntilNextMinute = 60_000 - (Date.now() % 60_000) + 50;
    timerId = window.setTimeout(syncAndSchedule, msUntilNextMinute);
  };

  const handleVisibilityChange = () => {
    if (timerId !== null) {
      window.clearTimeout(timerId);
      timerId = null;
    }
    if (!document.hidden) {
      syncAndSchedule();
    }
  };

  cachedClockString = formatNow();
  if (!document.hidden) {
    const msUntilNextMinute = 60_000 - (Date.now() % 60_000) + 50;
    timerId = window.setTimeout(syncAndSchedule, msUntilNextMinute);
  }
  document.addEventListener("visibilitychange", handleVisibilityChange);

  return () => {
    if (timerId !== null) window.clearTimeout(timerId);
    document.removeEventListener("visibilitychange", handleVisibilityChange);
  };
}

function getClockSnapshot(): string {
  if (!cachedClockString) {
    cachedClockString = formatNow();
  }
  return cachedClockString;
}

function getServerClockSnapshot(): string {
  return "";
}

/**
 * Fixed 36px macOS Sonoma/Sequoia MenuBar with Apple brand anchor,
 * active app label, quick nav triggers, view mode pill, Control Center, and live clock.
 */
export function MenuBar() {
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [controlCenterMounted, setControlCenterMounted] = useState(false);
  const [appleMenuOpen, setAppleMenuOpen] = useState(false);
  const [aboutModalOpen, setAboutModalOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const appleTriggerRef = useRef<HTMLButtonElement>(null);
  const appleMenuRef = useRef<HTMLDivElement>(null);

  const activeWindowId = useWindowStore((s) => s.activeWindowId);
  const openWindow = useWindowStore((s) => s.openWindow);
  const openSpotlight = useWindowStore((s) => s.openSpotlight);

  useEffect(() => {
    if (!appleMenuOpen && !aboutModalOpen) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target || !appleMenuOpen) return;
      if (appleMenuRef.current?.contains(target)) return;
      if (appleTriggerRef.current?.contains(target)) return;
      setAppleMenuOpen(false);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (aboutModalOpen) {
        e.stopPropagation();
        setAboutModalOpen(false);
        return;
      }
      if (appleMenuOpen) {
        e.stopPropagation();
        setAppleMenuOpen(false);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown, true);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown, true);
    };
  }, [appleMenuOpen, aboutModalOpen]);

  const clockLabel = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getServerClockSnapshot
  );

  const activeAppLabel = activeWindowId
    ? APP_LABEL_MAP[activeWindowId]
    : "Awais's Portfolio";

  return (
    <>
      <header className="macos-menubar-vibrancy border-divider bg-menubar text-text-primary fixed inset-x-0 top-0 z-[940] flex h-9 items-center justify-between border-b px-3.5 text-[13px] backdrop-blur-2xl backdrop-saturate-200 select-none">
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <button
            ref={appleTriggerRef}
            type="button"
            onClick={() => {
              setControlCenterOpen(false);
              setAppleMenuOpen((prev) => !prev);
            }}
            aria-label="Open Portfolio Menu"
            aria-expanded={appleMenuOpen}
            className={cn(
              "focus-visible:outline-ring flex size-7 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-2",
              appleMenuOpen
                ? "bg-surface-elevated/80"
                : "hover:bg-surface-elevated/60"
            )}
          >
            <Image
              src="/assets/icons/apple-logo.svg"
              alt=""
              width={13}
              height={16}
              loading="eager"
              className="h-4 w-auto dark:invert"
            />
          </button>

          <button
            type="button"
            onClick={() => openWindow(activeWindowId ?? "finder")}
            className="hover:bg-surface-elevated/60 focus-visible:outline-ring truncate rounded-md px-2 py-1 font-semibold tracking-[-0.01em] transition-colors focus-visible:outline-2"
          >
            {activeAppLabel}
          </button>

          <nav
            aria-label="Primary portfolio shortcuts"
            className="hidden items-center gap-0.5 sm:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeWindowId === item.windowId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => openWindow(item.windowId)}
                  className={cn(
                    "focus-visible:outline-ring rounded-md px-2.5 py-1 text-[13px] font-medium transition-colors focus-visible:outline-2",
                    isActive
                      ? "bg-surface-elevated/70 text-text-primary"
                      : "text-text-primary/80 hover:bg-surface-elevated/55 hover:text-text-primary"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <Link
            href="/"
            onClick={() =>
              trackEvent("mode_switched", {
                from: "os",
                to: "editorial",
                surface: "menu_bar",
              })
            }
            className="border-glass-border bg-surface-elevated/55 text-text-primary hover:border-glass-highlight focus-visible:outline-ring rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-2"
          >
            Portfolio
          </Link>

          <span
            className="hidden items-center px-1 opacity-85 sm:inline-flex"
            aria-hidden="true"
          >
            <Image
              src="/assets/icons/wifi.svg"
              alt=""
              width={16}
              height={11}
              loading="eager"
              className="h-3 w-auto dark:invert"
            />
          </span>

          <button
            type="button"
            onClick={openSpotlight}
            aria-label="Open Spotlight Search (Cmd+K)"
            className="hover:bg-surface-elevated/60 focus-visible:outline-ring flex size-7 items-center justify-center rounded-md transition-colors focus-visible:outline-2"
          >
            <Image
              src="/assets/icons/search.svg"
              alt=""
              width={14}
              height={13}
              loading="eager"
              className="h-3.5 w-auto opacity-90 dark:invert"
            />
          </button>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => {
              setControlCenterMounted(true);
              setControlCenterOpen((prev) => !prev);
            }}
            aria-label="Toggle Control Center"
            aria-expanded={controlCenterOpen}
            className={cn(
              "focus-visible:outline-ring flex size-7 items-center justify-center rounded-md transition-colors focus-visible:outline-2",
              controlCenterOpen
                ? "bg-surface-elevated/80"
                : "hover:bg-surface-elevated/60"
            )}
          >
            <Image
              src="/assets/icons/mode.svg"
              alt=""
              width={14}
              height={13}
              loading="eager"
              className="h-3.5 w-auto opacity-90 dark:invert"
            />
          </button>

          <time
            aria-live="off"
            className="text-text-primary/90 min-w-28 text-right text-[12.5px] font-medium tabular-nums"
          >
            {clockLabel}
          </time>
        </div>
      </header>

      {controlCenterMounted ? (
        <DynamicControlCenter
          open={controlCenterOpen}
          onClose={() => setControlCenterOpen(false)}
          triggerRef={triggerRef}
        />
      ) : null}

      {/* Apple Menu Dropdown */}
      {appleMenuOpen ? (
        <div
          ref={appleMenuRef}
          role="menu"
          aria-label="Portfolio Menu"
          className="border-glass-highlight bg-window text-text-primary shadow-window-focused fixed top-11 left-3 z-[950] w-60 rounded-2xl border p-1.5 text-xs backdrop-blur-2xl"
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setAppleMenuOpen(false);
              setAboutModalOpen(true);
            }}
            className="hover:bg-os-accent hover:text-os-accent-foreground focus-visible:outline-ring flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left font-medium transition-colors focus-visible:outline-2"
          >
            <span>About This Portfolio</span>
            <span className="font-mono text-[10px] opacity-75">
              v{SITE_CONFIG.version}
            </span>
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setAppleMenuOpen(false);
              openWindow("about");
            }}
            className="hover:bg-os-accent hover:text-os-accent-foreground focus-visible:outline-ring flex w-full items-center rounded-xl px-3 py-1.5 text-left transition-colors focus-visible:outline-2"
          >
            About Awais
          </button>

          <div className="bg-divider my-1 h-px" role="separator" />

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setAppleMenuOpen(false);
              openSpotlight();
            }}
            className="hover:bg-os-accent hover:text-os-accent-foreground focus-visible:outline-ring flex w-full items-center justify-between rounded-xl px-3 py-1.5 text-left transition-colors focus-visible:outline-2"
          >
            <span>Spotlight Search…</span>
            <span className="font-mono text-[10px] opacity-75">Cmd+K</span>
          </button>

          <Link
            href="/"
            role="menuitem"
            onClick={() => {
              setAppleMenuOpen(false);
              trackEvent("mode_switched", {
                from: "os",
                to: "editorial",
                surface: "menu_bar",
              });
            }}
            className="hover:bg-os-accent hover:text-os-accent-foreground focus-visible:outline-ring flex w-full items-center rounded-xl px-3 py-1.5 text-left transition-colors focus-visible:outline-2"
          >
            Switch to Portfolio
          </Link>

          <div className="bg-divider my-1 h-px" role="separator" />

          <Link
            href="/privacy"
            role="menuitem"
            onClick={() => setAppleMenuOpen(false)}
            className="hover:bg-os-accent hover:text-os-accent-foreground focus-visible:outline-ring flex w-full items-center rounded-xl px-3 py-1.5 transition-colors focus-visible:outline-2"
          >
            Privacy Policy
          </Link>

          <Link
            href="/terms"
            role="menuitem"
            onClick={() => setAppleMenuOpen(false)}
            className="hover:bg-os-accent hover:text-os-accent-foreground focus-visible:outline-ring flex w-full items-center rounded-xl px-3 py-1.5 transition-colors focus-visible:outline-2"
          >
            Terms &amp; Proprietary License
          </Link>
        </div>
      ) : null}

      {/* About This Portfolio System Modal */}
      {aboutModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="About This Portfolio"
          onClick={() => setAboutModalOpen(false)}
          className="fixed inset-0 z-[980] flex items-center justify-center bg-transparent p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="macos-popover-vibrancy border-glass-border bg-surface/90 dark:bg-window/88 text-text-primary shadow-window-focused w-full max-w-sm rounded-2xl border p-6 text-center backdrop-blur-3xl backdrop-saturate-200"
          >
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setAboutModalOpen(false)}
                aria-label="Close About This Portfolio"
                className="text-text-muted hover:text-text-primary focus-visible:outline-ring rounded-full p-1 focus-visible:outline-2"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="border-glass-border bg-surface-elevated mx-auto flex size-14 items-center justify-center rounded-2xl border">
              <Image
                src="/assets/icons/apple-logo.svg"
                alt=""
                width={22}
                height={26}
                className="h-6 w-auto dark:invert"
              />
            </div>

            <h2 className="mt-3 text-base font-bold tracking-tight">
              Awais Portfolio OS
            </h2>
            <p className="text-text-muted font-mono text-xs">
              Version {SITE_CONFIG.version} · Next.js 16 + React 19
            </p>

            <div className="border-divider bg-surface-muted/65 text-text-secondary mt-4 space-y-1.5 rounded-xl border p-3 text-left text-xs">
              <p>
                <strong className="text-text-primary">Author:</strong>{" "}
                {SITE_CONFIG.name}
              </p>
              <p>
                <strong className="text-text-primary">Architecture:</strong>{" "}
                Tailwind v4 · Motion · R3F · Supabase
              </p>
              <p>
                <strong className="text-text-primary">License:</strong>{" "}
                Proprietary &amp; Confidential (2026)
              </p>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-xs">
              <Link
                href="/privacy"
                onClick={() => setAboutModalOpen(false)}
                className="text-os-accent font-medium hover:underline"
              >
                Privacy Policy
              </Link>
              <span className="text-text-muted">·</span>
              <Link
                href="/terms"
                onClick={() => setAboutModalOpen(false)}
                className="text-os-accent font-medium hover:underline"
              >
                Terms &amp; License
              </Link>
              <span className="text-text-muted">·</span>
              <Link
                href="/llms.txt"
                onClick={() => setAboutModalOpen(false)}
                className="text-os-accent font-medium hover:underline"
              >
                llms.txt
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
