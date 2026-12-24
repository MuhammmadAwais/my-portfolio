"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

const DynamicMobileIosShell = dynamic(
  () => import("@/features/mobile-shell").then((m) => m.MobileIosShell),
  { ssr: false }
);

const DynamicMacosDesktopShell = dynamic(
  () => import("./macos-desktop-shell").then((m) => m.MacosDesktopShell),
  { ssr: false }
);

type OsViewportMode = "mobile" | "desktop" | null;

/**
 * Client-side `matchMedia` surface gate for `/os`:
 * - Keeps `src/app/os/page.tsx` 100% static / `cacheComponents`-compatible
 *   (zero `cookies()` or `User-Agent` reads, zero hydration mismatch).
 * - Downloads ONLY `MobileIosShell` on `<768px` OR ONLY `MacosDesktopShell`
 *   on `>=768px`, switching gracefully on live desktop browser resize.
 */
export function OsViewportGate() {
  const [viewport, setViewport] = useState<OsViewportMode>(null);

  useEffect(() => {
    const mql = window.matchMedia(DESKTOP_MEDIA_QUERY);
    const sync = (matches: boolean) => {
      setViewport(matches ? "desktop" : "mobile");
    };

    sync(mql.matches);
    const handleChange = (event: MediaQueryListEvent) => sync(event.matches);
    mql.addEventListener("change", handleChange);
    return () => mql.removeEventListener("change", handleChange);
  }, []);

  if (viewport === "mobile") {
    return <DynamicMobileIosShell />;
  }

  if (viewport === "desktop") {
    return <DynamicMacosDesktopShell />;
  }

  return null;
}
