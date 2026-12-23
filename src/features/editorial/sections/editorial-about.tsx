"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { AboutManifesto } from "@/features/editorial/components/about-manifesto";
import { EditorialButton } from "@/features/editorial/components/editorial-ui";
import { NightEarthGlobe } from "@/features/editorial/components/night-earth-globe";
import { cn } from "@/lib/utils";

interface TechItem {
  name: string;
  note: string;
}

interface TechLane {
  group: string;
  items: readonly TechItem[];
}

const TECH_LANES: readonly TechLane[] = [
  {
    group: "Interface & Architecture",
    items: [
      {
        name: "Next.js 16",
        note: "App Router, RSC boundaries, static prerendering & 95+ Lighthouse.",
      },
      {
        name: "React 19",
        note: "Concurrent UI patterns, strict feature slices & reusable design systems.",
      },
      {
        name: "TypeScript",
        note: "End-to-end strict schemas, discriminated unions & zero-any contracts.",
      },
      {
        name: "Tailwind v4",
        note: "CSS-first @theme design tokens with zero hardcoded palette drift.",
      },
      {
        name: "Redux Toolkit",
        note: "Multi-slice state orchestration for high-concurrency AI workspaces.",
      },
      {
        name: "Zustand",
        note: "Lightweight atomic UI & window-manager state with zero boilerplate.",
      },
    ],
  },
  {
    group: "Motion & Spatial 3D",
    items: [
      {
        name: "GSAP",
        note: "ScrollTrigger timelines, SplitText choreography & GPU-only transforms.",
      },
      {
        name: "Three.js / R3F",
        note: "Viewport-gated WebGL canvases, Draco GLTF models & studio shaders.",
      },
      {
        name: "Motion",
        note: "Interruptible Apple-grade spring physics & scroll-scrubbed layouts.",
      },
      {
        name: "Lenis",
        note: "RAF-synced smooth scrolling unified cleanly with GSAP tickers.",
      },
    ],
  },
  {
    group: "Systems & Full-Stack",
    items: [
      {
        name: "Supabase",
        note: "PostgreSQL schemas, Row-Level Security & custom telemetry pipelines.",
      },
      {
        name: "Firebase",
        note: "Dual-token Auth, Firestore sync & cross-platform session management.",
      },
      {
        name: "Node.js",
        note: "Server route handlers, transactional email & API orchestration.",
      },
      {
        name: "WebSockets",
        note: "Singleton streaming multiplexers with pre-connection queuing.",
      },
      {
        name: "Web Workers",
        note: "Off-main-thread ZIP/AST ingestion using transferable ArrayBuffers.",
      },
      {
        name: "Vercel",
        note: "Edge delivery, preview workflows, analytics & CI/CD automation.",
      },
    ],
  },
];

const DEFAULT_STACK_NOTE =
  "Hover any technology to inspect how I apply it across production builds.";

