"use client";

import dynamic from "next/dynamic";
import { useWindowStore } from "@/features/window-manager";

const DynamicEditorialView = dynamic(
  () => import("./editorial-view").then((m) => m.EditorialView),
  {
    ssr: false,
  }
);

/**
 * Lazy-loaded gate mounting `EditorialView` (with scoped Lenis) strictly
 * when the visitor activates Editorial mode — zero initial `/` bundle cost.
 */
export function EditorialViewGate() {
  const viewMode = useWindowStore((s) => s.viewMode);
  return viewMode === "editorial" ? <DynamicEditorialView /> : null;
}
