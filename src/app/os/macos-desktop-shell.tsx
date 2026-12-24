"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useMacosMenuStore } from "@/components/ui/macos-menu-store";
import {
  DesktopCanvas,
  DesktopWallpaper,
  MacosDock,
  MenuBar,
} from "@/features/desktop";
import { useWindowStore } from "@/features/window-manager";
import type { AppWindowId } from "@/types";

const DynamicFinderWindow = dynamic(
  () => import("@/features/finder").then((m) => m.FinderWindow),
  { ssr: false }
);
const DynamicImgFileWindow = dynamic(
  () => import("@/features/finder").then((m) => m.ImgFileWindow),
  { ssr: false }
);
const DynamicTxtFileWindow = dynamic(
  () => import("@/features/finder").then((m) => m.TxtFileWindow),
  { ssr: false }
);
const DynamicResumeWindow = dynamic(
  () => import("@/features/resume").then((m) => m.ResumeWindow),
  { ssr: false }
);
const DynamicPhotosWindow = dynamic(
  () => import("@/features/photos").then((m) => m.PhotosWindow),
  { ssr: false }
);
const DynamicAboutWindow = dynamic(
  () => import("@/features/about").then((m) => m.AboutWindow),
  { ssr: false }
);
const DynamicContactWindow = dynamic(
  () => import("@/features/contact").then((m) => m.ContactWindow),
  { ssr: false }
);
const DynamicSafariWindow = dynamic(
  () => import("@/features/safari").then((m) => m.SafariWindow),
  { ssr: false }
);
const DynamicCaseStudyWindow = dynamic(
  () => import("@/features/safari").then((m) => m.CaseStudyWindow),
  { ssr: false }
);
const DynamicTerminalWindow = dynamic(
  () => import("@/features/terminal").then((m) => m.TerminalWindow),
  { ssr: false }
);
const DynamicMacosContextMenuHost = dynamic(
  () =>
    import("@/components/ui/macos-context-menu").then(
      (m) => m.MacosContextMenuHost
    ),
  { ssr: false }
);
const DynamicShowreelModalHost = dynamic(
  () =>
    import("@/components/ui/showreel-modal-host").then(
      (m) => m.ShowreelModalHost
    ),
  { ssr: false }
);
const DynamicSpotlightPalette = dynamic(
  () => import("@/features/desktop").then((m) => m.SpotlightPalette),
  { ssr: false }
);

const WINDOW_COMPONENTS: Record<AppWindowId, React.ComponentType> = {
  finder: DynamicFinderWindow,
  resume: DynamicResumeWindow,
  photos: DynamicPhotosWindow,
  about: DynamicAboutWindow,
  contact: DynamicContactWindow,
  safari: DynamicSafariWindow,
  casestudy: DynamicCaseStudyWindow,
  terminal: DynamicTerminalWindow,
  imgfile: DynamicImgFileWindow,
  txtfile: DynamicTxtFileWindow,
};

const ALL_WINDOW_IDS: readonly AppWindowId[] = [
  "finder",
  "resume",
  "photos",
  "about",
  "contact",
  "safari",
  "casestudy",
  "terminal",
  "imgfile",
  "txtfile",
];

/**
 * Mounts a dynamically imported macOS window strictly on first open so closed
 * windows contribute 0 KB to initial `/os` Desktop boot while preserving
 * `WindowFrame`'s exit spring animation on subsequent closes.
 */
function LazyWindowHost({ id }: { id: AppWindowId }) {
  const isOpen = useWindowStore((s) => s.windows[id].isOpen);
  const [everOpened, setEverOpened] = useState(false);

  if (isOpen && !everOpened) {
    setEverOpened(true);
  }

  if (!isOpen && !everOpened) {
    return null;
  }

  const WindowComponent = WINDOW_COMPONENTS[id];
  return <WindowComponent />;
}

/**
 * Keeps the global `Cmd+K` / `Ctrl+K` keyboard shortcut active from boot while
 * deferring the full `SpotlightPalette` UI + AI streaming bundle until first open.
 */
function LazySpotlightHost() {
  const spotlightOpen = useWindowStore((s) => s.spotlightOpen);
  const toggleSpotlight = useWindowStore((s) => s.toggleSpotlight);
  const [everOpened, setEverOpened] = useState(false);

  if (spotlightOpen && !everOpened) {
    setEverOpened(true);
  }

  useEffect(() => {
    if (everOpened) return;
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        toggleSpotlight();
      }
    };
    window.addEventListener("keydown", handleGlobalKey);
    return () => window.removeEventListener("keydown", handleGlobalKey);
  }, [everOpened, toggleSpotlight]);

  if (!spotlightOpen && !everOpened) {
    return null;
  }

  return <DynamicSpotlightPalette />;
}

function LazyShowreelHost() {
  const showreelOpen = useWindowStore((s) => s.showreelOpen);
  const [everOpened, setEverOpened] = useState(false);

  if (showreelOpen && !everOpened) {
    setEverOpened(true);
  }

  if (!showreelOpen && !everOpened) {
    return null;
  }

  return <DynamicShowreelModalHost />;
}

function LazyContextMenuHost() {
  const isActive = useMacosMenuStore(
    (s) => s.menu !== null || s.info !== null
  );
  const [everOpened, setEverOpened] = useState(false);

  if (isActive && !everOpened) {
    setEverOpened(true);
  }

  if (!isActive && !everOpened) {
    return null;
  }

  return <DynamicMacosContextMenuHost />;
}

/**
 * Desktop macOS Sequoia surface (`>=768px`), dynamically loaded by
 * `OsViewportGate` so `<768px` Mobile iOS clients download 0 KB of macOS,
 * and every closed desktop window/overlay loads strictly on demand.
 */
export function MacosDesktopShell() {
  return (
    <>
      <DesktopWallpaper />
      <div>
        <MenuBar />
        <DesktopCanvas />
        {ALL_WINDOW_IDS.map((id) => (
          <LazyWindowHost key={id} id={id} />
        ))}
        <MacosDock />
        <LazyContextMenuHost />
      </div>
      <LazyShowreelHost />
      <LazySpotlightHost />
    </>
  );
}
