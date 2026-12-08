import { AboutWindow } from "@/features/about";
import { ContactWindow } from "@/features/contact";
import {
  DesktopCanvas,
  DesktopWallpaper,
  MacosDock,
  MenuBar,
} from "@/features/desktop";
import { FinderWindow, ImgFileWindow, TxtFileWindow } from "@/features/finder";
import { MobileIosShell } from "@/features/mobile-shell";
import { PhotosWindow } from "@/features/photos";
import { ResumeWindow } from "@/features/resume";
import { SafariWindow } from "@/features/safari";
import { TerminalWindow } from "@/features/terminal";

export default function HomePage() {
  return (
    <main className="relative h-dvh w-dvw overflow-hidden">
      <DesktopWallpaper />

      {/* Desktop macOS Shell (>= 768px) */}
      <div className="hidden md:block">
        <MenuBar />
        <DesktopCanvas />
        <FinderWindow />
        <ResumeWindow />
        <PhotosWindow />
        <AboutWindow />
        <ContactWindow />
        <SafariWindow />
        <TerminalWindow />
        <ImgFileWindow />
        <TxtFileWindow />
        <MacosDock />
      </div>

      {/* Mobile iOS Shell (< 768px) */}
      <div className="block md:hidden">
        <MobileIosShell />
      </div>
    </main>
  );
}
