"use client";

import type * as React from "react";
import { useEffect, useState } from "react";

const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

type OsViewportMode = "mobile" | "desktop" | null;

export interface OsViewportGateProps {
  mobileShell: React.ReactNode;
  desktopShell: React.ReactNode;
}

/**
 * Client-side `matchMedia` surface gate for `/os`:
 * - Keeps `src/app/os/page.tsx` 100% static / `cacheComponents`-compatible
 *   (zero `cookies()` or `User-Agent` reads, zero hydration mismatch).
 * - Keeps the matching Static SSR LCP shell visible with 0.00 CLS until the
 *   target surface chunk finishes loading, downloading ONLY `MobileIosShell`
 *   on `<768px` OR ONLY `MacosDesktopShell` on `>=768px`.
 */
export function OsViewportGate({
  mobileShell,
  desktopShell,
}: OsViewportGateProps) {
  const [viewport, setViewport] = useState<OsViewportMode>(null);
  const [MobileShellComp, setMobileShellComp] =
    useState<React.ComponentType | null>(null);
  const [DesktopShellComp, setDesktopShellComp] =
    useState<React.ComponentType | null>(null);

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

  useEffect(() => {
    let cancelled = false;
    if (viewport === "mobile" && !MobileShellComp) {
      void import("@/features/mobile-shell").then((m) => {
        if (!cancelled) setMobileShellComp(() => m.MobileIosShell);
      });
    } else if (viewport === "desktop" && !DesktopShellComp) {
      void import("./macos-desktop-shell").then((m) => {
        if (!cancelled) setDesktopShellComp(() => m.MacosDesktopShell);
      });
    }
    return () => {
      cancelled = true;
    };
  }, [viewport, MobileShellComp, DesktopShellComp]);

  if (viewport === "mobile") {
    return MobileShellComp ? <MobileShellComp /> : <>{mobileShell}</>;
  }

  if (viewport === "desktop") {
    return DesktopShellComp ? <DesktopShellComp /> : <>{desktopShell}</>;
  }

  return (
    <>
      <div className="md:hidden">{mobileShell}</div>
      <div className="hidden md:block">{desktopShell}</div>
    </>
  );
}
