"use client";

import { MacosContextMenuHost } from "@/components/ui/macos-context-menu";
import { ShowreelModalHost } from "@/components/ui/showreel-modal-host";
import { AboutWindow } from "@/features/about";
import { ContactWindow } from "@/features/contact";
import {
  DesktopCanvas,
  DesktopWallpaper,
  MacosDock,
  MenuBar,
  SpotlightPalette,
} from "@/features/desktop";
import { FinderWindow, ImgFileWindow, TxtFileWindow } from "@/features/finder";
import { PhotosWindow } from "@/features/photos";
import { ResumeWindow } from "@/features/resume";
import { CaseStudyWindow, SafariWindow } from "@/features/safari";
import { TerminalWindow } from "@/features/terminal";

/**
 * Desktop macOS Sequoia surface (`>=768px`), dynamically loaded by
 * `OsViewportGate` so `<768px` Mobile iOS clients download 0 KB of macOS
 * chrome, windows, or desktop wallpaper assets.
 */
export function MacosDesktopShell() {
  return (
    <>
      <DesktopWallpaper />
      <div>
        <MenuBar />
        <DesktopCanvas />
        <FinderWindow />
        <ResumeWindow />
        <PhotosWindow />
        <AboutWindow />
        <ContactWindow />
        <SafariWindow />
        <CaseStudyWindow />
        <TerminalWindow />
        <ImgFileWindow />
        <TxtFileWindow />
        <MacosDock />
        <MacosContextMenuHost />
      </div>
      <ShowreelModalHost />
      <SpotlightPalette />
    </>
  );
}
