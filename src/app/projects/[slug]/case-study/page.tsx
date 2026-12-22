import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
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
  const otherProjects = DEMO_PROJECTS.filter((p) => p.slug !== project.slug);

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

      {/* Minimal Editorial Top Nav (Clean Back Nav + Bare Theme Toggle Top-Right) */}
      <header className="border-showcase-border bg-showcase-bg/85 sticky top-0 z-50 border-b backdrop-blur-xl">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <Link
            href={`/projects/${project.slug}`}
            className="group text-showcase-ink-muted hover:text-showcase-ink focus-visible:outline-ring inline-flex items-center gap-1.5 text-xs font-medium transition-colors focus-visible:outline-2"
          >
            <ArrowLeft
              className="size-3.5 transition-transform group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
            <span>{project.shortName}</span>
          </Link>

          <span className="text-showcase-ink-muted hidden truncate text-xs font-medium md:block">
            Case Study
          </span>

          <div className="flex items-center gap-4">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-showcase-ink-secondary hover:text-showcase-ink hidden text-xs font-medium transition-colors sm:inline"
              >
                Live ↗
              </a>
            ) : null}
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-showcase-ink-secondary hover:text-showcase-ink hidden text-xs font-medium transition-colors sm:inline"
              >
                GitHub ↗
              </a>
            ) : null}
            <ThemeToggle variant="bare" />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-14">
        <CaseStudyReader
          project={project}
          otherProjects={otherProjects}
          mode="page"
        />

        {nextProject ? (
          <footer className="border-showcase-border mt-4 flex flex-wrap items-center justify-between gap-4 border-t pt-8">
            <Link
              href="/editorial"
              className="text-showcase-ink-muted hover:text-showcase-ink inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              <ArrowLeft className="size-3.5" aria-hidden="true" />
              <span>All Selected Work</span>
            </Link>

            <Link
              href={`/projects/${nextProject.slug}/case-study`}
              className="text-showcase-ink hover:text-showcase-accent inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
            >
              <span>Next: {nextProject.shortName}</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </footer>
        ) : null}
      </main>
    </div>
  );
}
