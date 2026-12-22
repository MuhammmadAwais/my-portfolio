"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useWindowStore } from "@/features/window-manager";
import { EditorialNavbar } from "@/features/editorial/sections/editorial-navbar";
import { EditorialContact } from "@/features/editorial/sections/editorial-contact";
import { EditorialFooter } from "@/features/editorial/sections/editorial-footer";

/**
 * Dedicated `/contact` route shell hosting the macOS-terminal-framed
 * `EditorialContact` form (wired to live `POST /api/contact`) with Obsidian
 * Dark navigation back to `/editorial` or `/` macOS Desktop and the `AWAIS` footer.
 */
export function EditorialContactPage() {
  const router = useRouter();
  const setViewMode = useWindowStore((s) => s.setViewMode);

  const handleSwitchToOs = () => {
    setViewMode("os");
    router.push("/");
  };

  return (
    <div className="bg-editorial-bg text-editorial-text min-h-screen w-full overflow-x-hidden font-sans transition-colors duration-300">
      <EditorialNavbar
        onSwitchToOs={handleSwitchToOs}
        sectionPrefix="/editorial"
      />
      <main className="relative mx-auto max-w-7xl pt-24 sm:pt-28">
        <EditorialContact />
        <EditorialFooter sectionPrefix="/editorial" />
      </main>
    </div>
  );
}
