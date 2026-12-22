"use client";

import * as React from "react";
import { Suspense, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Center, OrbitControls } from "@react-three/drei";
import { EDITORIAL_PROJECTS } from "@/features/editorial/data/editorial-data";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/editorial-ui";
import { DemoComputer } from "@/features/editorial/components/demo-computer";

const PROJECT_COUNT = EDITORIAL_PROJECTS.length;

export function EditorialProjects() {
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);
  const textContainerRef = useRef<HTMLDivElement>(null);

  const handleNavigation = (direction: "previous" | "next") => {
    setSelectedProjectIndex((prevIndex) => {
      if (direction === "previous") {
        return prevIndex === 0 ? PROJECT_COUNT - 1 : prevIndex - 1;
      }
      return prevIndex === PROJECT_COUNT - 1 ? 0 : prevIndex + 1;
    });
  };

  useEffect(() => {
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
    <section className="editorial-c-space my-20">
      <p className="editorial-head-text">My Selected Work</p>

      <div className="mt-12 grid w-full grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Left Project Card */}
        <div
          ref={textContainerRef}
          className="shadow-editorial-surface relative flex flex-col gap-5 overflow-hidden rounded-xl px-5 py-10 shadow-2xl sm:p-10"
        >
          <div className="pointer-events-none absolute top-0 right-0 h-96 w-full">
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
              className="h-10 w-10 shadow-sm"
              src={currentProject.logo}
              alt={currentProject.title}
              width={40}
              height={40}
            />
          </div>

          <div className="text-editorial-text-600 relative z-10 my-5 flex flex-col gap-5">
            <p className="animatedText text-editorial-text text-2xl font-semibold">
              {currentProject.title}
            </p>
            <p className="animatedText">{currentProject.desc}</p>
            <p className="animatedText">{currentProject.subdesc}</p>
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
                className="text-editorial-text-600 hover:text-editorial-text flex cursor-pointer items-center gap-2 transition-colors"
                href={currentProject.href}
              >
                <span>View Project in Detail</span>
                <Image
                  src="/editorial/assets/arrow-up.png"
                  alt=""
                  width={12}
                  height={12}
                  className="h-3 w-3"
                />
              </Link>
            ) : (
              <a
                className="text-editorial-text-600 hover:text-editorial-text flex cursor-pointer items-center gap-2 transition-colors"
                href={currentProject.href}
                target="_blank"
                rel="noreferrer"
              >
                <span>Check Live Site</span>
                <Image
                  src="/editorial/assets/arrow-up.png"
                  alt=""
                  width={12}
                  height={12}
                  className="h-3 w-3"
                />
              </a>
            )}
          </div>

          <div className="relative z-10 mt-7 flex items-center justify-between">
            <button
              type="button"
              className="editorial-arrow-btn flex items-center justify-center"
              onClick={() => handleNavigation("previous")}
              aria-label="Previous project"
            >
              <Image
                src="/editorial/assets/left-arrow.png"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </button>

            <button
              type="button"
              className="editorial-arrow-btn flex items-center justify-center"
              onClick={() => handleNavigation("next")}
              aria-label="Next project"
            >
              <Image
                src="/editorial/assets/right-arrow.png"
                alt=""
                width={16}
                height={16}
                className="h-4 w-4"
              />
            </button>
          </div>
        </div>

        {/* Right 3D Studio Computer Canvas */}
        <div className="border-editorial-elevated bg-editorial-surface h-96 rounded-lg border md:h-full md:min-h-[460px]">
          <ViewportCanvas label="3D Project Demo Monitor">
            <ambientLight intensity={Math.PI} />
            <directionalLight position={[10, 10, 5]} />
            <Center>
              <Suspense fallback={<EditorialCanvasLoader />}>
                <group scale={2} position={[0, -3, 0]} rotation={[0, -0.1, 0]}>
                  <DemoComputer texture={currentProject.texture} />
                </group>
              </Suspense>
            </Center>
            <OrbitControls maxPolarAngle={Math.PI / 2} enableZoom={false} />
          </ViewportCanvas>
        </div>
      </div>
    </section>
  );
}
