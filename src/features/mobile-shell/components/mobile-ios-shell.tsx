"use client";

import * as React from "react";
import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import {
  BatteryFull,
  Moon,
  ScrollText,
  Search,
  Signal,
  Sun,
  Wifi,
} from "lucide-react";
import { ShowreelWidget } from "@/components/ui/showreel-widget";
import { useWindowStore } from "@/features/window-manager";
import { IosSpringSheet } from "@/features/mobile-shell/components/ios-spring-sheet";
import {
  MobileAppContent,
  type MobileAppId,
} from "@/features/mobile-shell/components/mobile-app-views";

const subscribeNoop = () => () => {};

const TIME_FORMATTER = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: false,
});

let cachedTime = "";

function getMobileTimeNow() {
  return TIME_FORMATTER.format(new Date());
}

function subscribeMobileClock(onChange: () => void) {
  cachedTime = getMobileTimeNow();
  const id = window.setInterval(() => {
    const next = getMobileTimeNow();
    if (next !== cachedTime) {
      cachedTime = next;
      onChange();
    }
  }, 15_000);
  return () => window.clearInterval(id);
}

function getMobileClockSnapshot() {
  if (!cachedTime) cachedTime = getMobileTimeNow();
  return cachedTime;
}

const APP_TITLES: Record<MobileAppId, string> = {
  projects: "Projects",
  about: "About Me",
  skills: "Tech Stack",
  photos: "All Photos",
  blogs: "Developer Blog",
  resume: "Resume.pdf",
  contact: "Contact Me",
};

interface HomeGridApp {
  id: MobileAppId;
  label: string;
  icon: string;
}

const HOME_GRID_APPS: readonly HomeGridApp[] = [
  { id: "resume", label: "Resume", icon: "/assets/apps/pdf.png" },
  { id: "projects", label: "Projects", icon: "/assets/apps/folder.png" },
  { id: "about", label: "About Me", icon: "/assets/apps/txt.png" },
  { id: "skills", label: "Skills", icon: "/assets/apps/terminal.png" },
  { id: "blogs", label: "Articles", icon: "/assets/apps/safari.png" },
  { id: "photos", label: "Gallery", icon: "/assets/apps/photos.png" },
  { id: "contact", label: "Contact", icon: "/assets/apps/contact.png" },
];

const IOS_DOCK_APPS: readonly HomeGridApp[] = [
  { id: "projects", label: "Projects", icon: "/assets/apps/finder.png" },
  { id: "blogs", label: "Articles", icon: "/assets/apps/safari.png" },
  { id: "photos", label: "Photos", icon: "/assets/apps/photos.png" },
  { id: "contact", label: "Contact", icon: "/assets/apps/contact.png" },
];

/**
 * Adaptive <768px Mobile iOS Shell matching Figma iPhone frames (402x874):
 * 54px status bar, 4-column squircle app grid, Search pill, 83px frosted Dock,
 * and interruptible iOS Spring Sheet for all 7 portfolio apps.
 */
