"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { LazyMotion } from "motion/react";
import { EditorialNavbar } from "@/features/editorial/sections/editorial-navbar";
import { EditorialContact } from "@/features/editorial/sections/editorial-contact";
import { EditorialFooter } from "@/features/editorial/sections/editorial-footer";

const loadMotionFeatures = () =>
  import("@/features/editorial/components/motion-features").then(
    (mod) => mod.default
  );

/**
 * Dedicated `/contact` route shell hosting the macOS-terminal-framed
 * `EditorialContact` form (wired to live `POST /api/contact`) with navigation
 * back to `/` Portfolio or `/os` Awais OS and the `AWAIS` footer.
 */
export function EditorialContactPage() {
  const router = useRouter();

  const handleSwitchToOs = () => {
    router.push("/os");
  };

  return (
    <LazyMotion features={loadMotionFeatures}>
      <div className="bg-editorial-bg text-editorial-text min-h-screen w-full overflow-x-hidden font-sans transition-colors duration-300">
        <EditorialNavbar onSwitchToOs={handleSwitchToOs} sectionPrefix="/" />
        <main className="relative mx-auto max-w-7xl pt-24 sm:pt-28">
          <EditorialContact />
          <EditorialFooter sectionPrefix="/" />
        </main>
      </div>
    </LazyMotion>
  );
}
