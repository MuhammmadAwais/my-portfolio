import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_PROFILE, DEMO_PROJECTS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { buildSubpageJsonLd } from "@/lib/seo/structured-data";
import { OsViewportGate } from "./os-viewport-gate";

/**
 * 1×1 transparent GIF used on `(min-width: 768px)` so Desktop preload scanners
 * never fetch `<768px` iOS mobile wallpaper or app icon assets.
 */
const TRANSPARENT_1PX_GIF =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

const SSR_IOS_HOME_APPS = [
  { key: "resume", label: "Resume", icon: "/assets/ios/notes.svg" },
  { key: "calendar", label: "Calendar", icon: "" },
  { key: "mail", label: "Mail", icon: "/assets/ios/mail.svg" },
  { key: "clock", label: "About", icon: "/assets/ios/clock.svg" },
  { key: "messages", label: "WhatsApp", icon: "/assets/ios/messages.svg" },
  { key: "music", label: "Showreel", icon: "/assets/ios/music.svg" },
  { key: "settings", label: "Skills", icon: "/assets/ios/settings.svg" },
  { key: "facetime", label: "LinkedIn", icon: "/assets/ios/facetime.svg" },
] as const;

const SSR_IOS_DOCK_APPS = [
  { key: "projects", icon: "/assets/ios/files.svg", priority: false },
  { key: "safari", icon: "/assets/ios/safari.svg", priority: true },
  { key: "photos", icon: "/assets/ios/photos.svg", priority: false },
  { key: "contact", icon: "/assets/ios/contacts.svg", priority: false },
] as const;

function SsrMobilePictureIcon({
  src,
  priority = false,
  className,
}: {
  src: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <span
      className={className}
      style={{ width: 60, height: 60, borderRadius: 60 * 0.2237 }}
    >
      <picture className="block size-full">
        <source media="(min-width: 768px)" srcSet={TRANSPARENT_1PX_GIF} />
        <img
          src={src}
          alt=""
          width={60}
          height={60}
          decoding="sync"
          fetchPriority={priority ? "high" : undefined}
          className="pointer-events-none size-full object-cover"
        />
      </picture>
    </span>
  );
}

/**
 * Pixel-identical static SSR iOS Home Screen shell (`<768px` only) so every
 * above-the-fold icon paints from initial HTML without waiting for client JS,
 * while Desktop skips every `<picture>` via `<source media="(min-width: 768px)">`.
 */
