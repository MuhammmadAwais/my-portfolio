import Link from "next/link";
import { EditorialViewGate } from "@/components/layout/editorial-view-gate";
import { MacosContextMenuHost } from "@/components/ui/macos-context-menu";
import { ShowreelModalHost } from "@/components/ui/showreel-modal-host";
import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  SOCIAL_LINKS,
  TECH_STACK,
} from "@/config/portfolio-data";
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

const PORTFOLIO_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_CONFIG.url}/#person`,
      name: SITE_CONFIG.name,
      jobTitle: ABOUT_PROFILE.role,
      description: SITE_CONFIG.description,
      url: SITE_CONFIG.url,
      email: `mailto:${SITE_CONFIG.email}`,
      sameAs: SOCIAL_LINKS.map((s) => s.href).filter((h) =>
        h.startsWith("https://")
      ),
      knowsAbout: TECH_STACK.flatMap((group) => [...group.items]),
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_CONFIG.url}/#profile-page`,
      url: SITE_CONFIG.url,
      name: SITE_CONFIG.title,
      mainEntity: {
        "@id": `${SITE_CONFIG.url}/#person`,
      },
    },
  ],
};

export default function HomePage() {
  return (
    <main className="relative h-dvh w-dvw overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PORTFOLIO_JSON_LD),
        }}
      />

      {/* Semantic Crawlability & Accessibility Index for Search/AI Bots */}
      <section className="sr-only" aria-label="Portfolio Overview">
        <h2>
          {ABOUT_PROFILE.name} — {ABOUT_PROFILE.role}
        </h2>
        <p>{ABOUT_PROFILE.bio[0]}</p>
        <nav aria-label="Case Studies and Governance">
          <ul>
            {DEMO_PROJECTS.map((project) => (
              <li key={project.id}>
                <Link href={`/projects/${project.slug}`}>{project.name}</Link>
              </li>
            ))}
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

      {/* Global Overlays: QuickTime Showreel, Cmd+K Spotlight, Editorial Mode */}
      <ShowreelModalHost />
      <SpotlightPalette />
      <EditorialViewGate />
    </main>
  );
}
