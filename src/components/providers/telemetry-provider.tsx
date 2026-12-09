"use client";

import { useEffect } from "react";
import { getPublicEnv } from "@/lib/env";

export type OsTelemetryEvent =
  | "window_opened"
  | "showreel_played"
  | "case_study_viewed"
  | "terminal_command"
  | "ai_prompt_sent"
  | "contact_submitted"
  | "editorial_toggled";

type PostHogClient = typeof import("posthog-js").default;

let posthogInstance: PostHogClient | null = null;
let initialized = false;

/**
 * Emits a cookieless, memory-only custom portfolio telemetry event when
 * PostHog is initialized. Safe no-op locally or when `NEXT_PUBLIC_POSTHOG_KEY`
 * is unset.
 */
export function trackOsEvent(
  event: OsTelemetryEvent,
  properties?: Record<string, string | number | boolean>
): void {
  try {
    posthogInstance?.capture(event, properties);
  } catch {
    // Non-blocking telemetry
  }
}

/**
 * Lazy-loaded, zero-TBT telemetry boundary. Imports `posthog-js` inside
 * `requestIdleCallback` strictly when `NEXT_PUBLIC_POSTHOG_KEY` is provided.
 */
export function TelemetryProvider() {
  useEffect(() => {
    if (initialized) return;
    const { posthogKey, posthogHost } = getPublicEnv();
    if (!posthogKey) return;

    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const init = () => {
      if (cancelled || initialized) return;
      void import("posthog-js").then(({ default: posthog }) => {
        if (cancelled || initialized) return;
        posthog.init(posthogKey, {
          api_host: posthogHost,
          persistence: "memory",
          autocapture: false,
          capture_pageview: true,
        });
        posthogInstance = posthog;
        initialized = true;
      });
    };

    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(init, { timeout: 2500 });
    } else {
      timeoutId = window.setTimeout(init, 1500);
    }

    return () => {
      cancelled = true;
      if (idleId !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) {
        window.clearTimeout(timeoutId);
      }
    };
  }, []);

  return null;
}
