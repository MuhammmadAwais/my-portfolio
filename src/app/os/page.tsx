import type { Metadata } from "next";
import Link from "next/link";
import { MacosContextMenuHost } from "@/components/ui/macos-context-menu";
import { ShowreelModalHost } from "@/components/ui/showreel-modal-host";
import { ABOUT_PROFILE, DEMO_PROJECTS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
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
import { MobileIosShell } from "@/features/mobile-shell";
import { PhotosWindow } from "@/features/photos";
import { ResumeWindow } from "@/features/resume";
import { CaseStudyWindow, SafariWindow } from "@/features/safari";
import { TerminalWindow } from "@/features/terminal";

export const metadata: Metadata = {
  title: `Awais OS — Interactive macOS & iOS Portfolio`,
  description: `Interactive macOS Sequoia desktop and iOS mobile portfolio replica by ${SITE_CONFIG.name}.`,
  alternates: {
    canonical: "/os",
  },
};

export default function AwaisOsPage() {
  return (
    <main className="relative h-dvh w-dvw overflow-hidden">
      {/* Semantic Crawlability & Accessibility Index for Search/AI Bots */}
      <section className="sr-only" aria-label="Awais OS Portfolio Overview">
        <h2>
          {ABOUT_PROFILE.name} — Awais OS ({ABOUT_PROFILE.role})
        </h2>
        <p>{ABOUT_PROFILE.bio[0]}</p>
        <nav aria-label="Portfolio Routes and Governance">
          <ul>
            <li>
              <Link href="/">Portfolio (Default View)</Link>
            </li>
            {DEMO_PROJECTS.map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.slug}`}>{project.name}</Link>
              </li>
            ))}
            <li>
              <Link href="/skills">Skills &amp; Stack</Link>
            </li>
            <li>
              <Link href="/contact">Contact</Link>
            </li>
            <li>
              <Link href="/privacy">Privacy Policy</Link>
            </li>
            <li>
              <Link href="/terms">Terms &amp; Proprietary License</Link>
            </li>
            <li>
              <Link href="/llms.txt">AI Agent Dossier (llms.txt)</Link>
            </li>
          </ul>
        </nav>
      </section>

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
        <CaseStudyWindow />
        <TerminalWindow />
        <ImgFileWindow />
        <TxtFileWindow />
        <MacosDock />
        <MacosContextMenuHost />
      </div>

      {/* Mobile iOS Shell (< 768px) */}
      <div className="block md:hidden">
        <MobileIosShell />
      </div>

      {/* Global OS Overlays: QuickTime Showreel & Cmd+K Spotlight */}
      <ShowreelModalHost />
      <SpotlightPalette />
    </main>
  );
}
