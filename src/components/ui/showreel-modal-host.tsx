"use client";

import { QuickTimePlayer } from "@/components/ui/quicktime-player";
import { useWindowStore } from "@/features/window-manager";

/**
 * Single global QuickTime X Showreel modal host controlled via `useWindowStore`.
 * Lets Desktop Widget, Mobile Widget, Terminal `showreel`, and `Cmd+K` Spotlight
 * all open the same player seamlessly.
 */
export function ShowreelModalHost() {
  const showreelOpen = useWindowStore((s) => s.showreelOpen);
  const closeShowreel = useWindowStore((s) => s.closeShowreel);

  return (
    <QuickTimePlayer
      open={showreelOpen}
      onClose={closeShowreel}
      layoutId="showreel-player-desktop"
    />
  );
}
