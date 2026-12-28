"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { Eye, Heart } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface ProjectMetricsBarProps {
  slug: string;
}

/**
 * Live Case Study view & appreciation bar backed by `/api/projects/[slug]/metrics`,
 * recording a single unique view per browser session via `sessionStorage`.
 */
export function ProjectMetricsBar({ slug }: ProjectMetricsBarProps) {
  const [viewsCount, setViewsCount] = useState<number | null>(null);
  const [likesCount, setLikesCount] = useState<number | null>(null);
  const [liked, setLiked] = useState(false);
  const [liking, setLiking] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const storageKey = `portfolio:viewed:${slug}`;
    const alreadyViewed =
      typeof window !== "undefined" &&
      window.sessionStorage.getItem(storageKey) === "1";

    const run = async () => {
      try {
        const res = alreadyViewed
          ? await fetch(`/api/projects/${slug}/metrics`)
          : await fetch(`/api/projects/${slug}/metrics`, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ action: "view" }),
            });

        if (!res.ok) return;
        const json = (await res.json()) as {
          data?: { viewsCount?: number; likesCount?: number };
        };
        if (cancelled || !json.data) return;

        setViewsCount(json.data.viewsCount ?? 0);
        setLikesCount(json.data.likesCount ?? 0);

        if (!alreadyViewed && typeof window !== "undefined") {
          window.sessionStorage.setItem(storageKey, "1");
        }
      } catch {
        // Non-blocking telemetry
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const handleLike = async () => {
    if (liking) return;
    setLiking(true);
    setLiked(true);
    setLikesCount((c) => (c ?? 0) + 1);
    trackEvent("project_appreciated", { slug });

    try {
      const res = await fetch(`/api/projects/${slug}/metrics`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "like" }),
      });
      if (res.ok) {
        const json = (await res.json()) as {
          data?: { viewsCount?: number; likesCount?: number };
        };
        if (json.data) {
          setViewsCount(json.data.viewsCount ?? 0);
          setLikesCount(json.data.likesCount ?? 0);
        }
      }
    } catch {
      // Keep optimistic count
    } finally {
      setLiking(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      <span className="border-divider bg-surface-muted/80 text-text-secondary inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] tabular-nums">
        <Eye className="size-3" aria-hidden="true" />
        <span className="sr-only">Case study views: </span>
        <span>{viewsCount === null ? "—" : viewsCount}</span>
      </span>

      <button
        type="button"
        onClick={() => void handleLike()}
        disabled={liking}
        aria-pressed={liked}
        className={cn(
          "focus-visible:outline-ring inline-flex min-h-6 items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium tabular-nums transition-colors focus-visible:outline-2",
          liked
            ? "border-os-danger/40 bg-os-accent-soft text-os-danger"
            : "border-divider bg-surface-muted/80 text-text-secondary hover:bg-surface-elevated hover:text-text-primary"
        )}
      >
        <Heart
          className={cn("size-3", liked && "fill-os-danger")}
          aria-hidden="true"
        />
        <span className="sr-only">Appreciate case study: </span>
        <span>{likesCount === null ? "—" : likesCount}</span>
        <span className="sr-only"> appreciations</span>
      </button>
    </div>
  );
}
