"use client";

import * as React from "react";
import { Check, Flag } from "lucide-react";
import { TECH_STACK } from "@/config/portfolio-data";
import { WindowFrame } from "@/features/window-manager";

/**
 * Baseline macOS Terminal window (`terminal`), matching Figma screen 09:
 * `@awais % show techstack` categorized matrix with green checkmarks
 * and render-time status footer. Upgraded to live CLI in Sub-Phase 3.2.
 */
export function TerminalWindow() {
  return (
    <WindowFrame
      id="terminal"
      bodyClassName="bg-window-solid/90 p-5 font-mono text-[13px] text-text-primary"
    >
      <div className="space-y-4">
        <p className="text-text-primary">
          <span className="font-semibold">@awais %</span>{" "}
          <span className="text-text-secondary">show techstack</span>
        </p>

        <div className="space-y-2">
          <div className="text-text-secondary grid grid-cols-[150px_1fr] gap-3 px-1 text-xs font-semibold">
            <span className="pl-5">Category</span>
            <span>Technologies</span>
          </div>

          <div className="border-divider border-t border-dashed" />

          <ul className="space-y-2 py-1">
            {TECH_STACK.map((group) => (
              <li
                key={group.category}
                className="grid grid-cols-[150px_1fr] items-baseline gap-3 px-1 text-xs sm:text-[13px]"
              >
                <span className="text-terminal-green inline-flex items-center gap-2 font-medium">
                  <Check className="size-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{group.category}</span>
                </span>
                <span className="text-text-primary/90">
                  {group.items.join(", ")}
                </span>
              </li>
            ))}
          </ul>

          <div className="border-divider border-t border-dashed" />
        </div>

        <div className="space-y-1.5 text-xs">
          <p className="text-terminal-green flex items-center gap-2">
            <Check className="size-3.5 shrink-0" aria-hidden="true" />
            <span>
              {TECH_STACK.length} of {TECH_STACK.length} stacks loaded
              successfully (100%)
            </span>
          </p>
          <p className="text-text-secondary flex items-center gap-2">
            <Flag className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="tabular-nums">Render time: 6ms</span>
          </p>
        </div>

        <p className="text-text-primary pt-1">
          <span className="font-semibold">@awais %</span>{" "}
          <span className="text-text-muted">github stats</span>
          <span
            aria-hidden="true"
            className="bg-text-primary ml-1 inline-block h-3.5 w-1.5 align-middle opacity-75"
          />
        </p>
      </div>
    </WindowFrame>
  );
}
