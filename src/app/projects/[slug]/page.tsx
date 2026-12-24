import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEMO_PROJECTS, getProjectBySlug } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { ProjectDetailShowcase } from "@/features/safari";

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
      title: "Project Not Found",
    };
  }

  return {
    title: `${project.shortName} — Project Showcase`,
    description: project.tagline,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectDetailPage({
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
  const prevProject =
    DEMO_PROJECTS[
      (currentIndex - 1 + DEMO_PROJECTS.length) % DEMO_PROJECTS.length
    ] ?? null;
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
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(projectJsonLd),
        }}
      />
      <ProjectDetailShowcase
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </>
  );
}
