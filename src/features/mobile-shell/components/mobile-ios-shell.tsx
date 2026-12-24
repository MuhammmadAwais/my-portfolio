"use client";

import * as React from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "next-themes";
import { Moon, ScrollText, Search, Sun } from "lucide-react";
import { create } from "zustand";
import { DEMO_PROJECTS, WALLPAPERS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { AndroidVideoPlayer } from "@/features/mobile-shell/components/android-video-player";
import {
  IosControlCenter,
  type MobileWallpaperChoice,
} from "@/features/mobile-shell/components/ios-control-center";
import {
  IosPhotoViewer,
  IosTextViewer,
  type IosPhotoViewerPayload,
  type IosTextViewerPayload,
} from "@/features/mobile-shell/components/ios-quick-look";
import {
  IosSpotlight,
  type IosSpotlightTarget,
} from "@/features/mobile-shell/components/ios-spotlight";
import { IosSpringSheet } from "@/features/mobile-shell/components/ios-spring-sheet";
import {
  IosAppIcon,
  IosStatusBar,
} from "@/features/mobile-shell/components/ios-ui";
import {
  MobileAppContent,
  type ContactTab,
  type MobileAppId,
} from "@/features/mobile-shell/components/mobile-app-views";
import { useWindowStore } from "@/features/window-manager";
import { cn } from "@/lib/utils";

const subscribeNoop = () => () => {};

const FAVORITES_STORAGE_KEY = "awais-os-photos-favorites-v1";
const DEFAULT_FAVORITE_IDS: readonly string[] = DEMO_PROJECTS.flatMap((p) => {
  const firstId = p.caseStudy.gallerySlides?.[0]?.id;
  return firstId ? [firstId] : [];
});

interface MobileFavoritesState {
  favoriteIds: readonly string[];
  hydrated: boolean;
  hydrate: () => void;
  toggle: (id: string) => void;
}

const useMobileFavoritesStore = create<MobileFavoritesState>((set) => ({
  favoriteIds: DEFAULT_FAVORITE_IDS,
  hydrated: false,
  hydrate: () =>
    set((state) => {
      if (state.hydrated || typeof window === "undefined") {
        return { hydrated: true };
      }
      try {
        const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
        if (!raw) return { hydrated: true };
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          const valid = parsed.filter(
            (x): x is string => typeof x === "string"
          );
          return { favoriteIds: valid, hydrated: true };
        }
      } catch {
        // Ignore storage error
      }
      return { hydrated: true };
    }),
  toggle: (id) =>
    set((state) => {
      const exists = state.favoriteIds.includes(id);
      const next = exists
        ? state.favoriteIds.filter((item) => item !== id)
        : [...state.favoriteIds, id];
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            FAVORITES_STORAGE_KEY,
            JSON.stringify(next)
          );
        } catch {
          // Ignore storage error
        }
      }
      return { favoriteIds: next };
    }),
}));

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
 * Complete functional <768px Mobile iOS Replica:
 * - Dynamic Light/Dark high-res Sequoia wallpapers (synced with Control Center)
 * - Top-right Status Bar tap & swipe-down pull gesture for iOS Control Center
 * - Real mobile iOS Spotlight Search + streaming "Ask Awais AI" sheet
 * - Full-screen spring-pushed iOS apps: Files (with UI & Mockups), interactive
 *   Safari Case Studies, 36-screen Photos, real PDF.js Resume.pdf, Interactive
 *   Skills/Terminal, cleaned About Me, and working Contact/Schedule
 * - Native full-screen iOS Photo Viewer & Quick Look Text Viewer overlays
 */
