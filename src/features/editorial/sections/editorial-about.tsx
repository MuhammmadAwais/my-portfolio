"use client";

import * as React from "react";
import { useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import { getImageProps } from "next/image";
import Link from "next/link";
import { useTheme } from "next-themes";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { AboutManifesto } from "@/features/editorial/components/about-manifesto";
import { EditorialButton } from "@/features/editorial/components/editorial-ui";
import { InViewMount } from "@/features/editorial/components/in-view-mount";
import { cn } from "@/lib/utils";

const NightEarthGlobe = dynamic(
  () =>
    import("@/features/editorial/components/night-earth-globe").then(
      (mod) => mod.NightEarthGlobe
    ),
  { ssr: false }
);

export interface EditorialAboutProps {
  /** Passed only when Editorial runs inside `/` overlay scroll container. */
  scrollContainerRef?: React.RefObject<HTMLElement | null>;
}

const emptySubscribe = () => () => {};

interface ThemeAwareIllustrationProps {
  lightSrc: string;
  darkSrc: string;
  alt: string;
  sizes: string;
  className?: string;
}

/**
 * Single-fetch Dark/Light illustration using `<picture>` + `getImageProps`
 * with native lazy loading (`loading="lazy"`) so only the active theme asset
 * downloads when scrolled near the viewport.
 */
function ThemeAwareIllustration({
  lightSrc,
  darkSrc,
  alt,
  sizes,
  className,
}: ThemeAwareIllustrationProps) {
  const { resolvedTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const isLight = mounted && resolvedTheme === "light";

  const common = {
    alt,
    fill: true,
    sizes,
  };
  const { props: darkImg } = getImageProps({ ...common, src: darkSrc });
  const { props: lightImg } = getImageProps({ ...common, src: lightSrc });
  const activeImg = mounted ? (isLight ? lightImg : darkImg) : darkImg;

  return (
    <picture className="absolute inset-0 block h-full w-full">
      {!mounted ? (
        <source
          media="(prefers-color-scheme: light)"
          srcSet={lightImg.srcSet}
          sizes={sizes}
        />
      ) : null}
      <img
        {...activeImg}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={cn("h-full w-full", className)}
      />
    </picture>
  );
}

export function EditorialAbout({ scrollContainerRef }: EditorialAboutProps) {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    void navigator.clipboard.writeText(SITE_CONFIG.email).then(() => {
      setHasCopied(true);
      window.setTimeout(() => {
        setHasCopied(false);
      }, 2000);
    });
  };

  return (
    <section className="editorial-c-space my-16 sm:my-20" id="about">
      {/* Pure Luxury Minimalist Typographic About Manifesto (Above the Cards) */}
      <AboutManifesto scrollContainerRef={scrollContainerRef} />

      <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-6">
        {/* Card 1 — Tech Stack (Expanded across both left columns) */}
        <div className="md:col-span-2 xl:col-span-2 xl:row-span-3">
          <div className="editorial-grid-container">
            <div className="relative h-[230px] w-full overflow-hidden sm:h-[276px]">
              <ThemeAwareIllustration
                lightSrc="/editorial/assets/tech-stack-light.webp"
                darkSrc="/editorial/assets/tech-stack-dark.webp"
                alt="Awais tech stack orbs featuring Next.js, Tailwind CSS, Node.js, TypeScript, Supabase, and React"
                sizes="(max-width: 640px) 260px, (max-width: 1280px) 48vw, 560px"
                className="object-contain"
              />
            </div>

            <div>
              <p className="editorial-grid-headtext">Tech Stack</p>
              <p className="editorial-grid-subtext max-w-2xl">
                I combine React 19, Next.js 16, TypeScript, and Tailwind CSS v4
                with disciplined UI/UX design principles, 60fps GSAP/Three.js
                motion, and scalable system design across Supabase PostgreSQL,
                real-time WebSockets, and AI-assisted full-stack architectures
                built for 95+ Core Web Vitals.
              </p>
              <div className="mt-5">
                <Link
                  href="/skills"
                  className="group text-editorial-text hover:text-editorial-accent-bright inline-flex items-center gap-2 text-sm font-medium transition-colors"
                >
                  <span>Explore full stack &amp; skills</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-1"
                  >
                    &rarr;
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Card 3 — Adaptive Daylight/Night 3D Globe */}
        <div className="col-span-1 xl:row-span-4">
          <div className="editorial-grid-container">
            <div className="bg-editorial-stage/60 flex h-[326px] w-full items-center justify-center rounded-2xl dark:bg-transparent">
              <InViewMount>
                <NightEarthGlobe />
              </InViewMount>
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

        {/* Card 4 — Passion for Coding */}
        <div className="xl:col-span-2 xl:row-span-3">
          <div className="editorial-grid-container">
            <div className="relative h-[200px] w-full overflow-hidden sm:h-[266px]">
              <ThemeAwareIllustration
                lightSrc="/editorial/assets/passion-light.webp"
                darkSrc="/editorial/assets/grid3.png"
                alt="Minimalist coding keyboard visualization"
                sizes="(max-width: 640px) 92vw, (max-width: 1280px) 48vw, 560px"
                className="object-contain"
              />
            </div>

            <div>
              <p className="editorial-grid-headtext">My Passion for Coding</p>
              <p className="editorial-grid-subtext">
                I bridge editorial UI/UX craft and backend system design —
                turning complex product requirements into fast, tactile
                interfaces backed by strict TypeScript contracts, clean API
                boundaries, and measurable Core Web Vitals.
              </p>
            </div>
          </div>
        </div>

        {/* Card 5 — Copy Email */}
        <div className="xl:col-span-1 xl:row-span-2">
          <div className="editorial-grid-container">
            <div className="relative h-[160px] w-full overflow-hidden sm:h-[190px] md:h-[144px]">
              <ThemeAwareIllustration
                lightSrc="/editorial/assets/contact-light.webp"
                darkSrc="/editorial/assets/grid4.png"
                alt="Minimalist radial dial contact graphic"
                sizes="(max-width: 640px) 92vw, 360px"
                className="object-cover object-top"
              />
            </div>

            <div className="space-y-2.5">
              <p className="text-editorial-text-500 text-center font-mono text-[11px] font-medium tracking-[0.2em] uppercase">
                Contact me
              </p>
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
