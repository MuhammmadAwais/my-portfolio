import { getPublicEnv } from "@/lib/env";

/**
 * Strongly-typed, zero-PII event taxonomy for the Full Portfolio Signal Suite.
 * Every property is strictly anonymous — never pass emails, names, raw prompts,
 * or raw CLI arguments.
 */
export interface PortfolioEventMap {
  mode_switched: {
    from: "editorial" | "os";
    to: "editorial" | "os";
    surface: "navbar" | "menu_bar" | "spotlight" | "mobile_menu" | "ios";
  };
  cta_clicked: {
    cta: string;
    location: string;
    destination: string;
  };
  project_opened: {
    slug: string;
    surface:
      | "editorial"
      | "finder"
      | "spotlight"
      | "ios"
      | "case_study_nav"
      | "terminal";
  };
  case_study_viewed: {
    slug: string;
    view: "showcase" | "deep_dive";
  };
  project_appreciated: {
    slug: string;
  };
  resume_interaction: {
    action: "viewed" | "downloaded" | "opened_tab";
    surface: "editorial" | "os_dock" | "os_resume_app" | "ios" | "terminal";
  };
  outbound_link_clicked: {
    target:
      | "github"
      | "linkedin"
      | "email"
      | "whatsapp"
      | "instagram"
      | "live_demo"
      | "source_repo"
      | "other";
    location: string;
    slug?: string;
  };
  video_played: {
    videoId: string;
    surface:
      "showreel_widget" | "quicktime" | "case_study" | "editorial_demo" | "ios";
  };
  contact_submitted: {
    surface: "editorial_page" | "os_window";
    status: "success" | "error";
  };
  os_window_opened: {
    appId: string;
    surface: "desktop" | "ios";
  };
  terminal_command_run: {
    command: string;
  };
  ai_prompt_sent: {
    surface: "spotlight" | "ios_spotlight";
    promptLength: number;
    isSuggested: boolean;
  };
}

export type PortfolioEventName = keyof PortfolioEventMap;

type PostHogClient = typeof import("posthog-js").default;

interface QueuedEvent {
  name: PortfolioEventName;
  properties: Record<string, string | number | boolean>;
}

const MAX_PRE_IDLE_QUEUE = 25;
const DEBUG_SESSION_KEY = "portfolio:debug_analytics";

let posthogClient: PostHogClient | null = null;
const preIdleQueue: QueuedEvent[] = [];

/**
 * Returns true when running on the configured production hostname
 * (apex or `www.`), preventing localhost and Vercel preview traffic
 * from polluting production PostHog dashboards.
 */
export function shouldEnablePostHog(): boolean {
  if (typeof window === "undefined") return false;
  if (process.env.NODE_ENV !== "production") return false;

  const currentHost = window.location.hostname.toLowerCase();
  if (
    currentHost === "localhost" ||
    currentHost === "127.0.0.1" ||
    currentHost.endsWith(".vercel.app")
  ) {
    return false;
  }

  try {
    const { siteUrl } = getPublicEnv();
    const configuredHost = new URL(siteUrl).hostname
      .toLowerCase()
      .replace(/^www\./, "");
    const normalizedCurrent = currentHost.replace(/^www\./, "");
    return normalizedCurrent === configuredHost;
  } catch {
    return false;
  }
}

/**
 * Enables structured DevTools console logging of fired analytics events
 * via `?debug_analytics=1` (persisted for the browser session) or
 * `localStorage.setItem("debug_analytics", "1")`.
 */
export function isAnalyticsDebugEnabled(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const params = new URLSearchParams(window.location.search);
    const paramValue = params.get("debug_analytics");
    if (paramValue === "1") {
      window.sessionStorage.setItem(DEBUG_SESSION_KEY, "1");
      return true;
    }
    if (paramValue === "0") {
      window.sessionStorage.removeItem(DEBUG_SESSION_KEY);
      return false;
    }
    if (window.sessionStorage.getItem(DEBUG_SESSION_KEY) === "1") {
      return true;
    }
    return window.localStorage.getItem("debug_analytics") === "1";
  } catch {
    return false;
  }
}

/**
 * Attaches the lazy-loaded PostHog client once `requestIdleCallback` finishes
 * and flushes any early-session events buffered in memory.
 */
export function attachPostHogClient(client: PostHogClient): void {
  posthogClient = client;
  if (preIdleQueue.length === 0) return;

  const pending = preIdleQueue.splice(0, preIdleQueue.length);
  for (const item of pending) {
    try {
      posthogClient.capture(item.name, item.properties);
    } catch {
      // Non-blocking telemetry
    }
  }
}

/**
 * Emits a typed, cookieless portfolio analytics event.
 * - Buffers up to 25 events in memory before idle PostHog init completes.
 * - Logs structured events to DevTools when `?debug_analytics=1` is active.
 * - Strictly non-blocking and never throws.
 */
export function trackEvent<K extends PortfolioEventName>(
  event: K,
  properties: PortfolioEventMap[K]
): void {
  if (typeof window === "undefined") return;

  const cleanProps: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(properties)) {
    if (
      typeof value === "string" ||
      typeof value === "number" ||
      typeof value === "boolean"
    ) {
      cleanProps[key] = value;
    }
  }

  if (isAnalyticsDebugEnabled()) {
    console.info(`[analytics] ${event}`, cleanProps);
  }

  try {
    if (posthogClient) {
      posthogClient.capture(event, cleanProps);
      return;
    }

    if (shouldEnablePostHog()) {
      if (preIdleQueue.length >= MAX_PRE_IDLE_QUEUE) {
        preIdleQueue.shift();
      }
      preIdleQueue.push({ name: event, properties: cleanProps });
    }
  } catch {
    // Non-blocking telemetry
  }
}

/**
 * Classifies an external URL into a clean outbound link target enum.
 */
export function classifyOutboundTarget(
  href: string
): PortfolioEventMap["outbound_link_clicked"]["target"] {
  const lower = href.toLowerCase();
  if (lower.startsWith("mailto:")) return "email";
  if (lower.includes("github.com")) return "github";
  if (lower.includes("linkedin.com")) return "linkedin";
  if (lower.includes("wa.me") || lower.includes("whatsapp.com")) {
    return "whatsapp";
  }
  if (lower.includes("instagram.com")) return "instagram";
  return "other";
}
