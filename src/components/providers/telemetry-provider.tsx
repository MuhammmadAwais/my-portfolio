"use client";

import { useEffect } from "react";
import {
  attachPostHogClient,
  isAnalyticsDebugEnabled,
  shouldEnablePostHog,
} from "@/lib/analytics";
import { getPublicEnv } from "@/lib/env";

let initialized = false;

/**
 * Lazy-loaded, zero-TBT telemetry boundary.
 * - Strictly initializes `posthog-js` inside `requestIdleCallback` on the
 *   production hostname when `NEXT_PUBLIC_POSTHOG_KEY` is configured.
 * - Routes events through the first-party `/ingest` Next.js rewrite proxy.
 * - Runs 100% cookieless (`persistence: "memory"`), event-only, with zero
 *   external script chunks (`disable_external_dependency_loading: true`).
 */
export function TelemetryProvider() {
  useEffect(() => {
    if (initialized) return;

    if (isAnalyticsDebugEnabled()) {
      console.info(
        "[analytics] Debug mode active — events will log to console (PostHog network disabled on non-production hosts)."
      );
    }

    const { posthogKey } = getPublicEnv();
    if (!posthogKey || !shouldEnablePostHog()) return;

    let cancelled = false;
    let idleId: number | null = null;
    let timeoutId: number | null = null;

    const init = () => {
      if (cancelled || initialized) return;
      void import("posthog-js").then(({ default: posthog }) => {
        if (cancelled || initialized) return;
        posthog.init(posthogKey, {
          api_host: "/ingest",
          ui_host: "https://us.posthog.com",
          persistence: "memory",
          autocapture: false,
          capture_pageview: "history_change",
          capture_pageleave: "if_capture_pageview",
          disable_session_recording: true,
          disable_surveys: true,
          disable_external_dependency_loading: true,
          advanced_disable_feature_flags: true,
          enable_heatmaps: false,
        });
        initialized = true;
        attachPostHogClient(posthog);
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