function StaticIosHomeShell() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 flex h-dvh w-dvw flex-col overflow-hidden select-none"
    >
      <div className="ios-status-ink relative flex h-[54px] shrink-0 items-start justify-between px-7 pt-[18px]">
        <span className="w-[54px] text-center text-[17px] leading-[22px] font-semibold tracking-[-0.01em] tabular-nums">
          9:41
        </span>
        <div className="ios-island absolute top-[11px] left-1/2 h-[37px] w-[125px] -translate-x-1/2 rounded-full">
          <span className="bg-os-accent/30 absolute top-1/2 right-[14px] size-[11px] -translate-y-1/2 rounded-full" />
        </div>
        <div className="flex w-[66px] items-center justify-end gap-[5px] pt-[5px]">
          <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
            <rect x="0" y="8" width="3" height="4" rx="0.8" />
            <rect x="5" y="5.5" width="3" height="6.5" rx="0.8" />
            <rect x="10" y="3" width="3" height="9" rx="0.8" />
            <rect x="15" y="0" width="3" height="12" rx="0.8" />
          </svg>
          <svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor">
            <path d="M8.5 2.3c2.3 0 4.4.9 6 2.4.1.1.3.1.4 0l1-1c.1-.1.1-.3 0-.4A11.2 11.2 0 0 0 8.5 0C5.6 0 3 1.1 1 2.9c-.1.1-.1.3 0 .4l1 1c.1.1.3.1.4 0a8.7 8.7 0 0 1 6.1-2Z" />
            <path d="M8.5 6c1.3 0 2.5.5 3.5 1.3.1.1.3.1.4 0l1-1c.1-.1.1-.3 0-.4A7.2 7.2 0 0 0 8.5 3.8c-1.8 0-3.5.7-4.9 1.8-.1.1-.1.3 0 .4l1 1c.1.1.3.1.4 0 1-.8 2.2-1.3 3.5-1.3Z" />
            <path d="M8.5 9.5c.5 0 1-.2 1.4-.5.1-.1.1-.3 0-.4L8.7 7.4a.3.3 0 0 0-.4 0L7.1 8.6c-.1.1-.1.3 0 .4.4.3.9.5 1.4.5Z" />
          </svg>
          <svg width="27" height="13" viewBox="0 0 27 13" fill="none">
            <rect
              x="0.5"
              y="0.5"
              width="23"
              height="12"
              rx="3.8"
              stroke="currentColor"
              strokeOpacity="0.4"
            />
            <rect
              x="2"
              y="2"
              width="20"
              height="9"
              rx="2.5"
              fill="currentColor"
            />
            <path
              d="M25 4.5v4c.8-.3 1.5-1.1 1.5-2s-.7-1.7-1.5-2Z"
              fill="currentColor"
              fillOpacity="0.45"
            />
          </svg>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-between">
        <div className="grid grid-cols-4 justify-items-center gap-y-[22px] px-[19px] pt-[34px]">
          {SSR_IOS_HOME_APPS.map((app) => (
            <div
              key={app.key}
              className="flex w-[72px] flex-col items-center gap-[6px]"
            >
              {app.key === "calendar" ? (
                <span
                  className="ios-calendar-tile shadow-window relative flex size-[60px] shrink-0 flex-col items-center overflow-hidden"
                  style={{ borderRadius: 13.4 }}
                >
                  <span className="ios-calendar-weekday mt-[7px] text-[11px] leading-[11px] font-semibold tracking-wide">
                    MON
                  </span>
                  <span className="ios-calendar-day -mt-px text-[38px] leading-[40px] font-light">
                    10
                  </span>
                </span>
              ) : (
                <SsrMobilePictureIcon
                  src={app.icon}
                  className="shadow-window relative block shrink-0 overflow-hidden"
                />
              )}
              <span className="ios-icon-label macos-desktop-label text-os-accent-foreground">
                {app.label}
              </span>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 pb-[14px]">
          <span className="ios-round-glass flex size-[32px] items-center justify-center rounded-full" />
          <span className="ios-search-pill inline-flex h-[32px] items-center gap-1.5 rounded-full px-4 text-[12.5px] leading-4 font-medium">
            Search
          </span>
          <span className="ios-round-glass flex size-[32px] items-center justify-center rounded-full" />
        </div>
      </div>

      <div className="ios-dock-glass mx-[12px] mb-[12px] flex h-[84px] shrink-0 items-center justify-around rounded-[34px] px-3">
        {SSR_IOS_DOCK_APPS.map((app) => (
          <SsrMobilePictureIcon
            key={app.key}
            src={app.icon}
            priority={app.priority}
            className="relative block shrink-0 overflow-hidden"
          />
        ))}
      </div>
    </div>
  );
}

/**
 * Pixel-identical static SSR macOS Desktop hero greeting (`>=768px` only) so
 * the desktop `<h1>` LCP text paints straight from initial SSR HTML.
 */
function StaticMacosHeroShell() {
  return (
    <div
      aria-hidden="true"
      className="relative z-10 h-dvh w-dvw overflow-hidden pt-9 pb-20 select-none"
    >
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="macos-desktop-hero-subtitle text-os-accent-foreground/95 text-lg font-light tracking-[-0.015em] drop-shadow-sm sm:text-2xl md:text-[26px]">
          Hey, welcome to my
        </p>
        <p className="font-display macos-desktop-hero-title text-os-accent-foreground mt-0.5 text-7xl leading-[0.94] tracking-[-0.02em] italic drop-shadow-md sm:text-8xl md:text-[106px]">
          portfolio.
        </p>
        <p className="macos-desktop-pill border-glass-highlight bg-foreground/25 dark:bg-window/55 text-os-accent-foreground shadow-window mt-4 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] backdrop-blur-xl">
          Awais Latif · Lead Frontend Engineer
        </p>
      </div>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Awais OS — Interactive macOS & iOS Portfolio",
  description: `Interactive macOS Sequoia desktop and iOS mobile portfolio replica engineered by ${SITE_CONFIG.name} (${SITE_CONFIG.role}) with Liquid Glass windows, live Finder, Safari case studies, and Terminal.`,
  alternates: {
    canonical: "/os",
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.url}/os`,
    title: `Awais OS — Interactive macOS & iOS Portfolio | ${SITE_CONFIG.name}`,
    description: `Interactive macOS Sequoia desktop and iOS mobile portfolio replica engineered by ${SITE_CONFIG.name}.`,
    images: [
      {
        url: "/og/os.png",
        width: 1200,
        height: 630,
        alt: "Awais OS — Interactive macOS & iOS Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Awais OS — Interactive macOS & iOS Portfolio | ${SITE_CONFIG.name}`,
    description: `Interactive macOS Sequoia desktop and iOS mobile portfolio replica engineered by ${SITE_CONFIG.name}.`,
    images: ["/og/os.png"],
  },
};

const OS_JSON_LD = buildSubpageJsonLd({
  path: "/os",
  name: `Awais OS — Interactive macOS & iOS Portfolio | ${SITE_CONFIG.name}`,
  description: `Interactive macOS Sequoia desktop and iOS mobile portfolio replica engineered by ${SITE_CONFIG.name}.`,
  breadcrumbName: "Awais OS",
  imagePath: "/og/os.png",
});

export default function AwaisOsPage() {
  return (
    <main className="bg-canvas relative h-dvh w-dvw overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(OS_JSON_LD),
        }}
      />
      {/* Semantic Crawlability & Accessibility Index for Search/AI Bots */}
      <section className="sr-only" aria-label="Awais OS Portfolio Overview">
        <h2>
          {ABOUT_PROFILE.name} — Awais OS ({ABOUT_PROFILE.role})
        </h2>
        <p>{ABOUT_PROFILE.bio[0]}</p>
        <nav aria-label="Portfolio Routes and Governance">
          <ul>
            <li>
              <Link href="/">Portfolio (Default View)</Link>
            </li>
            {DEMO_PROJECTS.map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.slug}`}>{project.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/skills">Skills &amp; Stack</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms &amp; Proprietary License</Link>
            </li>
            <li>
              <Link href="/llms.txt">AI Agent Dossier (llms.txt)</Link>
            </li>
          </ul>
        </nav>
      </section>

      {/* Static SSR LCP Wallpaper Shell (<768px only; Desktop skips via <source media>) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden md:hidden"
      >
        <picture className="block size-full">
          <source media="(min-width: 768px)" srcSet={TRANSPARENT_1PX_GIF} />
          <source type="image/avif" srcSet="/assets/ios/home-wallpaper.avif" />
          <img
            src="/assets/ios/home-wallpaper.webp"
            alt=""
            width={780}
            height={1688}
            decoding="sync"
            fetchPriority="high"
            className="size-full object-cover object-center"
          />
        </picture>
      </div>

      {/* Viewport-Isolated Client Surface Gate with Pixel-Identical SSR LCP Shells */}
      <OsViewportGate
        mobileShell={<StaticIosHomeShell />}
        desktopShell={<StaticMacosHeroShell />}
      />
    </main>
  );
}
