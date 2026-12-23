"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Copy } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";
import { EditorialButton } from "@/features/editorial/components/editorial-ui";
import { NightEarthGlobe } from "@/features/editorial/components/night-earth-globe";

export function EditorialAbout() {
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
    <section className="editorial-c-space my-20" id="about">
      <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:grid-rows-6">
        {/* Card 1 — Intro */}
        <div className="col-span-1 xl:row-span-3">
          <div className="editorial-grid-container">
            <div className="bg-editorial-media-well relative h-[220px] w-full overflow-hidden rounded-xl ring-1 ring-black/10 sm:h-[276px] dark:ring-0">
              <Image
                src="/editorial/assets/grid1.png"
                alt="Developer avatar grid"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-contain p-3 dark:p-0"
              />
            </div>

            <div>
              <p className="editorial-grid-headtext">Hi, I&apos;m Awais</p>
              <p className="editorial-grid-subtext">
                With nearly three years of experience and 15+ shipped websites,
                I lead frontend architecture and craft fast, immersive React and
                Next.js products — while growing into full-stack with Supabase,
                Firebase, and Node.js.
              </p>
            </div>
          </div>
        </div>

        {/* Card 2 — Tech Stack */}
        <div className="col-span-1 xl:row-span-3">
          <div className="editorial-grid-container">
            <div className="bg-editorial-media-well relative h-[220px] w-full overflow-hidden rounded-xl ring-1 ring-black/10 sm:h-[276px] dark:ring-0">
              <Image
                src="/editorial/assets/grid2.png"
                alt="Tech stack illustration"
                fill
                sizes="(max-width: 768px) 100vw, 400px"
                className="object-contain p-3 dark:p-0"
              />
            </div>

            <div>
              <p className="editorial-grid-headtext">Tech Stack</p>
              <p className="editorial-grid-subtext">
                I specialize in a variety of languages, frameworks, and tools
                that allow me to build robust and scalable applications.
              </p>
            </div>
          </div>
        </div>

        {/* Card 3 — Adaptive Daylight/Night 3D Globe */}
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

        {/* Card 4 — Passion for Coding */}
        <div className="xl:col-span-2 xl:row-span-3">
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

        {/* Card 5 — Copy Email */}
        <div className="xl:col-span-1 xl:row-span-2">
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
