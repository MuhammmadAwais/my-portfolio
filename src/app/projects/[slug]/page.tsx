import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DEMO_PROJECTS, getProjectBySlug } from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import { ProjectDetailShowcase } from "@/features/safari";
import { buildProjectShowcaseJsonLd } from "@/lib/seo/structured-data";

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

  const pageTitle = `${project.shortName} — Project Showcase`;
  const ogImage = `/og/projects/${project.slug}.png`;

  return {
    title: pageTitle,
    description: project.tagline,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      type: "website",
      url: `${SITE_CONFIG.url}/projects/${project.slug}`,
      title: `${pageTitle} | ${SITE_CONFIG.name}`,
      description: project.tagline,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${project.name} screenshot preview`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${pageTitle} | ${SITE_CONFIG.name}`,
      description: project.tagline,
      images: [ogImage],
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

  const projectJsonLd = buildProjectShowcaseJsonLd(project);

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