export function MobileIosShell() {
  const [activeApp, setActiveApp] = useState<MobileAppId | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const setViewMode = useWindowStore((s) => s.setViewMode);

  const mounted = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
  const timeLabel = useSyncExternalStore(
    subscribeMobileClock,
    getMobileClockSnapshot,
    () => "9:41"
  );

  const isDark = mounted ? (resolvedTheme ?? "dark") === "dark" : true;

  return (
    <div className="relative z-10 flex h-dvh w-dvw flex-col justify-between overflow-hidden px-5 pb-5 select-none">
      {/* Top 54px iOS Status Bar */}
      <header className="text-text-primary flex h-[54px] shrink-0 items-center justify-between pt-1">
        <time className="w-16 text-sm font-semibold tabular-nums">
          {timeLabel}
        </time>

        <div
          aria-hidden="true"
          className="bg-canvas border-glass-border h-6 w-24 rounded-full border"
        />

        <div
          className="flex w-16 items-center justify-end gap-1.5"
          aria-hidden="true"
        >
          <Signal className="size-3.5" />
          <Wifi className="size-3.5" />
          <BatteryFull className="size-4" />
        </div>
      </header>

      {/* Main iOS Home Grid + Greeting */}
      <div className="flex flex-1 flex-col justify-between py-3">
        <ShowreelWidget variant="mobile" className="mb-3 shrink-0" />

        <div className="grid grid-cols-4 gap-x-4 gap-y-4">
          {HOME_GRID_APPS.map((app) => (
            <button
              key={app.id}
              type="button"
              onClick={() => setActiveApp(app.id)}
              className="focus-visible:outline-ring flex flex-col items-center gap-1.5 rounded-2xl focus-visible:outline-2 active:scale-95"
            >
              <span className="border-glass-highlight bg-window/70 shadow-window flex size-[60px] items-center justify-center rounded-[18px] border p-2 backdrop-blur-xl">
                <Image
                  src={app.icon}
                  alt=""
                  width={44}
                  height={44}
                  className="h-auto max-h-11 w-auto max-w-11 object-contain"
                />
              </span>
              <span className="text-text-primary text-[11px] font-medium">
                {app.label}
              </span>
            </button>
          ))}

          {/* Theme Toggle Squircle */}
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} appearance`}
            className="focus-visible:outline-ring flex flex-col items-center gap-1.5 rounded-2xl focus-visible:outline-2 active:scale-95"
          >
            <span className="border-glass-highlight bg-window/70 text-os-accent shadow-window flex size-[60px] items-center justify-center rounded-[18px] border backdrop-blur-xl">
              {isDark ? (
                <Sun className="size-7" aria-hidden="true" />
              ) : (
                <Moon className="size-7" aria-hidden="true" />
              )}
            </span>
            <span className="text-text-primary text-[11px] font-medium">
              {isDark ? "Light" : "Dark"}
            </span>
          </button>
        </div>

        {/* Center Editorial Identity Watermark */}
        <div className="pointer-events-none my-auto py-4 text-center">
          <p className="text-text-primary/80 text-sm font-light">
            Muhammad Awais Latif
          </p>
          <p className="font-display text-text-primary text-5xl leading-none italic">
            portfolio.
          </p>
        </div>

        {/* Floating iOS Search + Editorial Mode Pills */}
        <div className="flex items-center justify-center gap-2 pb-3">
          <button
            type="button"
            onClick={() => setActiveApp("projects")}
            className="border-glass-border bg-dock text-text-primary shadow-window focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-xl focus-visible:outline-2 active:scale-95"
          >
            <Search className="size-3.5" aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("editorial")}
            className="border-glass-border bg-dock text-text-primary shadow-window focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium backdrop-blur-xl focus-visible:outline-2 active:scale-95"
          >
            <ScrollText className="size-3.5" aria-hidden="true" />
            <span>Editorial</span>
          </button>
        </div>
      </div>

      {/* Bottom 83px Frosted iOS Dock */}
      <nav
        aria-label="iOS Dock"
        className="border-glass-highlight bg-dock shadow-dock flex h-[83px] shrink-0 items-center justify-around rounded-[28px] border px-3 backdrop-blur-2xl"
      >
        {IOS_DOCK_APPS.map((app) => (
          <button
            key={app.id}
            type="button"
            onClick={() => setActiveApp(app.id)}
            aria-label={`Open ${app.label}`}
            className="focus-visible:outline-ring flex size-[58px] items-center justify-center rounded-[18px] transition-transform focus-visible:outline-2 active:scale-92"
          >
            <Image
              src={app.icon}
              alt={app.label}
              width={52}
              height={52}
              className="h-auto max-h-[52px] w-auto max-w-[52px] object-contain drop-shadow-md"
            />
          </button>
        ))}
      </nav>

      {/* Interruptible iOS Spring Sheet */}
      <IosSpringSheet
        open={activeApp !== null}
        title={activeApp ? APP_TITLES[activeApp] : ""}
        onClose={() => setActiveApp(null)}
      >
        {activeApp ? <MobileAppContent appId={activeApp} /> : null}
      </IosSpringSheet>
    </div>
  );
}
