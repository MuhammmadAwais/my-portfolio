"use client";

import * as React from "react";
import { Suspense, useState } from "react";
import Image from "next/image";
import { OrbitControls } from "@react-three/drei";
import {
  EDITORIAL_WORK_EXPERIENCES,
  type DeveloperAnimationName,
} from "@/features/editorial/data/editorial-data";
import {
  EditorialCanvasLoader,
  ViewportCanvas,
} from "@/features/editorial/components/editorial-ui";
import { DeveloperAvatar } from "@/features/editorial/components/developer-avatar";

export function EditorialExperienceSection() {
  const [animationName, setAnimationName] =
    useState<DeveloperAnimationName>("idle");

  return (
    <section className="editorial-c-space my-20" id="work">
      <div className="text-editorial-text-600 w-full">
        <p className="editorial-head-text">My Work Experience</p>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {/* 3D Animated Developer Avatar */}
          <div className="bg-editorial-surface border-editorial-elevated col-span-1 min-h-[420px] rounded-lg border">
            <ViewportCanvas label="3D Developer Avatar">
              <ambientLight intensity={7} />
              <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} />
              <directionalLight position={[10, 10, 10]} intensity={1} />
              <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2} />

              <Suspense fallback={<EditorialCanvasLoader />}>
                <DeveloperAvatar
                  position-y={-3}
                  scale={3}
                  animationName={animationName}
                />
              </Suspense>
            </ViewportCanvas>
          </div>

          {/* Interactive Timeline Rows */}
          <div className="bg-editorial-surface border-editorial-elevated col-span-2 rounded-lg border">
            <div className="px-2.5 py-5 sm:px-5 sm:py-10">
              {EDITORIAL_WORK_EXPERIENCES.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setAnimationName(item.animation)}
                  onPointerOver={() => setAnimationName(item.animation)}
                  onPointerOut={() => setAnimationName("idle")}
                  className="group hover:bg-editorial-elevated grid cursor-pointer grid-cols-[auto_1fr] items-start gap-5 rounded-lg px-2.5 transition-all duration-500 ease-in-out sm:px-5"
                >
                  <div className="flex h-full flex-col items-center justify-start py-2">
                    <div className="bg-editorial-badge h-16 w-16 rounded-3xl p-2">
                      <Image
                        className="h-full w-full object-contain"
                        src={item.icon}
                        alt={item.name}
                        width={48}
                        height={48}
                      />
                    </div>
                    <div className="bg-editorial-elevated group-hover:bg-editorial-muted mt-4 h-full w-0.5 flex-1 group-last:hidden" />
                  </div>

                  <div className="px-2.5 py-5 sm:p-5">
                    <p className="text-editorial-text-800 font-bold">
                      {item.name}
                    </p>
                    <p className="mb-5 text-sm">
                      {item.pos} — <span>{item.duration}</span>
                    </p>
                    <p className="group-hover:text-editorial-text transition-all duration-500 ease-in-out">
                      {item.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
