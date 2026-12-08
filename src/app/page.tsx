import {
  DesktopCanvas,
  DesktopWallpaper,
  MacosDock,
  MenuBar,
} from "@/features/desktop";
import { FinderWindow, ImgFileWindow, TxtFileWindow } from "@/features/finder";
import { ResumeWindow } from "@/features/resume";

export default function HomePage() {
  return (
    <main className="relative h-dvh w-dvw overflow-hidden">
      <DesktopWallpaper />
      <MenuBar />
      <DesktopCanvas />
      <FinderWindow />
      <ResumeWindow />
      <ImgFileWindow />
      <TxtFileWindow />
      <MacosDock />
    </main>
  );
}
