"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Copy,
  PanelLeft,
  Plus,
  Search,
  Share,
  Shield,
} from "lucide-react";
import { BLOG_POSTS } from "@/config/portfolio-data";
import { WindowFrame } from "@/features/window-manager";
import type { BlogPostItem } from "@/types";

/**
 * macOS Safari Articles / Blog window (`safari`), matching Figma screen 08:
 * native Safari address toolbar + "My Developer Blog" feed & inline reader.
 */
export function SafariWindow() {
  const [query, setQuery] = useState("");
  const [selectedPost, setSelectedPost] = useState<BlogPostItem | null>(null);

  const normalizedQuery = query.trim().toLowerCase();
  const filteredPosts = BLOG_POSTS.filter(
    (post) =>
      !normalizedQuery ||
      post.title.toLowerCase().includes(normalizedQuery) ||
      post.excerpt.toLowerCase().includes(normalizedQuery) ||
      post.date.toLowerCase().includes(normalizedQuery)
  );

  const headerContent = (
    <div className="flex w-full items-center justify-between gap-2">
      <div className="text-text-secondary flex items-center gap-1" data-no-drag>
        <span
          className="hidden p-1 opacity-70 sm:inline-flex"
          aria-hidden="true"
        >
          <PanelLeft className="size-3.5" />
        </span>
        <button
          type="button"
          onClick={() => setSelectedPost(null)}
          disabled={!selectedPost}
          aria-label="Back to articles"
          className="hover:bg-surface-elevated/70 hover:text-text-primary focus-visible:outline-ring rounded-md p-1 transition-colors focus-visible:outline-2 disabled:pointer-events-none disabled:opacity-35"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </button>
        <button
          type="button"
          disabled
          aria-label="Forward"
          className="rounded-md p-1 opacity-35"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex min-w-0 flex-1 items-center justify-center gap-2"
        data-no-drag
      >
        <Shield
          className="text-text-muted hidden size-3.5 shrink-0 sm:block"
          aria-hidden="true"
        />
        <div className="relative w-full max-w-sm">
          <Search
            className="text-text-muted pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              if (selectedPost) setSelectedPost(null);
            }}
            placeholder="Search or enter website name"
            aria-label="Search articles or enter website name"
            className="border-divider bg-surface/65 text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-7 w-full rounded-lg border pr-3 pl-8 text-xs focus-visible:outline-2"
          />
        </div>
      </div>

      <div
        className="text-text-secondary hidden items-center gap-1.5 sm:flex"
        aria-hidden="true"
      >
        <Share className="size-3.5 opacity-70" />
        <Plus className="size-3.5 opacity-70" />
        <Copy className="size-3.5 opacity-70" />
      </div>
    </div>
  );

  return (
    <WindowFrame
      id="safari"
      headerContent={headerContent}
      bodyClassName="bg-window-solid/80 p-6 sm:p-8"
    >
      {selectedPost ? (
        <article className="mx-auto max-w-xl space-y-5">
          <button
            type="button"
            onClick={() => setSelectedPost(null)}
            className="text-os-accent focus-visible:outline-ring inline-flex items-center gap-1.5 text-xs font-medium hover:underline focus-visible:outline-2"
          >
            <ArrowLeft className="size-3.5" aria-hidden="true" />
            All Developer Posts
          </button>

          <div className="space-y-2">
            <p className="text-text-muted text-xs font-medium">
              {selectedPost.date} · {selectedPost.readTime}
            </p>
            <h3 className="text-text-primary text-xl font-bold tracking-tight">
              {selectedPost.title}
            </h3>
          </div>

          <div className="border-divider relative aspect-video w-full overflow-hidden rounded-xl border">
            <Image
              src={selectedPost.image}
              alt={selectedPost.title}
              fill
              sizes="(max-width: 768px) 100vw, 580px"
              className="object-cover"
            />
          </div>

          <div className="text-text-secondary space-y-3 text-sm leading-relaxed">
            <p>{selectedPost.excerpt}</p>
            <p>
              This article preview uses demo editorial copy while the
              interactive portfolio architecture is being assembled. Full
              technical write-ups and linked case studies will be connected in
              Phase 2 and Phase 5.
            </p>
          </div>
        </article>
      ) : (
        <div className="mx-auto max-w-xl space-y-6">
          <h3 className="text-os-danger text-lg font-bold tracking-tight">
            My Developer Blog
          </h3>

          {filteredPosts.length > 0 ? (
            <ul className="space-y-5">
              {filteredPosts.map((post) => (
                <li key={post.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(post)}
                    className="hover:bg-surface-muted/70 focus-visible:outline-ring group flex w-full items-start gap-4 rounded-xl p-2 text-left transition-colors focus-visible:outline-2"
                  >
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={80}
                      height={80}
                      className="border-divider size-20 shrink-0 rounded-xl border object-cover"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <p className="text-text-muted text-[11px] font-medium">
                        {post.date} · {post.readTime}
                      </p>
                      <h4 className="text-text-primary text-sm leading-snug font-semibold">
                        {post.title}
                      </h4>
                      <span className="text-os-accent inline-flex items-center gap-1 pt-0.5 text-xs font-medium group-hover:underline">
                        Check out the full post
                        <ChevronRight className="size-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="py-10 text-center">
              <p className="text-text-secondary text-sm">
                No articles match &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setQuery("")}
                className="text-os-accent mt-2 text-xs font-medium hover:underline"
              >
                Reset search
              </button>
            </div>
          )}
        </div>
      )}
    </WindowFrame>
  );
}
