"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Flag,
  MapPin,
  Search,
  Send,
  Share2,
} from "lucide-react";
import {
  ABOUT_PROFILE,
  BLOG_POSTS,
  DEMO_PROJECTS,
  GALLERY_PHOTOS,
  RESUME_DATA,
  SOCIAL_LINKS,
  TECH_STACK,
} from "@/config/portfolio-data";
import type { BlogPostItem, PortfolioProject } from "@/types";

export type MobileAppId =
  "projects" | "about" | "skills" | "photos" | "blogs" | "resume" | "contact";

function MobileProjectsView() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);

  if (selected) {
    return (
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="text-os-accent inline-flex items-center gap-1 text-xs font-medium"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          All Projects
        </button>

        <div className="border-divider relative aspect-video w-full overflow-hidden rounded-xl border">
          <Image
            src={selected.posterImage}
            alt={selected.name}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="text-text-muted font-mono text-[11px]">
            {selected.role} · {selected.year}
          </p>
          <h3 className="text-text-primary mt-0.5 text-base font-semibold">
            {selected.name}
          </h3>
          <p className="text-text-secondary mt-1.5 text-xs leading-relaxed">
            {selected.caseStudy.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {selected.stack.map((tech) => (
            <span
              key={tech}
              className="border-divider bg-surface-muted text-text-secondary rounded-md border px-2 py-0.5 text-[11px]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="border-divider bg-surface-muted/70 space-y-2 rounded-xl border p-3.5 text-xs">
          <p className="text-text-primary font-semibold">Key Outcomes</p>
          <ul className="space-y-1.5">
            {selected.caseStudy.metrics.map((m) => (
              <li
                key={m.label}
                className="flex items-center justify-between gap-2"
              >
                <span className="text-text-secondary">{m.label}</span>
                <span className="text-os-accent font-mono font-semibold">
                  {m.value}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-2">
          <Link
            href={`/projects/${selected.slug}`}
            className="bg-os-accent text-os-accent-foreground flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold"
          >
            <span>Open Full Case Study</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </Link>
          <a
            href={selected.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-divider bg-surface text-text-primary flex w-full items-center justify-center gap-2 rounded-xl border py-2 text-xs font-medium"
          >
            <span>View Repository / Live Link</span>
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    );
  }

  const q = query.trim().toLowerCase();
  const filtered = DEMO_PROJECTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.shortName.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search
          className="text-text-muted pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2"
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search projects or stack…"
          aria-label="Search projects"
          className="border-divider bg-surface text-text-primary placeholder:text-text-muted focus-visible:outline-ring h-9 w-full rounded-xl border pr-3 pl-9 text-xs focus-visible:outline-2"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        {filtered.map((project) => (
          <button
            key={project.id}
            type="button"
            onClick={() => setSelected(project)}
            className="border-divider bg-surface-muted/75 hover:bg-surface-elevated flex flex-col items-center rounded-2xl border p-3.5 text-center transition-colors active:scale-97"
          >
            <Image
              src={project.icon}
              alt=""
              width={48}
              height={48}
              className="size-12 object-contain"
            />
            <span className="text-text-primary mt-2 text-xs font-semibold">
              {project.shortName}
            </span>
            <span className="text-text-muted mt-0.5 text-[10px]">
              {project.year}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

function MobileAboutView() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3.5">
        <div className="border-glass-highlight bg-surface-elevated flex size-14 shrink-0 items-center justify-center rounded-full border p-2">
          <Image
            src={ABOUT_PROFILE.avatarImage}
            alt={ABOUT_PROFILE.name}
            width={40}
            height={40}
            className="size-9 object-contain"
          />
        </div>
        <div>
          <h3 className="text-text-primary text-sm font-semibold">
            {ABOUT_PROFILE.name}
          </h3>
          <p className="text-os-accent text-xs font-medium">
            {ABOUT_PROFILE.role}
          </p>
          <p className="text-text-muted mt-1 flex items-center gap-2 text-[11px]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="size-3" aria-hidden="true" />
              {ABOUT_PROFILE.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Clock className="size-3" aria-hidden="true" />
              {ABOUT_PROFILE.timezone}
            </span>
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {ABOUT_PROFILE.bio.map((p) => (
          <p key={p} className="text-text-secondary text-xs leading-relaxed">
            {p}
          </p>
        ))}
      </div>

      <ul className="space-y-2">
        {ABOUT_PROFILE.highlights.map((item) => (
          <li
            key={item}
            className="border-divider bg-surface-muted/75 text-text-primary rounded-xl border px-3 py-2 text-xs"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileSkillsView() {
  return (
    <div className="space-y-4 font-mono text-xs">
      <p className="text-text-primary">
        <span className="font-semibold">@awais %</span>{" "}
        <span className="text-text-secondary">show techstack</span>
      </p>

      <div className="border-divider space-y-3 border-y border-dashed py-3">
        {TECH_STACK.map((group) => (
          <div key={group.category} className="space-y-1">
            <p className="text-terminal-green flex items-center gap-1.5 font-semibold">
              <Check className="size-3.5 shrink-0" aria-hidden="true" />
              <span>{group.category}</span>
            </p>
            <p className="text-text-secondary pl-5 leading-relaxed">
              {group.items.join(", ")}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-1 text-[11px]">
        <p className="text-terminal-green flex items-center gap-1.5">
          <Check className="size-3.5" aria-hidden="true" />
          <span>
            {TECH_STACK.length} of {TECH_STACK.length} stacks loaded (100%)
          </span>
        </p>
        <p className="text-text-secondary flex items-center gap-1.5">
          <Flag className="size-3.5" aria-hidden="true" />
          <span className="tabular-nums">Render time: 6ms</span>
        </p>
      </div>
    </div>
  );
}

function MobilePhotosView() {
  const [zoomed, setZoomed] = useState<(typeof GALLERY_PHOTOS)[number] | null>(
    null
  );

  if (zoomed) {
    return (
      <div className="space-y-3">
        <button
          type="button"
          onClick={() => setZoomed(null)}
          className="text-os-accent inline-flex items-center gap-1 text-xs font-medium"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          All Photos
        </button>
        <div className="border-divider relative aspect-[4/3] w-full overflow-hidden rounded-2xl border">
          <Image
            src={zoomed.img}
            alt={zoomed.title}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <p className="text-text-primary text-xs font-medium">{zoomed.title}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-2.5">
      {GALLERY_PHOTOS.map((photo) => (
        <button
          key={photo.id}
          type="button"
          onClick={() => setZoomed(photo)}
          className="border-divider bg-surface-muted relative aspect-square overflow-hidden rounded-xl border"
        >
          <Image
            src={photo.img}
            alt={photo.title}
            fill
            sizes="50vw"
            className="object-cover"
          />
        </button>
      ))}
    </div>
  );
}

function MobileBlogsView() {
  const [selected, setSelected] = useState<BlogPostItem | null>(null);

  if (selected) {
    return (
      <article className="space-y-4">
        <button
          type="button"
          onClick={() => setSelected(null)}
          className="text-os-accent inline-flex items-center gap-1 text-xs font-medium"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          All Articles
        </button>
        <p className="text-text-muted text-[11px]">
          {selected.date} · {selected.readTime}
        </p>
        <h3 className="text-text-primary text-base font-bold">
          {selected.title}
        </h3>
        <div className="border-divider relative aspect-video w-full overflow-hidden rounded-xl border">
          <Image
            src={selected.image}
            alt={selected.title}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <p className="text-text-secondary text-xs leading-relaxed">
          {selected.excerpt}
        </p>
      </article>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-os-danger text-sm font-bold">My Developer Blog</h3>
      <ul className="space-y-3">
        {BLOG_POSTS.map((post) => (
          <li key={post.id}>
            <button
              type="button"
              onClick={() => setSelected(post)}
              className="border-divider bg-surface-muted/70 flex w-full items-start gap-3 rounded-xl border p-3 text-left"
            >
              <Image
                src={post.image}
                alt={post.title}
                width={64}
                height={64}
                className="border-divider size-16 shrink-0 rounded-lg border object-cover"
              />
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-text-muted text-[10px]">{post.date}</p>
                <p className="text-text-primary text-xs leading-snug font-semibold">
                  {post.title}
                </p>
                <span className="text-os-accent inline-flex items-center gap-0.5 text-[11px] font-medium">
                  Read article
                  <ChevronRight className="size-3" aria-hidden="true" />
                </span>
              </div>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileResumeView() {
  return (
    <div className="space-y-4">
      <div className="border-divider bg-surface rounded-2xl border p-4">
        <div className="bg-os-accent mb-2.5 h-1 w-10 rounded-full" />
        <h3 className="text-text-primary text-base font-bold">
          {RESUME_DATA.name}
        </h3>
        <p className="text-os-accent text-xs font-medium">
          {RESUME_DATA.title}
        </p>
        <p className="text-text-secondary mt-2 text-xs leading-relaxed">
          {RESUME_DATA.summary}
        </p>
      </div>

      <div className="space-y-2.5">
        <h4 className="text-text-muted text-[10px] font-semibold tracking-wider uppercase">
          Experience
        </h4>
        {RESUME_DATA.experience.map((exp) => (
          <div
            key={exp.role}
            className="border-divider bg-surface-muted/70 rounded-xl border p-3.5"
          >
            <p className="text-text-primary text-xs font-semibold">
              {exp.role}
            </p>
            <p className="text-text-muted mt-0.5 font-mono text-[10px]">
              {exp.company} · {exp.period}
            </p>
            <ul className="text-text-secondary mt-2 list-disc space-y-1 pl-4 text-xs">
              {exp.highlights.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function MobileContactView() {
  const [copied, setCopied] = useState(false);

  const linkedinLink =
    SOCIAL_LINKS.find((s) => s.id === "linkedin")?.href ??
    "https://linkedin.com";
  const instagramLink =
    SOCIAL_LINKS.find((s) => s.id === "instagram")?.href ??
    "https://www.instagram.com/awaisbusinessofficial/";

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-text-primary text-base font-semibold">
          Let&apos;s Connect
        </h3>
        <p className="text-text-secondary mt-1 text-xs leading-relaxed">
          Got an idea? A product to engineer? Reach out anytime.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <a
          href={`mailto:${RESUME_DATA.email}?subject=Project%20Inquiry`}
          className="bg-os-danger text-os-accent-foreground flex h-22 flex-col justify-between rounded-2xl p-3.5 text-xs font-semibold"
        >
          <Calendar className="size-4" aria-hidden="true" />
          <span>Schedule a call</span>
        </a>
        <a
          href={`mailto:${RESUME_DATA.email}`}
          className="bg-terminal-green text-os-accent-foreground flex h-22 flex-col justify-between rounded-2xl p-3.5 text-xs font-semibold"
        >
          <Send className="size-4" aria-hidden="true" />
          <span>Email me</span>
        </a>
        <a
          href={instagramLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-os-warning text-canvas flex h-22 flex-col justify-between rounded-2xl p-3.5 text-xs font-semibold"
        >
          <Share2 className="size-4" aria-hidden="true" />
          <span>Instagram</span>
        </a>
        <a
          href={linkedinLink}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-os-accent text-os-accent-foreground flex h-22 flex-col justify-between rounded-2xl p-3.5 text-xs font-semibold"
        >
          <Image
            src="/assets/icons/linkedin.svg"
            alt=""
            width={16}
            height={16}
            className="size-4 object-contain"
          />
          <span>LinkedIn</span>
        </a>
      </div>

      <button
        type="button"
        onClick={handleCopy}
        className="border-divider bg-surface text-text-primary flex w-full items-center justify-between rounded-xl border px-3.5 py-2.5 text-xs font-medium"
      >
        <span className="truncate font-mono">{RESUME_DATA.email}</span>
        <span className="inline-flex shrink-0 items-center gap-1">
          {copied ? (
            <>
              <Check
                className="text-terminal-green size-3.5"
                aria-hidden="true"
              />
              Copied
            </>
          ) : (
            <>
              <Copy className="size-3.5" aria-hidden="true" />
              Copy
            </>
          )}
        </span>
      </button>
    </div>
  );
}

export function MobileAppContent({ appId }: { appId: MobileAppId }) {
  switch (appId) {
    case "projects":
      return <MobileProjectsView />;
    case "about":
      return <MobileAboutView />;
    case "skills":
      return <MobileSkillsView />;
    case "photos":
      return <MobilePhotosView />;
    case "blogs":
      return <MobileBlogsView />;
    case "resume":
      return <MobileResumeView />;
    case "contact":
      return <MobileContactView />;
  }
}