export interface EditorialAboutProps {
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

export function EditorialAbout({ scrollContainerRef }: EditorialAboutProps) {
  const [hasCopied, setHasCopied] = useState(false);
  const [activeTech, setActiveTech] = useState<TechItem | null>(null);

  const handleCopy = () => {
    void navigator.clipboard.writeText(SITE_CONFIG.email).then(() => {
      setHasCopied(true);
      window.setTimeout(() => {
        setHasCopied(false);
      }, 2000);
    });
  };

  return (
    <section className="editorial-c-space my-20" id="about">
      {/* Luxury Minimalist Typography-First About Me Manifesto */}
      <AboutManifesto scrollContainerRef={scrollContainerRef} />

      {/* Balanced 3x6 Architectural Bento Grid */}
      <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-6">
        {/* Expanded Top-Left 2-Column Interactive Tech Stack Card */}
        <div className="md:col-span-2 xl:col-span-2 xl:row-span-3">
          <div className="editorial-grid-container justify-between">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-editorial-text-500 font-mono text-[11px] tracking-[0.2em] uppercase">
                  Core Engineering Stack
                </span>
                <span className="text-editorial-accent-bright font-mono text-[11px]">
                  {activeTech ? activeTech.name : "16 Technologies"}
                </span>
              </div>

              <div className="space-y-4">
                {TECH_LANES.map((lane) => (
                  <div
                    key={lane.group}
                    className="border-editorial-elevated/80 grid grid-cols-1 gap-2.5 border-t pt-3.5 sm:grid-cols-[155px_1fr] sm:items-center"
                  >
                    <span className="text-editorial-text-500 text-xs font-medium">
                      {lane.group}
                    </span>

                    <div className="flex flex-wrap gap-2">
                      {lane.items.map((tech) => {
                        const isSelected = activeTech?.name === tech.name;
                        return (
                          <button
                            key={tech.name}
                            type="button"
                            onMouseEnter={() => setActiveTech(tech)}
                            onFocus={() => setActiveTech(tech)}
                            onMouseLeave={() => setActiveTech(null)}
                            onBlur={() => setActiveTech(null)}
                            className={cn(
                              "focus-visible:outline-ring inline-flex cursor-default items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-200 focus-visible:outline-2",
                              isSelected
                                ? "border-editorial-accent-bright/60 bg-editorial-accent/12 text-editorial-text -translate-y-0.5"
                                : "border-editorial-elevated bg-editorial-bg/70 text-editorial-text-700 hover:border-editorial-accent-bright/50 hover:text-editorial-text dark:bg-editorial-elevated/55"
                            )}
                          >
                            <span
                              aria-hidden="true"
                              className={cn(
                                "h-1.5 w-1.5 rounded-full transition-colors",
                                isSelected
                                  ? "bg-editorial-accent-bright"
                                  : "bg-editorial-text-500/45"
                              )}
                            />
                            <span>{tech.name}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-editorial-elevated/80 border-t pt-4">
              <p className="editorial-grid-headtext">Tech Stack</p>
              <p className="editorial-grid-subtext min-h-[2.75rem] transition-opacity duration-200">
                {activeTech ? activeTech.note : DEFAULT_STACK_NOTE}
              </p>
            </div>
          </div>
        </div>

        {/* Right — Adaptive Daylight/Night 3D Globe */}
        <div className="col-span-1 xl:row-span-4">
          <div className="editorial-grid-container">
            <div className="bg-editorial-stage/60 flex h-fit w-full items-center justify-center rounded-2xl sm:h-[326px] dark:bg-transparent">
              <NightEarthGlobe />
            </div>

            <div>
              <p className="editorial-grid-headtext">
                I&apos;m very flexible with time zone communications &amp;
                locations
              </p>
              <p className="editorial-grid-subtext">
                I&apos;m based in Pakistan (UTC+5) and open to remote work
                worldwide.
              </p>
              <Link href="/contact" className="block">
                <EditorialButton
                  name="Contact Me"
                  isBeam
                  containerClass="mt-8 w-full"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom-Left 2-Column — Passion for Coding */}
        <div className="md:col-span-1 xl:col-span-2 xl:row-span-3">
          <div className="editorial-grid-container">
            <div className="bg-editorial-media-well relative h-[220px] w-full overflow-hidden rounded-xl ring-1 ring-black/10 sm:h-[266px] dark:ring-0">
              <Image
                src="/editorial/assets/grid3.png"
                alt="Coding keyboard visualization"
                fill
                sizes="(max-width: 768px) 100vw, 800px"
                className="object-contain p-3 dark:p-0"
              />
            </div>

            <div>
              <p className="editorial-grid-headtext">My Passion for Coding</p>
              <p className="editorial-grid-subtext">
                I love solving problems and building things through code.
                Programming isn&apos;t just my profession—it&apos;s my passion.
                I enjoy exploring new technologies and enhancing my skills.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom-Right — Copy Email */}
        <div className="md:col-span-2 xl:col-span-1 xl:row-span-2">
          <div className="editorial-grid-container">
            <div className="bg-editorial-media-well relative h-[160px] w-full overflow-hidden rounded-xl ring-1 ring-black/10 sm:h-[220px] md:h-[126px] dark:ring-0">
              <Image
                src="/editorial/assets/grid4.png"
                alt="Contact graphic"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-cover sm:object-top"
              />
            </div>

            <div className="space-y-2">
              <p className="editorial-grid-subtext text-center">Contact me</p>
              <button
                type="button"
                className="mx-auto flex cursor-pointer items-center justify-center gap-2 transition-opacity hover:opacity-80"
                onClick={handleCopy}
              >
                {hasCopied ? (
                  <Check
                    className="text-terminal-green h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                ) : (
                  <Copy
                    className="text-editorial-accent-bright h-4 w-4 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span className="text-editorial-text truncate text-sm font-medium md:text-base lg:text-lg">
                  {hasCopied ? "Email Copied!" : SITE_CONFIG.email}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
