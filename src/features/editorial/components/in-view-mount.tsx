"use client";

import * as React from "react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export interface InViewMountProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  className?: string;
  rootMargin?: string;
}

/**
 * Defers mounting heavy dynamically-imported client islands (such as below-the-fold
 * 3D WebGL stages) until the container scrolls within `rootMargin` of the viewport,
 * preventing unnecessary JS/WASM/GLB downloads during initial page load.
 */
export function InViewMount({
  children,
  fallback = null,
  className,
  rootMargin = "320px 0px",
}: InViewMountProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldMount, setShouldMount] = useState(false);

  useEffect(() => {
    if (shouldMount) return;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldMount(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldMount, rootMargin]);

  return (
    <div ref={hostRef} className={cn("h-full w-full", className)}>
      {shouldMount ? children : fallback}
    </div>
  );
}
