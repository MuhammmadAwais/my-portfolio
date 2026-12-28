"use client";

import * as React from "react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useTheme } from "next-themes";
import { EDITORIAL_PROJECTS } from "@/features/editorial/data/editorial-data";
import { EditorialHeading } from "@/features/editorial/components/editorial-heading";
import { InViewMount } from "@/features/editorial/components/in-view-mount";
import { trackEvent } from "@/lib/analytics";

const ProjectDemoStage = dynamic(
  () =>
    import("@/features/editorial/components/project-demo-stage").then(
      (mod) => mod.ProjectDemoStage
    ),
  { ssr: false }
);

const PROJECT_COUNT = EDITORIAL_PROJECTS.length;
const emptySubscribe = () => () => {};

export function EditorialProjects() {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const hasNavigatedRef = useRef(false);

  const handleNavigation = (direction: "previous" | "next") => {
    hasNavigatedRef.current = true;
    setSelectedProjectIndex((prevIndex) => {
      if (direction === "previous") {
        return prevIndex === 0 ? PROJECT_COUNT - 1 : prevIndex - 1;
      }
      return prevIndex === PROJECT_COUNT - 1 ? 0 : prevIndex + 1;
    });
  };

  useEffect(() => {
    if (!hasNavigatedRef.current) return;
    let cancelled = false;
    let ctx: { revert: () => void } | null = null;

    void (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled || !textContainerRef.current) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          ".animatedText",
          { opacity: 0 },
          { opacity: 1, duration: 1, stagger: 0.2, ease: "power2.inOut" }
        );
      }, textContainerRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [selectedProjectIndex]);

  const currentProject = EDITORIAL_PROJECTS[selectedProjectIndex];

  return (
    <section
      className="editorial-c-space editorial-defer-section my-20"
      id="projects"
    >
      <EditorialHeading lead="Selected" accent="Work" />

      <div className="mt-12 grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left Project Card */}
        <div
          ref={textContainerRef}
          className="border-editorial-elevated bg-editorial-surface relative flex flex-col gap-5 overflow-hidden rounded-xl border px-5 py-10 shadow-sm sm:p-10 dark:shadow-2xl"
        >
          <div
            aria-hidden="true"
            className="bg-editorial-accent/10 pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full blur-3xl dark:hidden"
          />
          <div className="pointer-events-none absolute top-0 right-0 hidden h-96 w-full dark:block">
            <Image
              src={currentProject.spotlight}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 600px"
              className="rounded-xl object-cover"
            />
          </div>

          <div
            className={`relative z-10 w-fit rounded-lg p-3 backdrop-blur-3xl ${currentProject.logoClassName}`}
          >
            <Image
              className="h-10 w-10 object-contain shadow-sm"
              src={currentProject.logo}
              alt={currentProject.title}
              width={40}
              height={40}
            />
          </div>

          <div className="text-editorial-text-600 relative z-10 my-5 flex flex-col gap-4">
            <h3 className="animatedText text-editorial-text text-2xl font-semibold tracking-[-0.025em] sm:text-[26px]">
              {currentProject.title}
            </h3>
            <p className="animatedText text-[15px] leading-[1.78]">
              {currentProject.desc}
            </p>
            <p className="animatedText text-[15px] leading-[1.78]">
              {currentProject.subdesc}
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center justify-between gap-5">
            <div className="flex items-center gap-3">
              {currentProject.tags.map((tag) => (
                <div key={tag.id} className="editorial-tech-logo">
                  <Image
                    src={tag.path}
                    alt={tag.name}
                    width={24}
                    height={24}
                    className="h-6 w-6 object-contain"
                  />
                </div>
              ))}
            </div>

            {currentProject.href.startsWith("/") ? (
              <Link
                className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold"
                href={currentProject.href}
                onClick={() =>
                  trackEvent("project_opened", {
                    slug:
                      currentProject.href.replace(/^\/projects\//, "") ||
                      currentProject.title,
                    surface: "editorial",
                  })
                }
              >
                <span>View Project in Detail</span>
                <span className="classic-arrow-swap" aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2} />
                  <ArrowUpRight className="size-3.5" strokeWidth={2} />
                </span>
              </Link>
            ) : (
              <a
                className="group unified-nav-cta bg-cta-primary-bg text-cta-primary-fg hover:bg-cta-primary-hover inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4.5 py-2 text-xs font-semibold"
                href={currentProject.href}
                target="_blank"
                rel="noreferrer"
                onClick={() =>
                  trackEvent("outbound_link_clicked", {
                    target: "live_demo",
                    location: "editorial_projects",
                    slug: currentProject.title,
                  })
                }
              >
                <span>Check Live Site</span>
                <span className="classic-arrow-swap" aria-hidden="true">
                  <ArrowUpRight className="size-3.5" strokeWidth={2} />
                  <ArrowUpRight className="size-3.5" strokeWidth={2} />
                </span>
              </a>
            )}
          </div>

          <div className="relative z-10 mt-7 flex items-center justify-between">
            <button
              type="button"
              className="editorial-arrow-btn"
              onClick={() => handleNavigation("previous")}
              aria-label="Previous project"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>

            <span className="text-editorial-text-500 font-mono text-xs tracking-[0.18em] tabular-nums">
              {String(selectedProjectIndex + 1).padStart(2, "0")} /{" "}
              {String(PROJECT_COUNT).padStart(2, "0")}
            </span>

            <button
              type="button"
              className="editorial-arrow-btn"
              onClick={() => handleNavigation("next")}
              aria-label="Next project"
            >
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right 3D Studio Computer Canvas */}
        <div className="border-editorial-elevated bg-editorial-stage h-96 rounded-2xl border md:h-full md:min-h-[460px]">
          <InViewMount>
            <ProjectDemoStage
              texture={currentProject.texture}
              isLight={isLight}
            />
          </InViewMount>
        </div>
      </div>
    </section>
  );
}
