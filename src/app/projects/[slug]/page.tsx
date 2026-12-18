import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { DEMO_PROJECTS, getProjectBySlug } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { CaseStudyReader } from "@/features/safari";

export function generateStaticParams() {
  return DEMO_PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return {
      title: "Case Study Not Found",
    };
  }

  return {
    title: `${project.shortName} — Case Study`,
    description: project.caseStudy.summary,
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    notFound();
  }

  const currentIndex = DEMO_PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject =
    DEMO_PROJECTS[(currentIndex + 1) % DEMO_PROJECTS.length] ?? null;

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        name: project.name,
        description: project.caseStudy.summary,
        codeRepository: project.githubUrl,
        programmingLanguage: [...project.stack],
        author: {
          "@type": "Person",
          name: SITE_CONFIG.name,
          url: SITE_CONFIG.url,
        },
      },
      {
        "@type": "VideoObject",
        name: `${project.shortName} Walkthrough Showcase`,
        description: project.tagline,
        thumbnailUrl: `${SITE_CONFIG.url}${project.posterImage}`,
        uploadDate: "2026-12-01T00:00:00.000Z",
        contentUrl:
          project.walkthroughUrl ??
          `${SITE_CONFIG.url}/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="bg-canvas text-text-primary min-h-dvh">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd),
        }}
      />
      {/* Sticky Frosted Navigation Header */}
      <header className="border-divider bg-menubar sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="border-glass-border bg-surface/75 text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>macOS Desktop</span>
            </Link>
            <Link
              href="/editorial"
              className="border-divider bg-surface/50 text-text-secondary hover:text-text-primary focus-visible:outline-ring hidden items-center rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 sm:inline-flex"
            >
              Editorial
            </Link>
          </div>

          <span className="text-text-secondary hidden truncate text-xs font-semibold sm:block">
            {project.shortName}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-os-accent text-os-accent-foreground focus-visible:outline-ring hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 sm:inline-flex"
            >
              <span>Live</span>
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border-divider bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring hidden items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 sm:inline-flex"
            >
              <span>GitHub</span>
              <ExternalLink className="size-3" aria-hidden="true" />
            </a>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
        <CaseStudyReader project={project} mode="page" />

        {nextProject ? (
          <footer className="border-divider mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-8">
            <Link
              href="/"
              className="text-text-secondary hover:text-text-primary inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Return to Portfolio Desktop</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}`}
              className="border-glass-highlight bg-surface text-text-primary hover:bg-surface-elevated focus-visible:outline-ring inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2"
            >
              <span>Next: {nextProject.shortName}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </footer>
        ) : null}
      </main>
    </div>
  );
}
