import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { DEMO_PROJECTS, getProjectBySlug } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { EditorialFooter } from "@/features/editorial";
import { CaseStudyNavbar, CaseStudyReader } from "@/features/safari";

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
    alternates: {
      canonical: `/projects/${project.slug}/case-study`,
    },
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
    <div className="bg-showcase-bg text-showcase-ink relative min-h-dvh overflow-x-clip transition-colors duration-300">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd),
        }}
      />

      {/* Unified Sibling Navbar + Left-to-Right Reading Progress Hairline */}
      <CaseStudyNavbar
        projectSlug={project.slug}
        projectShortName={project.shortName}
        liveUrl={project.liveUrl}
        githubUrl={project.githubUrl}
      />

      <main className="relative z-10 mx-auto max-w-6xl px-4 pb-12 sm:px-8 sm:pb-16">
        <CaseStudyReader
          project={project}
          otherProjects={otherProjects}
          mode="page"
        />

        {nextProject ? (
          <nav
            aria-label="Case study pagination"
            className="border-showcase-border mt-6 flex flex-wrap items-center justify-between gap-4 border-t pt-8"
          >
            <Link
              href="/"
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
          </nav>
        ) : null}
      </main>

      <EditorialFooter sectionPrefix="/" />
    </div>
  );
}
