"use client";

import * as React from "react";
import { useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { NAV_LINKS } from "@/config/portfolio-data";
import { useWindowStore } from "@/features/window-manager";
import { ControlCenter } from "@/features/desktop/components/control-center";
import { cn } from "@/lib/utils";
import type { AppWindowId } from "@/types";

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
  cachedClockString = formatNow();
  const interval = window.setInterval(() => {
    const next = formatNow();
    if (next !== cachedClockString) {
      cachedClockString = next;
      onStoreChange();
    }
  }, 15_000);
  return () => window.clearInterval(interval);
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
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeWindowId = useWindowStore((s) => s.activeWindowId);
  const viewMode = useWindowStore((s) => s.viewMode);
  const openWindow = useWindowStore((s) => s.openWindow);
  const setViewMode = useWindowStore((s) => s.setViewMode);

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
      <header className="border-divider bg-menubar text-text-primary fixed inset-x-0 top-0 z-[940] flex h-9 items-center justify-between border-b px-3.5 text-[13px] backdrop-blur-xl select-none">
        <div className="flex min-w-0 items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => openWindow("about")}
            aria-label="About Muhammad Awais Latif"
            className="hover:bg-surface-elevated/60 focus-visible:outline-ring flex size-7 shrink-0 items-center justify-center rounded-md transition-colors focus-visible:outline-2"
          >
            <Image
              src="/assets/icons/apple-logo.svg"
              alt=""
              width={13}
              height={16}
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
          <button
            type="button"
            onClick={() => setViewMode(viewMode === "os" ? "editorial" : "os")}
            aria-pressed={viewMode === "editorial"}
            className="border-glass-border bg-surface-elevated/55 text-text-primary hover:border-glass-highlight focus-visible:outline-ring rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors focus-visible:outline-2"
          >
            {viewMode === "os" ? "Editorial" : "macOS"}
          </button>

          <span
            className="hidden items-center px-1 opacity-85 sm:inline-flex"
            aria-hidden="true"
          >
            <Image
              src="/assets/icons/wifi.svg"
              alt=""
              width={16}
              height={11}
              className="h-3 w-auto dark:invert"
            />
          </span>

          <button
            type="button"
            onClick={() =>
              openWindow("finder", {
                kind: "finder-location",
                location: "work",
              })
            }
            aria-label="Search Projects in Finder"
            className="hover:bg-surface-elevated/60 focus-visible:outline-ring flex size-7 items-center justify-center rounded-md transition-colors focus-visible:outline-2"
          >
            <Image
              src="/assets/icons/search.svg"
              alt=""
              width={14}
              height={13}
              className="size-3.5 opacity-90 dark:invert"
            />
          </button>

          <button
            ref={triggerRef}
            type="button"
            onClick={() => setControlCenterOpen((prev) => !prev)}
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
              className="size-3.5 opacity-90 dark:invert"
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

      <ControlCenter
        open={controlCenterOpen}
        onClose={() => setControlCenterOpen(false)}
        triggerRef={triggerRef}
      />
    </>
  );
}
