"use client";

import * as React from "react";
import { useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { Moon, ScrollText, Search, Sun } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import type { MobileWallpaperSelection } from "@/features/mobile-shell/components/ios-control-center";
import type {
  IosPhotoViewerPayload,
  IosTextViewerPayload,
} from "@/features/mobile-shell/components/ios-quick-look";
import type { IosSpotlightTarget } from "@/features/mobile-shell/components/ios-spotlight";
import {
  IosAppIcon,
  IosStatusBar,
} from "@/features/mobile-shell/components/ios-ui";
import type {
  ContactTab,
  MobileAppId,
} from "@/features/mobile-shell/components/mobile-app-views";
import { trackEvent } from "@/lib/analytics";

const DynamicIosSpringSheet = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-spring-sheet").then(
      (m) => m.IosSpringSheet
    ),
  { ssr: false }
);

const DynamicMobileAppContent = dynamic(
  () =>
    import("@/features/mobile-shell/components/mobile-app-views").then(
      (m) => m.MobileAppContent
    ),
  { ssr: false }
);

const DynamicIosControlCenter = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-control-center").then(
      (m) => m.IosControlCenter
    ),
  { ssr: false }
);

const DynamicIosSpotlight = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-spotlight").then(
      (m) => m.IosSpotlight
    ),
  { ssr: false }
);

const DynamicIosPhotoViewer = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-quick-look").then(
      (m) => m.IosPhotoViewer
    ),
  { ssr: false }
);

const DynamicIosTextViewer = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-quick-look").then(
      (m) => m.IosTextViewer
    ),
  { ssr: false }
);

const DynamicAndroidVideoPlayer = dynamic(
  () =>
    import("@/features/mobile-shell/components/android-video-player").then(
      (m) => m.AndroidVideoPlayer
    ),
  { ssr: false }
);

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
  let timerId: number | null = null;

  const syncAndSchedule = () => {
    const next = getMobileTimeNow();
    if (next !== cachedTime) {
      cachedTime = next;
      onChange();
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

  cachedTime = getMobileTimeNow();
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
  skills: "Skills & CLI",
  photos: "All Photos",
  safari: "Case Studies",
  resume: "Resume.pdf",
  contact: "Contact Me",
};

type HomeAction =
  | { kind: "app"; app: MobileAppId; contactTab?: ContactTab }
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
    action: { kind: "app", app: "contact", contactTab: "schedule" },
  },
  {
    key: "mail",
    label: "Mail",
    icon: "/assets/ios/mail.svg",
    action: { kind: "app", app: "contact", contactTab: "message" },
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
  { app: "safari", label: "Case Studies", icon: "/assets/ios/safari.svg" },
  { app: "photos", label: "Photos", icon: "/assets/ios/photos.svg" },
  { app: "contact", label: "Contact", icon: "/assets/ios/contacts.svg" },
];

/**
 * Lightweight <768px Mobile iOS Replica:
 * - Zero macOS/Desktop chunks, zero Motion/Zustand/portfolio-data in initial boot
 * - Relies on the Static SSR LCP wallpaper at `z-0` by default; dynamically loads
 *   Control Center, Spotlight, Showreel Player, Quick Look, and every iOS app view
 *   strictly when tapped.
 */
