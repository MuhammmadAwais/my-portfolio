import type { Metadata } from "next";
import Link from "next/link";
import { ABOUT_PROFILE, DEMO_PROJECTS } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { OsViewportGate } from "./os-viewport-gate";

/**
 * 1×1 transparent GIF used on `(min-width: 768px)` so Desktop preload scanners
 * never fetch the `<768px` iOS mobile wallpaper asset.
 */
const TRANSPARENT_1PX_GIF =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export const metadata: Metadata = {
  title: `Awais OS — Interactive macOS & iOS Portfolio`,
  description: `Interactive macOS Sequoia desktop and iOS mobile portfolio replica by ${SITE_CONFIG.name}.`,
  alternates: {
    canonical: "/os",
  },
};

export default function AwaisOsPage() {
  return (
    <main className="bg-canvas relative h-dvh w-dvw overflow-hidden">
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

      {/* Static SSR LCP Wallpaper Shell (<768px only; Desktop skips via <source media>) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden md:hidden"
      >
        <picture className="block size-full">
          <source media="(min-width: 768px)" srcSet={TRANSPARENT_1PX_GIF} />
          <source type="image/avif" srcSet="/assets/ios/home-wallpaper.avif" />
          <img
            src="/assets/ios/home-wallpaper.webp"
            alt=""
            width={780}
            height={1688}
            decoding="sync"
            fetchPriority="high"
            className="size-full object-cover object-center"
          />
        </picture>
      </div>

      {/* Viewport-Isolated Client Surface Gate (Mobile iOS vs Desktop macOS) */}
      <OsViewportGate />
    </main>
  );
}
