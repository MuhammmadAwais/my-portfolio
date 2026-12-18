"use client";

import * as React from "react";
import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { Moon, ScrollText, Search, Sun } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { useWindowStore } from "@/features/window-manager";
import { IosSpringSheet } from "@/features/mobile-shell/components/ios-spring-sheet";
import {
  IosAppIcon,
  IosStatusBar,
} from "@/features/mobile-shell/components/ios-ui";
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

const DATE_FORMATTER = new Intl.DateTimeFormat("en-US", {
  weekday: "short",
  day: "numeric",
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

function getCalendarSnapshot() {
  const parts = DATE_FORMATTER.formatToParts(new Date());
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const day = parts.find((p) => p.type === "day")?.value ?? "10";
  return `${weekday.toUpperCase()}|${day}`;
}

const APP_TITLES: Record<MobileAppId, string> = {
  projects: "Work",
  about: "About Me",
  skills: "Tech Stack",
  photos: "All Photos",
  blogs: "Safari",
  resume: "Resume",
  contact: "Contact Me",
};

type HomeAction =
  | { kind: "app"; app: MobileAppId }
  | { kind: "link"; href: string }
  | { kind: "showreel" };

interface HomeGridApp {
  key: string;
  label: string;
  icon: string;
  action: HomeAction;
}

const HOME_GRID_APPS: readonly HomeGridApp[] = [
  {
    key: "resume",
    label: "Resume",
    icon: "/assets/ios/notes.svg",
    action: { kind: "app", app: "resume" },
  },
  {
    key: "calendar",
    label: "Calendar",
    icon: "",
    action: { kind: "app", app: "contact" },
  },
  {
    key: "mail",
    label: "Mail",
    icon: "/assets/ios/mail.svg",
    action: { kind: "link", href: `mailto:${SITE_CONFIG.email}` },
  },
  {
    key: "clock",
    label: "About",
    icon: "/assets/ios/clock.svg",
    action: { kind: "app", app: "about" },
  },
  {
    key: "messages",
    label: "WhatsApp",
    icon: "/assets/ios/messages.svg",
    action: { kind: "link", href: SITE_CONFIG.whatsapp },
  },
  {
    key: "music",
    label: "Showreel",
    icon: "/assets/ios/music.svg",
    action: { kind: "showreel" },
  },
  {
    key: "settings",
    label: "Skills",
    icon: "/assets/ios/settings.svg",
    action: { kind: "app", app: "skills" },
  },
  {
    key: "facetime",
    label: "LinkedIn",
    icon: "/assets/ios/facetime.svg",
    action: { kind: "link", href: SITE_CONFIG.linkedin },
  },
];

interface DockApp {
  app: MobileAppId;
  label: string;
  icon: string;
}

const IOS_DOCK_APPS: readonly DockApp[] = [
  { app: "projects", label: "Work", icon: "/assets/ios/files.svg" },
  { app: "blogs", label: "Articles", icon: "/assets/ios/safari.svg" },
  { app: "photos", label: "Photos", icon: "/assets/ios/photos.svg" },
  { app: "contact", label: "Contact", icon: "/assets/ios/contacts.svg" },
];

/**
 * Adaptive <768px Mobile iOS Shell matching the Figma iPhone frames (402×874):
 * pink/teal Home wallpaper, 54px status bar with Dynamic Island, 4-column
 * 60px squircle icon grid (Notes/Calendar/Mail/Clock/Messages/Music/Settings/
 * FaceTime), floating Search pill, frosted dock (Files/Safari/Photos/Contacts),
 * and full-screen iOS push pages for every portfolio app.
 */
export function MobileIosShell() {
  const [activeApp, setActiveApp] = useState<MobileAppId | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const setViewMode = useWindowStore((s) => s.setViewMode);
  const openShowreel = useWindowStore((s) => s.openShowreel);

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
  const calendarParts = useSyncExternalStore(
    subscribeNoop,
    getCalendarSnapshot,
    () => "MON|10"
  );
  const [weekday, day] = calendarParts.split("|");

  const isDark = mounted ? (resolvedTheme ?? "dark") === "dark" : true;

  const runAction = (action: HomeAction) => {
    if (action.kind === "app") setActiveApp(action.app);
    else if (action.kind === "showreel") openShowreel();
    else if (action.href.startsWith("mailto:"))
      window.open(action.href, "_self");
    else window.open(action.href, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="relative z-10 flex h-dvh w-dvw flex-col overflow-hidden select-none">
      {/* Figma Home wallpaper */}
      <Image
        src="/assets/ios/home-wallpaper.svg"
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none -z-10 object-cover"
      />

      <IosStatusBar time={timeLabel} className="ios-status-ink" />

      {/* 4-column 60px squircle icon grid */}
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="grid grid-cols-4 justify-items-center gap-y-[22px] px-[19px] pt-[44px]">
          {HOME_GRID_APPS.map((app) => (
            <button
              key={app.key}
              type="button"
              onClick={() => runAction(app.action)}
              className="focus-visible:outline-ring flex w-[72px] flex-col items-center gap-[6px] rounded-2xl focus-visible:outline-2 active:scale-95 active:opacity-80"
            >
              {app.key === "calendar" ? (
                <span
                  className="relative flex size-[60px] shrink-0 flex-col items-center overflow-hidden bg-white"
                  style={{ borderRadius: 13.4 }}
                >
                  <span className="text-os-danger mt-[7px] text-[11px] leading-[11px] font-semibold tracking-wide">
                    {weekday}
                  </span>
                  <span className="ios-calendar-day -mt-px text-[38px] leading-[40px] font-light">
                    {day}
                  </span>
                </span>
              ) : (
                <IosAppIcon src={app.icon} />
              )}
              <span className="ios-icon-label">{app.label}</span>
            </button>
          ))}
        </div>

        {/* Floating Search pill + utility glass buttons */}
        <div className="flex items-center justify-center gap-2 pb-[14px]">
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} appearance`}
            className="ios-round-glass focus-visible:outline-ring flex size-[30px] items-center justify-center rounded-full focus-visible:outline-2 active:scale-95"
          >
            {isDark ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveApp("projects")}
            className="ios-search-pill focus-visible:outline-ring inline-flex h-[30px] items-center gap-1.5 rounded-full px-4 text-[12px] leading-4 font-medium focus-visible:outline-2 active:scale-95"
          >
            <Search className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("editorial")}
            aria-label="Open Editorial mode"
            className="ios-round-glass focus-visible:outline-ring flex size-[30px] items-center justify-center rounded-full focus-visible:outline-2 active:scale-95"
          >
            <ScrollText className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Frosted iOS Dock (Files / Safari / Photos / Contacts) */}
      <nav
        aria-label="iOS Dock"
        className="ios-dock-glass mx-[12px] mb-[10px] flex h-[83px] shrink-0 items-center justify-around rounded-[34px] px-3"
      >
        {IOS_DOCK_APPS.map((app) => (
          <button
            key={app.app}
            type="button"
            onClick={() => setActiveApp(app.app)}
            aria-label={`Open ${app.label}`}
            className="focus-visible:outline-ring rounded-[14px] transition-transform focus-visible:outline-2 active:scale-90"
          >
            <IosAppIcon src={app.icon} />
          </button>
        ))}
      </nav>

      {/* Full-screen iOS push page */}
      <IosSpringSheet
        open={activeApp !== null}
        title={activeApp ? APP_TITLES[activeApp] : ""}
        time={timeLabel}
        onClose={() => setActiveApp(null)}
      >
        {activeApp ? (
          <MobileAppContent
            appId={activeApp}
            onClose={() => setActiveApp(null)}
          />
        ) : null}
      </IosSpringSheet>
    </div>
  );
}