export function MobileIosShell() {
  const [activeApp, setActiveApp] = useState<MobileAppId | null>(null);
  const [mobileWallpaper, setMobileWallpaper] =
    useState<MobileWallpaperChoice>("ios");
  const [safariSlug, setSafariSlug] = useState<string | null>(null);
  const [safariKey, setSafariKey] = useState(0);
  const [contactTab, setContactTab] = useState<ContactTab>("message");
  const [contactKey, setContactKey] = useState(0);
  const [controlCenterOpen, setControlCenterOpen] = useState(false);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [videoPlayerOpen, setVideoPlayerOpen] = useState(false);
  const [photoViewer, setPhotoViewer] = useState<IosPhotoViewerPayload | null>(
    null
  );
  const [textViewer, setTextViewer] = useState<IosTextViewerPayload | null>(
    null
  );

  const pullStartRef = useRef<{ x: number; y: number } | null>(null);

  const { resolvedTheme, setTheme } = useTheme();
  const setViewMode = useWindowStore((s) => s.setViewMode);

  const favoriteIds = useMobileFavoritesStore((s) => s.favoriteIds);
  const hydrateFavorites = useMobileFavoritesStore((s) => s.hydrate);
  const toggleFavorite = useMobileFavoritesStore((s) => s.toggle);

  useEffect(() => {
    hydrateFavorites();
  }, [hydrateFavorites]);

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
  const isDefaultIosWallpaper = mobileWallpaper === "ios";
  const selectedDesktopWallpaper =
    mobileWallpaper === "ios"
      ? null
      : (WALLPAPERS.find((w) => w.id === mobileWallpaper) ?? WALLPAPERS[1]!);
  const lightWallpaper =
    selectedDesktopWallpaper && "lightImage" in selectedDesktopWallpaper
      ? selectedDesktopWallpaper.lightImage
      : undefined;

  const openSafari = (slug: string | null = null) => {
    setSafariSlug(slug);
    setSafariKey((k) => k + 1);
    setActiveApp("safari");
  };

  const openContact = (tab: ContactTab = "message") => {
    setContactTab(tab);
    setContactKey((k) => k + 1);
    setActiveApp("contact");
  };

  const runAction = (action: HomeAction) => {
    if (action.kind === "app") {
      if (action.app === "contact") {
        openContact(action.contactTab ?? "message");
      } else if (action.app === "safari") {
        openSafari(null);
      } else {
        setActiveApp(action.app);
      }
      return;
    }
    if (action.kind === "showreel") {
      setVideoPlayerOpen(true);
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
      setVideoPlayerOpen(true);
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
        setActiveApp(target.app);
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
      setControlCenterOpen(true);
    }
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative z-10 flex h-dvh w-dvw flex-col overflow-hidden select-none"
    >
      {/* Default Seamless iOS Wallpaper (Switchable in iOS Control Center) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        {isDefaultIosWallpaper ? (
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: 'url("/assets/ios/home-wallpaper.svg")',
            }}
          />
        ) : selectedDesktopWallpaper ? (
          <>
            <div
              className="absolute inset-0 bg-cover bg-center transition-opacity duration-500"
              style={{
                backgroundImage: `url("${selectedDesktopWallpaper.previewImage}")`,
              }}
            />
            {lightWallpaper ? (
              <div
                className={cn(
                  "absolute inset-0 bg-cover bg-center transition-opacity duration-500 ease-out",
                  !isDark ? "opacity-100" : "opacity-0"
                )}
                style={{
                  backgroundImage: `url("${lightWallpaper}")`,
                }}
              />
            ) : null}
          </>
        ) : null}
      </div>

      {/* Status Bar with Interactive Top-Right Control Center Trigger */}
      <IosStatusBar
        time={timeLabel}
        onOpenControlCenter={() => setControlCenterOpen(true)}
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
              className="focus-visible:outline-ring flex w-[72px] flex-col items-center gap-[6px] rounded-2xl focus-visible:outline-2 active:scale-95 active:opacity-80"
            >
              {app.key === "calendar" ? (
                <span
                  className="bg-surface shadow-window relative flex size-[60px] shrink-0 flex-col items-center overflow-hidden"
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
                <IosAppIcon src={app.icon} className="shadow-window" />
              )}
              <span className="ios-icon-label macos-desktop-label text-os-accent-foreground">
                {app.label}
              </span>
            </button>
          ))}
        </div>

        {/* Floating Spotlight Search Pill + Quick Appearance / Editorial Pills */}
        <div className="flex items-center justify-center gap-2 pb-[14px]">
          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={`Switch to ${isDark ? "light" : "dark"} appearance`}
            className="ios-round-glass focus-visible:outline-ring flex size-[32px] items-center justify-center rounded-full focus-visible:outline-2 active:scale-95"
          >
            {isDark ? (
              <Sun className="size-4" aria-hidden="true" />
            ) : (
              <Moon className="size-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setSpotlightOpen(true)}
            aria-label="Open Spotlight Search and Ask Awais AI"
            className="ios-search-pill focus-visible:outline-ring inline-flex h-[32px] items-center gap-1.5 rounded-full px-4 text-[12.5px] leading-4 font-medium focus-visible:outline-2 active:scale-95"
          >
            <Search className="size-3.5" strokeWidth={2.4} aria-hidden="true" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setViewMode("editorial")}
            aria-label="Open Editorial mode"
            className="ios-round-glass focus-visible:outline-ring flex size-[32px] items-center justify-center rounded-full focus-visible:outline-2 active:scale-95"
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
              else setActiveApp(app.app);
            }}
            aria-label={`Open ${app.label}`}
            className="focus-visible:outline-ring rounded-[14px] transition-transform focus-visible:outline-2 active:scale-90"
          >
            <IosAppIcon src={app.icon} />
          </button>
        ))}
      </nav>

      {/* Full-Screen Pushed iOS App Sheet */}
      <IosSpringSheet
        open={activeApp !== null}
        title={activeApp ? APP_TITLES[activeApp] : ""}
        time={timeLabel}
        onClose={() => setActiveApp(null)}
        onOpenControlCenter={() => setControlCenterOpen(true)}
        disableDragDismiss={photoViewer !== null || textViewer !== null}
      >
        {activeApp ? (
          <MobileAppContent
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
            favoriteIds={favoriteIds}
            onToggleFavorite={toggleFavorite}
            onOpenSafari={openSafari}
            onOpenResume={() => setActiveApp("resume")}
            onOpenPhotoViewer={setPhotoViewer}
            onOpenTextViewer={setTextViewer}
            onClose={() => setActiveApp(null)}
          />
        ) : null}
      </IosSpringSheet>

      {/* Native Full-Screen iOS Photo Viewer & Quick Look Text Reader */}
      <IosPhotoViewer
        payload={photoViewer}
        favoriteIds={favoriteIds}
        onToggleFavorite={toggleFavorite}
        onOpenCaseStudy={(slug) => openSafari(slug)}
        onClose={() => setPhotoViewer(null)}
      />

      <IosTextViewer payload={textViewer} onClose={() => setTextViewer(null)} />

      {/* iOS Control Center, Mobile Spotlight & Full-Screen Android Video Player */}
      <IosControlCenter
        open={controlCenterOpen}
        mobileWallpaper={mobileWallpaper}
        onSelectMobileWallpaper={setMobileWallpaper}
        onOpenShowreel={() => setVideoPlayerOpen(true)}
        onClose={() => setControlCenterOpen(false)}
      />

      <IosSpotlight
        open={spotlightOpen}
        onClose={() => setSpotlightOpen(false)}
        onSelectTarget={handleSpotlightTarget}
      />

      <AndroidVideoPlayer
        open={videoPlayerOpen}
        onClose={() => setVideoPlayerOpen(false)}
      />
    </div>
  );
}