export function MobileIosShell() {
  const [activeApp, setActiveApp] = useState<MobileAppId | null>(null);
  const [sheetMounted, setSheetMounted] = useState(false);

  const [mobileWallpaper, setMobileWallpaper] =
    useState<MobileWallpaperSelection>({ id: "ios" });
  const [safariSlug, setSafariSlug] = useState<string | null>(null);
  const [safariKey, setSafariKey] = useState(0);
  const [contactTab, setContactTab] = useState<ContactTab>("message");
  const [contactKey, setContactKey] = useState(0);

  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [controlCenterMounted, setControlCenterMounted] = useState(false);

  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightMounted, setSpotlightMounted] = useState(false);

  const [videoPlayerOpen, setVideoPlayerOpen] = useState(false);
  const [videoPlayerMounted, setVideoPlayerMounted] = useState(false);

  const [photoViewer, setPhotoViewer] = useState<IosPhotoViewerPayload | null>(
    null
  );
  const [photoViewerMounted, setPhotoViewerMounted] = useState(false);

  const [textViewer, setTextViewer] = useState<IosTextViewerPayload | null>(
    null
  );
  const [textViewerMounted, setTextViewerMounted] = useState(false);

  const pullStartRef = useRef<{ x: number; y: number } | null>(null);

  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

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
  const isDefaultIosWallpaper = mobileWallpaper.id === "ios";

  const openApp = (app: MobileAppId) => {
    setSheetMounted(true);
    setActiveApp(app);
    trackEvent("os_window_opened", {
      appId: app,
      surface: "ios",
    });
  };

  const openSafari = (slug: string | null = null) => {
    setSafariSlug(slug);
    setSafariKey((k) => k + 1);
    openApp("safari");
  };

  const openContact = (tab: ContactTab = "message") => {
    setContactTab(tab);
    setContactKey((k) => k + 1);
    openApp("contact");
  };

  const openControlCenter = () => {
    setControlCenterMounted(true);
    setControlCenterOpen(true);
  };

  const openSpotlight = () => {
    setSpotlightMounted(true);
    setSpotlightOpen(true);
  };

  const openShowreel = () => {
    setVideoPlayerMounted(true);
    setVideoPlayerOpen(true);
  };

  const openPhotoViewer = (payload: IosPhotoViewerPayload) => {
    setPhotoViewerMounted(true);
    setPhotoViewer(payload);
  };

  const openTextViewer = (payload: IosTextViewerPayload) => {
    setTextViewerMounted(true);
    setTextViewer(payload);
  };

  const runAction = (action: HomeAction) => {
    if (action.kind === "app") {
      if (action.app === "contact") {
        openContact(action.contactTab ?? "message");
      } else if (action.app === "safari") {
        openSafari(null);
      } else {
        openApp(action.app);
      }
      return;
    }
    if (action.kind === "showreel") {
      openShowreel();
      return;
    }
    if (action.href.startsWith("mailto:")) {
      window.open(action.href, "_self");
    } else {
      window.open(action.href, "_blank", "noopener,noreferrer");
    }
  };

  const handleSpotlightTarget = (target: IosSpotlightTarget) => {
    if (target.kind === "showreel") {
      openShowreel();
      return;
    }
    if (target.kind === "safari") {
      openSafari(target.slug);
      return;
    }
    if (target.kind === "app") {
      if (target.app === "contact") {
        openContact(target.contactTab ?? "message");
      } else if (target.app === "safari") {
        openSafari(null);
      } else {
        openApp(target.app);
      }
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    if (touch.clientY <= 92 && touch.clientX >= window.innerWidth * 0.55) {
      pullStartRef.current = { x: touch.clientX, y: touch.clientY };
    } else {
      pullStartRef.current = null;
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = pullStartRef.current;
    pullStartRef.current = null;
    const touch = e.changedTouches[0];
    if (!start || !touch) return;
    if (touch.clientY - start.y > 32) {
      openControlCenter();
    }
  };

  const customWallpaperSrc =
    mobileWallpaper.id === "ios"
      ? null
      : !isDark && mobileWallpaper.lightImage
        ? mobileWallpaper.lightImage
        : mobileWallpaper.previewImage;

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative z-10 flex h-dvh w-dvw flex-col overflow-hidden select-none"
    >
      {/* Custom User-Selected Wallpaper Override (Default uses Static SSR Shell at z-0) */}
      {customWallpaperSrc ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url("${customWallpaperSrc}")`,
            }}
          />
        </div>
      ) : null}

      {/* Status Bar with Interactive Top-Right Control Center Trigger */}
      <IosStatusBar
        time={timeLabel}
        onOpenControlCenter={openControlCenter}
        className={
          isDefaultIosWallpaper
            ? "ios-status-ink"
            : "macos-desktop-label text-os-accent-foreground"
        }
      />

      {/* 4-column 60px Squircle App Grid + Centered Subtle Portfolio Signature */}
      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="grid grid-cols-4 justify-items-center gap-y-[22px] px-[19px] pt-[34px]">
          {HOME_GRID_APPS.map((app) => (
            <button
              key={app.key}
              type="button"
              onClick={() => runAction(app.action)}
              className="focus-visible:outline-ring flex w-[72px] touch-manipulation flex-col items-center gap-[6px] rounded-2xl focus-visible:outline-2 active:scale-95 active:opacity-80"
            >
              {app.key === "calendar" ? (
                <span
                  className="ios-calendar-tile shadow-window relative flex size-[60px] shrink-0 flex-col items-center overflow-hidden"
                  style={{ borderRadius: 13.4 }}
                >
                  <span className="ios-calendar-weekday mt-[7px] text-[11px] leading-[11px] font-semibold tracking-wide">
                    {weekday}
                  </span>
                  <span className="ios-calendar-day -mt-px text-[38px] leading-[40px] font-light">
                    {day}
                  </span>
                </span>
              ) : (
                <IosAppIcon src={app.icon} eager className="shadow-window" />
              )}
              <span className="ios-icon-label macos-desktop-label text-os-accent-foreground">
                {app.label}
              </span>
            </button>
          ))}
        </div>

        {/* Floating Spotlight Search Pill + Quick Appearance / Portfolio Pills */}
        <div className="flex items-center justify-center gap-2 pb-[14px]">
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} appearance`}
            className="ios-round-glass focus-visible:outline-ring flex size-[32px] touch-manipulation items-center justify-center rounded-full focus-visible:outline-2 active:scale-95"
          >
            {isDark ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={openSpotlight}
            aria-label="Open Spotlight Search and Ask Awais AI"
            className="ios-search-pill focus-visible:outline-ring inline-flex h-[32px] touch-manipulation items-center gap-1.5 rounded-full px-4 text-[12.5px] leading-4 font-medium focus-visible:outline-2 active:scale-95"
          >
            <Search className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => router.push("/")}
            aria-label="Switch to Portfolio"
            className="ios-round-glass focus-visible:outline-ring flex size-[32px] touch-manipulation items-center justify-center rounded-full focus-visible:outline-2 active:scale-95"
          >
            <ScrollText className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Frosted iOS Dock (Files / Safari Case Studies / Photos / Contacts) */}
      <nav
        aria-label="iOS Dock"
        className="ios-dock-glass mx-[12px] mb-[12px] flex h-[84px] shrink-0 items-center justify-around rounded-[34px] px-3"
      >
        {IOS_DOCK_APPS.map((app) => (
          <button
            key={app.app}
            type="button"
            onClick={() => {
              if (app.app === "safari") openSafari(null);
              else if (app.app === "contact") openContact("message");
              else openApp(app.app);
            }}
            aria-label={`Open ${app.label}`}
            className="focus-visible:outline-ring touch-manipulation rounded-[14px] transition-transform focus-visible:outline-2 active:scale-90"
          >
            <IosAppIcon src={app.icon} eager />
          </button>
        ))}
      </nav>

      {/* Full-Screen Pushed iOS App Sheet (Loaded Strictly on First Tap) */}
      {sheetMounted ? (
        <DynamicIosSpringSheet
          open={activeApp !== null}
          title={activeApp ? APP_TITLES[activeApp] : ""}
          time={timeLabel}
          onClose={() => setActiveApp(null)}
          onOpenControlCenter={openControlCenter}
          disableDragDismiss={photoViewer !== null || textViewer !== null}
        >
          {activeApp ? (
            <DynamicMobileAppContent
              key={
                activeApp === "safari"
                  ? `safari-${safariKey}`
                  : activeApp === "contact"
                    ? `contact-${contactKey}`
                    : activeApp
              }
              appId={activeApp}
              safariInitialSlug={safariSlug}
              contactInitialTab={contactTab}
              onOpenSafari={openSafari}
              onOpenResume={() => openApp("resume")}
              onOpenPhotoViewer={openPhotoViewer}
              onOpenTextViewer={openTextViewer}
              onClose={() => setActiveApp(null)}
            />
          ) : null}
        </DynamicIosSpringSheet>
      ) : null}

      {/* Native Full-Screen iOS Photo Viewer & Quick Look Text Reader */}
      {photoViewerMounted ? (
        <DynamicIosPhotoViewer
          payload={photoViewer}
          onOpenCaseStudy={(slug) => openSafari(slug)}
          onClose={() => setPhotoViewer(null)}
        />
      ) : null}

      {textViewerMounted ? (
        <DynamicIosTextViewer
          payload={textViewer}
          onClose={() => setTextViewer(null)}
        />
      ) : null}

      {/* iOS Control Center, Mobile Spotlight & Full-Screen Android Video Player */}
      {controlCenterMounted ? (
        <DynamicIosControlCenter
          open={controlCenterOpen}
          mobileWallpaper={mobileWallpaper.id}
          onSelectMobileWallpaper={setMobileWallpaper}
          onOpenShowreel={openShowreel}
          onClose={() => setControlCenterOpen(false)}
        />
      ) : null}

      {spotlightMounted ? (
        <DynamicIosSpotlight
          open={spotlightOpen}
          onClose={() => setSpotlightOpen(false)}
          onSelectTarget={handleSpotlightTarget}
        />
      ) : null}

      {videoPlayerMounted ? (
        <DynamicAndroidVideoPlayer
          open={videoPlayerOpen}
          onClose={() => setVideoPlayerOpen(false)}
        />
      ) : null}
    </div>
  );
}
