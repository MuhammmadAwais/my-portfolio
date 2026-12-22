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
    title: `${project.shortName} — Technical Case Study`,
    description: project.caseStudy.summary,
  };
}

export default async function ProjectCaseStudyArticlePage({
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

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${project.name} — Technical Case Study`,
    description: project.caseStudy.summary,
    image: `${SITE_CONFIG.url}${project.posterImage}`,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: SITE_CONFIG.url,
    },
    url: `${SITE_CONFIG.url}/projects/${project.slug}/case-study`,
  };

  return (
    <div className="bg-showcase-bg text-showcase-ink min-h-dvh transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd),
        }}
      />

      {/* Sticky Classic Editorial Top Nav */}
      <header className="border-showcase-border bg-showcase-bg/85 sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <div className="flex items-center gap-2">
            <Link
              href={`/projects/${project.slug}`}
              className="border-showcase-border bg-showcase-surface text-showcase-ink hover:border-showcase-accent focus-visible:outline-ring inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Project Detail</span>
            </Link>
            <Link
              href="/"
              className="text-showcase-ink-muted hover:text-showcase-ink hidden px-2 py-1 text-xs font-medium transition-colors sm:inline-block"
            >
              Desktop
            </Link>
            <Link
              href="/editorial"
              className="text-showcase-ink-muted hover:text-showcase-ink hidden px-2 py-1 text-xs font-medium transition-colors sm:inline-block"
            >
              Editorial
            </Link>
          </div>

          <span className="text-showcase-ink-secondary hidden truncate text-xs font-semibold md:block">
            {project.shortName} · Case Study
          </span>

          <div className="flex items-center gap-2">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-showcase-accent text-editorial-accent-foreground focus-visible:outline-ring hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition-opacity hover:opacity-90 focus-visible:outline-2 sm:inline-flex"
              >
                <span>Live</span>
                <ArrowUpRight className="size-3" aria-hidden="true" />
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="border-showcase-border bg-showcase-surface text-showcase-ink hover:border-showcase-accent focus-visible:outline-ring hidden items-center gap-1 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 sm:inline-flex"
              >
                <span>GitHub</span>
                <ExternalLink className="size-3" aria-hidden="true" />
              </a>
            ) : null}
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-8 sm:py-10">
        <CaseStudyReader project={project} mode="page" />

        {nextProject ? (
          <footer className="border-showcase-border mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-8">
            <Link
              href={`/projects/${project.slug}`}
              className="text-showcase-ink-secondary hover:text-showcase-ink inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>Back to {project.shortName} Interactive Stage</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}/case-study`}
              className="border-showcase-border bg-showcase-surface text-showcase-ink hover:border-showcase-accent focus-visible:outline-ring inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors focus-visible:outline-2"
            >
              <span>Next Case Study: {nextProject.shortName}</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </footer>
        ) : null}
      </main>
    </div>
  );
}
