"use client";

import * as React from "react";
import { useRef, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CalendarPlus,
  Check,
  ChevronRight,
  Clock,
  Copy,
  ExternalLink,
  Folder,
  Images,
  LayoutGrid,
  List,
  Loader2,
  Mail,
  MessageCircle,
  Search,
  Send,
  Share2,
  Sparkles,
  Terminal,
  X,
} from "lucide-react";
import {
  ABOUT_PROFILE,
  DEMO_PROJECTS,
  RESUME_DATA,
  SOCIAL_LINKS,
  TECH_STACK,
} from "@/config/portfolio-data";
import { SITE_CONFIG } from "@/config/site";
import type {
  IosPhotoViewerItem,
  IosPhotoViewerPayload,
  IosTextViewerPayload,
} from "@/features/mobile-shell/components/ios-quick-look";
import {
  IosAppIcon,
  IosNavBar,
  IosTabBar,
  type IosTabItem,
} from "@/features/mobile-shell/components/ios-ui";
import { cn } from "@/lib/utils";
import type { PortfolioProject, ProjectFileItem } from "@/types";

const DynamicIosPhotosView = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-photos-view").then(
      (m) => m.IosPhotosView
    ),
  { ssr: false }
);

const DynamicIosSafariView = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-safari-view").then(
      (m) => m.IosSafariView
    ),
  { ssr: false }
);

const DynamicIosResumeView = dynamic(
  () =>
    import("@/features/mobile-shell/components/ios-resume-view").then(
      (m) => m.IosResumeView
    ),
  { ssr: false }
);

export type MobileAppId =
  "projects" | "about" | "skills" | "photos" | "safari" | "resume" | "contact";

export type ContactTab = "message" | "schedule";

export interface MobileAppContentProps {
  appId: MobileAppId;
  safariInitialSlug: string | null;
  contactInitialTab: ContactTab;
  onOpenSafari: (slug?: string | null) => void;
  onOpenResume: () => void;
  onOpenPhotoViewer: (payload: IosPhotoViewerPayload) => void;
  onOpenTextViewer: (payload: IosTextViewerPayload) => void;
  onClose: () => void;
}

const SCROLL_BODY = "min-h-0 flex-1 overflow-y-auto";

function AvatarBadge({ size = 68 }: { size?: number }) {
  return (
    <span
      className="border-divider bg-surface-elevated flex shrink-0 items-center justify-center overflow-hidden rounded-full border"
      style={{ width: size, height: size }}
    >
      <Image
        src={ABOUT_PROFILE.avatarImage}
        alt={ABOUT_PROFILE.name}
        width={size}
        height={size}
        className="size-1/2 object-contain"
      />
    </span>
  );
}

/* ───────────── 1. iOS Files App: Work, UI & Mockups, About ───────────── */

type FilesTab = "work" | "about";
type FilesLayout = "grid" | "list";

function FolderGlyph({ small = false }: { small?: boolean }) {
  return (
    <Image
      src="/assets/ios/folder.svg"
      alt=""
      width={small ? 32 : 64}
      height={small ? 26 : 52}
      className={
        small
          ? "h-[26px] w-[32px] shrink-0 object-contain"
          : "h-[52px] w-[64px] object-contain"
      }
    />
  );
}

function fileGlyph(file: ProjectFileItem, small = false) {
  const dim = small ? 30 : 52;
  const cls = small
    ? "size-[30px] shrink-0 object-contain"
    : "size-[52px] object-contain";

  switch (file.fileType) {
    case "casestudy":
      return <FolderGlyph small={small} />;
    case "url":
      return <IosAppIcon src="/assets/ios/safari.svg" size={small ? 30 : 54} />;
    case "img":
      return (
        <Image
          src="/assets/apps/image.png"
          alt=""
          width={dim}
          height={dim}
          className={cls}
        />
      );
    case "fig":
      return (
        <Image
          src="/assets/apps/figma.png"
          alt=""
          width={dim}
          height={dim}
          className={cls}
        />
      );
    default:
      return (
        <Image
          src="/assets/apps/txt.png"
          alt=""
          width={dim}
          height={dim}
          className={cls}
        />
      );
  }
}

interface FileEntryProps {
  label: string;
  subtitle?: string;
  icon: React.ReactNode;
  layout: FilesLayout;
  onClick?: () => void;
  href?: string;
}

function FileEntry({
  label,
  subtitle,
  icon,
  layout,
  onClick,
  href,
}: FileEntryProps) {
  const isGrid = layout === "grid";

  const inner = isGrid ? (
    <>
      <span className="flex h-[64px] items-center justify-center">{icon}</span>
      <span className="text-text-primary mt-1.5 line-clamp-2 text-center text-[12.5px] leading-[16px] font-medium text-balance">
        {label}
      </span>
      {subtitle ? (
        <span className="text-text-muted mt-0.5 text-[10.5px]">{subtitle}</span>
      ) : null}
    </>
  ) : (
    <>
      <span className="flex size-9 shrink-0 items-center justify-center">
        {icon}
      </span>
      <span className="min-w-0 flex-1">
        <span className="text-text-primary block truncate text-[14.5px] font-medium">
          {label}
        </span>
        {subtitle ? (
          <span className="text-text-muted block truncate text-[11.5px]">
            {subtitle}
          </span>
        ) : null}
      </span>
      <ChevronRight
        className="text-text-muted size-4 shrink-0"
        aria-hidden="true"
      />
    </>
  );

  const cls = isGrid
    ? "focus-visible:outline-ring flex w-full flex-col items-center rounded-xl px-1 py-1.5 focus-visible:outline-2 active:opacity-60"
    : "focus-visible:outline-ring flex w-full items-center gap-3 px-2 py-2.5 text-left focus-visible:outline-2 active:opacity-60";

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {inner}
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={cls}>
      {inner}
    </button>
  );
}

const FILES_TABS: readonly IosTabItem<FilesTab>[] = [
  {
    id: "work",
    label: "Work",
    icon: <Folder className="size-6" fill="currentColor" aria-hidden="true" />,
  },
  {
    id: "about",
    label: "About Me",
    icon: <Clock className="size-6" aria-hidden="true" />,
  },
];

function buildProjectMockupItems(
  project: PortfolioProject
): readonly IosPhotoViewerItem[] {
  const slides = project.caseStudy.gallerySlides ?? [];
  if (slides.length > 0) {
    return slides.map((s) => ({
      id: s.id,
      title: s.title,
      imageUrl: s.image,
      caption: s.caption,
      tag: s.tag,
      projectSlug: project.slug,
      projectName: project.name,
      year: project.year,
    }));
  }
  return [
    {
      id: `${project.slug}-poster`,
      title: project.name,
      imageUrl: project.posterImage,
      caption: project.tagline,
      projectSlug: project.slug,
      projectName: project.name,
      year: project.year,
    },
  ];
}

function MobileProjectsView({
  onOpenSafari,
  onOpenResume,
  onOpenPhotoViewer,
  onOpenTextViewer,
  onClose,
}: {
  onOpenSafari: (slug?: string | null) => void;
  onOpenResume: () => void;
  onOpenPhotoViewer: (payload: IosPhotoViewerPayload) => void;
  onOpenTextViewer: (payload: IosTextViewerPayload) => void;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<FilesTab>("work");
  const [layout, setLayout] = useState<FilesLayout>("grid");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [inMockups, setInMockups] = useState(false);

  const q = query.trim().toLowerCase();
  const projects = DEMO_PROJECTS.filter(
    (p) =>
      !q ||
      p.shortName.toLowerCase().includes(q) ||
      p.name.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  const selectedMockups = selected
    ? buildProjectMockupItems(selected).filter(
        (m) =>
          !q ||
          m.title.toLowerCase().includes(q) ||
          (m.tag?.toLowerCase().includes(q) ?? false) ||
          (m.caption?.toLowerCase().includes(q) ?? false)
      )
    : [];

  const filteredProjectFiles = selected
    ? selected.files.filter(
        (f) =>
          !q ||
          f.name.toLowerCase().includes(q) ||
          f.fileType.toLowerCase().includes(q)
      )
    : [];

  const goBack = () => {
    if (inMockups) {
      setInMockups(false);
    } else if (selected) {
      setSelected(null);
    } else {
      onClose();
    }
  };

  const navTitle =
    tab === "about"
      ? "About Me"
      : inMockups && selected
        ? "UI & Mockups"
        : selected
          ? selected.shortName
          : "Work";

  const backLabel = inMockups ? "Back" : selected ? "Work" : "Home";

  const openProjectImage = (
    file: ProjectFileItem,
    project: PortfolioProject
  ) => {
    const projectImages: IosPhotoViewerItem[] = project.files
      .filter((f) => f.fileType === "img" && Boolean(f.imageUrl))
      .map((f) => ({
        id: f.id,
        title: f.name,
        imageUrl: f.imageUrl!,
        caption: project.tagline,
        projectSlug: project.slug,
        projectName: project.name,
        year: project.year,
      }));
    const idx = Math.max(
      0,
      projectImages.findIndex((i) => i.id === file.id)
    );
    if (projectImages.length > 0) {
      onOpenPhotoViewer({ items: projectImages, initialIndex: idx });
    }
  };

  return (
    <>
      <IosNavBar
        title={navTitle}
        backLabel={backLabel}
        onBack={goBack}
        right={
          tab === "work" ? (
            <button
              type="button"
              onClick={() =>
                setLayout((cur) => (cur === "grid" ? "list" : "grid"))
              }
              aria-label={
                layout === "grid"
                  ? "Switch to list view"
                  : "Switch to grid view"
              }
              className="text-os-accent focus-visible:outline-ring flex size-8 items-center justify-center rounded-lg focus-visible:outline-2 active:opacity-60"
            >
              {layout === "grid" ? (
                <List className="size-5.5" aria-hidden="true" />
              ) : (
                <LayoutGrid className="size-5" aria-hidden="true" />
              )}
            </button>
          ) : null
        }
      />

      {tab === "work" ? (
        <div className={cn(SCROLL_BODY, "px-4 pt-2 pb-6")}>
          {/* Clean Search Bar (Working Clear × Button, Zero Dead Mic) */}
          <div className="bg-surface-muted flex h-9 items-center gap-2 rounded-[10px] px-2.5 text-[15px]">
            <Search
              className="text-text-muted size-4 shrink-0"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                selected ? `Search in ${selected.shortName}…` : "Search work…"
              }
              aria-label="Search files and projects"
              className="text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent outline-none"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="text-text-muted flex size-5 items-center justify-center rounded-full"
              >
                <X className="size-3.5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          {selected && inMockups ? (
            /* Per-Project UI & Mockups Folder (All Screens Swipeable in Photo Viewer) */
            <div className="mt-4 space-y-3">
              <p className="text-text-muted px-1 text-[12px]">
                {selectedMockups.length} screens · Tap any screen to inspect &
                swipe
              </p>
              <div className="grid grid-cols-2 gap-2.5">
                {selectedMockups.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      onOpenPhotoViewer({
                        items: selectedMockups,
                        initialIndex: idx,
                      })
                    }
                    className="border-divider bg-surface-muted/70 focus-visible:outline-ring overflow-hidden rounded-[12px] border text-left focus-visible:outline-2 active:opacity-80"
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden">
                      <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        sizes="48vw"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="px-2.5 py-2">
                      <p className="text-text-primary truncate text-[12px] font-medium">
                        {item.title}
                      </p>
                      {item.tag ? (
                        <p className="text-text-muted truncate text-[10.5px]">
                          {item.tag}
                        </p>
                      ) : null}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ) : selected ? (
            /* Single Project Folder Contents */
            <div className="mt-5">
              <div
                className={
                  layout === "grid"
                    ? "grid grid-cols-3 gap-x-2.5 gap-y-5"
                    : "divide-divider divide-y"
                }
              >
                {/* Dedicated UI & Mockups Folder */}
                <FileEntry
                  label="UI & Mockups"
                  subtitle={`${selectedMockups.length} screens`}
                  icon={
                    <span className="relative flex items-center justify-center">
                      <FolderGlyph small={layout === "list"} />
                      {layout === "grid" ? (
                        <Images
                          className="text-os-accent-foreground/85 absolute mt-1 size-4"
                          aria-hidden="true"
                        />
                      ) : null}
                    </span>
                  }
                  layout={layout}
                  onClick={() => setInMockups(true)}
                />

                {filteredProjectFiles.map((file) => {
                  const glyph = fileGlyph(file, layout === "list");

                  if (file.fileType === "casestudy") {
                    return (
                      <FileEntry
                        key={file.id}
                        label={file.name}
                        subtitle="Open in Safari"
                        icon={glyph}
                        layout={layout}
                        onClick={() => onOpenSafari(selected.slug)}
                      />
                    );
                  }

                  if (file.fileType === "url" && file.href) {
                    return (
                      <FileEntry
                        key={file.id}
                        label={file.name}
                        subtitle="External Link"
                        icon={glyph}
                        layout={layout}
                        href={file.href}
                      />
                    );
                  }

                  if (file.fileType === "img" && file.imageUrl) {
                    return (
                      <FileEntry
                        key={file.id}
                        label={file.name}
                        subtitle="Preview Image"
                        icon={glyph}
                        layout={layout}
                        onClick={() => openProjectImage(file, selected)}
                      />
                    );
                  }

                  return (
                    <FileEntry
                      key={file.id}
                      label={file.name}
                      subtitle="Text Document"
                      icon={glyph}
                      layout={layout}
                      onClick={() =>
                        onOpenTextViewer({
                          title: file.name,
                          subtitle: `${selected.name} · ${selected.year}`,
                          paragraphs:
                            file.paragraphs && file.paragraphs.length > 0
                              ? file.paragraphs
                              : [selected.tagline],
                        })
                      }
                    />
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="bg-surface-muted text-text-secondary rounded-full px-2.5 py-1 text-[11px]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            /* Top-Level Work Directory */
            <div
              className={
                layout === "grid"
                  ? "mt-5 grid grid-cols-3 gap-x-2.5 gap-y-5"
                  : "divide-divider mt-3 divide-y"
              }
            >
              {projects.map((project) => (
                <FileEntry
                  key={project.id}
                  label={project.shortName}
                  subtitle={project.year}
                  icon={<FolderGlyph small={layout === "list"} />}
                  layout={layout}
                  onClick={() => {
                    setSelected(project);
                    setInMockups(false);
                  }}
                />
              ))}

              {!q ? (
                <FileEntry
                  label="Resume.pdf"
                  subtitle="PDF Document"
                  icon={
                    <Image
                      src="/assets/apps/pdf.png"
                      alt=""
                      width={layout === "list" ? 30 : 52}
                      height={layout === "list" ? 30 : 52}
                      className={
                        layout === "list"
                          ? "size-[30px] object-contain"
                          : "size-[52px] object-contain"
                      }
                    />
                  }
                  layout={layout}
                  onClick={onOpenResume}
                />
              ) : null}
            </div>
          )}
        </div>
      ) : (
        /* Files → About Me Quick Access (Bio.txt, Highlights.txt, Resume.pdf) */
        <div className={cn(SCROLL_BODY, "space-y-4 px-5 pt-4 pb-6")}>
          <div className="divide-divider border-divider bg-surface-muted/55 divide-y rounded-2xl border px-2">
            <FileEntry
              label="Bio.txt"
              subtitle="Engineering Story & Background"
              icon={
                <Image
                  src="/assets/apps/txt.png"
                  alt=""
                  width={30}
                  height={30}
                  className="size-[30px] object-contain"
                />
              }
              layout="list"
              onClick={() =>
                onOpenTextViewer({
                  title: "Bio.txt",
                  subtitle: ABOUT_PROFILE.role,
                  paragraphs: ABOUT_PROFILE.bio,
                })
              }
            />
            <FileEntry
              label="Highlights.txt"
              subtitle="Core Production Strengths"
              icon={
                <Image
                  src="/assets/apps/txt.png"
                  alt=""
                  width={30}
                  height={30}
                  className="size-[30px] object-contain"
                />
              }
              layout="list"
              onClick={() =>
                onOpenTextViewer({
                  title: "Highlights.txt",
                  subtitle: ABOUT_PROFILE.name,
                  paragraphs: ABOUT_PROFILE.highlights,
                })
              }
            />
            <FileEntry
              label="Resume.pdf"
              subtitle="Open Full PDF Viewer"
              icon={
                <Image
                  src="/assets/apps/pdf.png"
                  alt=""
                  width={30}
                  height={30}
                  className="size-[30px] object-contain"
                />
              }
              layout="list"
              onClick={onOpenResume}
            />
          </div>

          <div className="space-y-3">
            {RESUME_DATA.experience.map((exp) => (
              <div
                key={exp.role}
                className="border-divider bg-surface-muted/55 rounded-2xl border p-4"
              >
                <p className="text-text-primary text-[15px] font-semibold">
                  {exp.role}
                </p>
                <p className="text-text-muted mt-0.5 text-[12px]">
                  {exp.company} · {exp.period}
                </p>
                <ul className="text-text-secondary mt-2 list-disc space-y-1 pl-4 text-[13px] leading-[18px]">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      <IosTabBar
        tabs={FILES_TABS}
        active={tab}
        onChange={setTab}
        activeClassName="text-os-accent"
      />
    </>
  );
}

/* ───────────── 2. Cleaned About Me (General / Philosophy / Stack) ───────────── */

type AboutSegment = "general" | "philosophy" | "stack";

function MobileAboutView({
  onOpenResume,
  onClose,
}: {
  onOpenResume: () => void;
  onClose: () => void;
}) {
  const [segment, setSegment] = useState<AboutSegment>("general");

  return (
    <>
      <IosNavBar title="About Me" backLabel="Home" onBack={onClose} />

      {/* Native iOS Segmented Control */}
      <div className="px-4 pt-2 pb-3">
        <div className="bg-surface-muted grid grid-cols-3 rounded-[10px] p-1">
          {(
            [
              { id: "general", label: "General" },
              { id: "philosophy", label: "Philosophy" },
              { id: "stack", label: "Core Stack" },
            ] as const
          ).map((item) => {
            const active = segment === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSegment(item.id)}
                aria-pressed={active}
                className={cn(
                  "rounded-[8px] py-1.5 text-[12.5px] font-semibold transition-all",
                  active
                    ? "bg-surface text-text-primary shadow-xs"
                    : "text-text-secondary"
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className={cn(SCROLL_BODY, "px-5 pt-2 pb-8")}>
        {segment === "general" ? (
          <div className="space-y-5">
            <div className="flex items-center gap-3.5">
              <AvatarBadge size={64} />
              <div className="min-w-0">
                <h3 className="text-text-primary text-[19px] leading-tight font-bold">
                  {ABOUT_PROFILE.name}
                </h3>
                <p className="text-os-accent mt-0.5 text-[13px] font-medium">
                  {ABOUT_PROFILE.role}
                </p>
                <p className="text-text-muted mt-0.5 text-[12px]">
                  {ABOUT_PROFILE.location}
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {ABOUT_PROFILE.bio.map((para) => (
                <p
                  key={para}
                  className="text-text-secondary text-[15px] leading-[22px]"
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="divide-divider border-divider bg-surface-muted/55 divide-y rounded-2xl border px-4">
              <div className="flex items-center justify-between py-3 text-[13.5px]">
                <span className="text-text-muted">Availability</span>
                <span className="text-terminal-green font-medium">
                  Open to Remote & Global
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-[13.5px]">
                <span className="text-text-muted">Timezone</span>
                <span className="text-text-primary font-mono text-[12.5px]">
                  {ABOUT_PROFILE.timezone}
                </span>
              </div>
              <div className="flex items-center justify-between py-3 text-[13.5px]">
                <span className="text-text-muted">Shipped Builds</span>
                <span className="text-text-primary font-semibold">
                  15+ Production Apps
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="bg-os-accent text-os-accent-foreground flex h-11 w-full items-center justify-center rounded-xl text-[14.5px] font-semibold active:opacity-85"
            >
              View Resume.pdf
            </button>
          </div>
        ) : null}

        {segment === "philosophy" ? (
          <div className="space-y-3">
            <p className="text-text-muted text-[12px] font-semibold tracking-wider uppercase">
              Engineering Principles
            </p>
            {ABOUT_PROFILE.highlights.map((item, idx) => (
              <div
                key={item}
                className="border-divider bg-surface-muted/60 flex items-start gap-3 rounded-2xl border p-4"
              >
                <span className="bg-os-accent/15 text-os-accent mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold">
                  0{idx + 1}
                </span>
                <p className="text-text-primary text-[14.5px] leading-[21px]">
                  {item}
                </p>
              </div>
            ))}
          </div>
        ) : null}

        {segment === "stack" ? (
          <div className="space-y-3.5">
            {TECH_STACK.map((group) => (
              <div
                key={group.category}
                className="border-divider bg-surface-muted/55 space-y-2 rounded-2xl border p-4"
              >
                <p className="text-text-muted font-mono text-[11px] font-semibold tracking-wider uppercase">
                  {group.category}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="border-divider bg-surface text-text-primary rounded-lg border px-2.5 py-1 text-[12.5px] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </>
  );
}

/* ───────────── 3. Interactive Mobile Skills & @awais % Terminal ───────────── */

interface TerminalEntry {
  id: string;
  cmd: string;
  lines: readonly string[];
}

const INITIAL_TERMINAL_LOG: readonly TerminalEntry[] = [
  {
    id: "init-stack",
    cmd: "stack",
    lines: [
      ...TECH_STACK.map(
        (g) => `✓ ${g.category.padEnd(10, " ")} ${g.items.join(", ")}`
      ),
      `— ${TECH_STACK.length}/${TECH_STACK.length} production layers ready`,
    ],
  },
];

const QUICK_COMMANDS = [
  "stack",
  "projects",
  "github",
  "whoami",
  "clear",
] as const;

function MobileSkillsView({
  onOpenSafari,
  onClose,
}: {
  onOpenSafari: (slug?: string | null) => void;
  onClose: () => void;
}) {
  const [entries, setEntries] =
    useState<readonly TerminalEntry[]>(INITIAL_TERMINAL_LOG);
  const [input, setInput] = useState("");
  const [loadingGithub, setLoadingGithub] = useState(false);
  const [copiedStack, setCopiedStack] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  const appendEntry = (cmd: string, lines: readonly string[]) => {
    setEntries((prev) => [
      ...prev,
      { id: `${Date.now()}-${Math.random()}`, cmd, lines },
    ]);
    window.setTimeout(() => {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 40);
  };

  const runCommand = async (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    setInput("");

    if (cmd === "clear") {
      setEntries([]);
      return;
    }

    if (cmd === "stack" || cmd === "skills") {
      appendEntry(cmd, [
        ...TECH_STACK.map(
          (g) => `✓ ${g.category.padEnd(10, " ")} ${g.items.join(", ")}`
        ),
        `— ${TECH_STACK.length}/${TECH_STACK.length} production layers ready`,
      ]);
      return;
    }

    if (cmd === "projects") {
      appendEntry(
        cmd,
        DEMO_PROJECTS.map(
          (p, i) => `0${i + 1}. ${p.shortName} (${p.year}) — ${p.role}`
        )
      );
      return;
    }

    if (cmd === "whoami") {
      appendEntry(cmd, [
        `${ABOUT_PROFILE.name} — ${ABOUT_PROFILE.role}`,
        `Location: ${ABOUT_PROFILE.location} (${ABOUT_PROFILE.timezone})`,
        `Contact: ${SITE_CONFIG.email}`,
      ]);
      return;
    }

    if (cmd === "github") {
      setLoadingGithub(true);
      try {
        const res = await fetch("/api/github");
        const data = (await res.json()) as {
          username?: string;
          publicRepos?: number;
          followers?: number;
          totalStars?: number;
          source?: string;
        };
        appendEntry(cmd, [
          `github.com/${data.username ?? "MuhammmadAwais"} (${data.source ?? "live"})`,
          `Public Repos: ${data.publicRepos ?? 18} · Stars: ${data.totalStars ?? 64} · Followers: ${data.followers ?? 42}`,
        ]);
      } catch {
        appendEntry(cmd, ["Unable to reach /api/github right now."]);
      } finally {
        setLoadingGithub(false);
      }
      return;
    }

    if (cmd === "help") {
      appendEntry(cmd, ["Commands: stack, projects, github, whoami, clear"]);
      return;
    }

    appendEntry(cmd, [
      `zsh: command not found: ${cmd}. Try: stack, projects, github, whoami`,
    ]);
  };

  const handleCopyStack = async () => {
    const summary = TECH_STACK.map(
      (g) => `${g.category}: ${g.items.join(", ")}`
    ).join("\n");
    try {
      await navigator.clipboard.writeText(summary);
      setCopiedStack(true);
      window.setTimeout(() => setCopiedStack(false), 1800);
    } catch {
      setCopiedStack(false);
    }
  };

  return (
    <>
      <IosNavBar
        title="Skills & CLI"
        backLabel="Home"
        onBack={onClose}
        right={
          <button
            type="button"
            onClick={() => void handleCopyStack()}
            aria-label="Copy tech stack"
            className="text-os-accent inline-flex items-center gap-1 text-[13.5px] font-medium active:opacity-60"
          >
            {copiedStack ? (
              <>
                <Check className="size-3.5" aria-hidden="true" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        }
      />

      {/* Quick-Run Command Chips */}
      <div className="border-divider flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto border-b px-4 py-2.5 [&::-webkit-scrollbar]:hidden">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => void runCommand(cmd)}
            className="border-divider bg-surface-muted text-text-primary hover:border-os-accent/50 shrink-0 rounded-full border px-3 py-1 font-mono text-[12px] font-medium active:scale-95"
          >
            $ {cmd}
          </button>
        ))}
      </div>

      {/* Live Terminal Output */}
      <div
        className={cn(
          SCROLL_BODY,
          "bg-surface-muted/35 space-y-4 px-4 pt-4 pb-4 font-mono text-[12.5px] leading-[19px]"
        )}
      >
        {entries.length === 0 ? (
          <p className="text-text-muted">
            Console cleared. Tap a command chip above or type{" "}
            <span className="text-text-primary">stack</span> below.
          </p>
        ) : (
          entries.map((entry) => (
            <div key={entry.id} className="space-y-1.5">
              <p className="text-terminal-green font-semibold">
                @awais % <span className="text-text-primary">{entry.cmd}</span>
              </p>
              {entry.lines.map((line, i) => (
                <p
                  key={i}
                  className={cn(
                    "break-words whitespace-pre-wrap",
                    line.startsWith("✓")
                      ? "text-text-primary"
                      : "text-text-secondary"
                  )}
                >
                  {line}
                </p>
              ))}
            </div>
          ))
        )}

        {loadingGithub ? (
          <p className="text-os-accent inline-flex items-center gap-1.5">
            <Loader2 className="size-3.5 animate-spin" aria-hidden="true" />
            <span>Fetching live GitHub telemetry…</span>
          </p>
        ) : null}

        <div ref={endRef} />
      </div>

      {/* Interactive Prompt Input + Direct 3D Skills & Case Studies Bar */}
      <div className="border-divider bg-window-solid shrink-0 space-y-2.5 border-t px-3.5 pt-2.5 pb-7">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void runCommand(input);
          }}
          className="border-divider bg-surface-muted flex h-10 items-center gap-2 rounded-xl border px-3"
        >
          <Terminal
            className="text-terminal-green size-4 shrink-0"
            aria-hidden="true"
          />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Run command (stack, github, projects…)"
            aria-label="Run terminal command"
            autoCapitalize="none"
            autoCorrect="off"
            className="text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent font-mono text-[13px] outline-none"
          />
          <button
            type="submit"
            aria-label="Run command"
            className="bg-os-accent text-os-accent-foreground rounded-lg px-2.5 py-1 text-[11.5px] font-semibold"
          >
            Run
          </button>
        </form>

        <div className="grid grid-cols-2 gap-2">
          <Link
            href="/skills"
            className="border-divider bg-surface-muted/80 text-text-primary inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-[12.5px] font-semibold active:opacity-75"
          >
            <Sparkles className="text-os-accent size-3.5" aria-hidden="true" />
            <span>3D Skills Field</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => onOpenSafari(null)}
            className="border-divider bg-surface-muted/80 text-text-primary inline-flex items-center justify-center gap-1.5 rounded-xl border py-2 text-[12.5px] font-semibold active:opacity-75"
          >
            <span>Case Studies</span>
            <ChevronRight className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}

/* ───────────── 4. Working Contact Message (/api/contact) + PKT Schedule ───────────── */

const PKT_FORMATTER = new Intl.DateTimeFormat("en-US", {
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
  timeZone: "Asia/Karachi",
});

const subscribeNoop = () => () => {};

function getPktClock() {
  return `${PKT_FORMATTER.format(new Date())} PKT`;
}

function MobileContactView({
  initialTab,
  onClose,
}: {
  initialTab: ContactTab;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<ContactTab>(initialTab);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const openedAtRef = useRef<number>(0);

  const pktTime = useSyncExternalStore(
    subscribeNoop,
    getPktClock,
    () => "4:00 PM PKT"
  );

  const linkedinLink =
    SOCIAL_LINKS.find((s) => s.id === "linkedin")?.href ?? SITE_CONFIG.linkedin;
  const instagramLink =
    SOCIAL_LINKS.find((s) => s.id === "instagram")?.href ??
    SITE_CONFIG.instagram;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(RESUME_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMsg = message.trim();

    if (cleanName.length < 2) {
      setStatus("error");
      setFeedback("Please enter your name (at least 2 characters).");
      return;
    }
    if (!cleanEmail.includes("@")) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }
    if (cleanMsg.length < 10) {
      setStatus("error");
      setFeedback("Please write at least 10 characters.");
      return;
    }

    setStatus("sending");
    setFeedback(null);

    const elapsedMs =
      openedAtRef.current > 0 ? Date.now() - openedAtRef.current : 4000;

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          subject: "Portfolio iOS Inquiry",
          message: cleanMsg,
          website: "",
          elapsedMs,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        error?: { message?: string };
      } | null;

      if (!response.ok) {
        setStatus("error");
        setFeedback(
          payload?.error?.message ?? "Could not send message right now."
        );
        return;
      }

      setStatus("sent");
      setFeedback("Message sent! I'll reply to your inbox shortly.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback("Network error. You can also email or WhatsApp directly.");
    }
  };

  return (
    <>
      <IosNavBar
        title={tab === "schedule" ? "Availability" : "Contact Me"}
        backLabel="Home"
        onBack={onClose}
      />

      {/* Segmented Switcher: Message Composer vs Schedule & Direct Channels */}
      <div className="px-4 pt-2 pb-3">
        <div className="bg-surface-muted grid grid-cols-2 rounded-[10px] p-1">
          <button
            type="button"
            onClick={() => setTab("message")}
            aria-pressed={tab === "message"}
            className={cn(
              "rounded-[8px] py-1.5 text-[13px] font-semibold transition-all",
              tab === "message"
                ? "bg-surface text-text-primary shadow-xs"
                : "text-text-secondary"
            )}
          >
            Message
          </button>
          <button
            type="button"
            onClick={() => setTab("schedule")}
            aria-pressed={tab === "schedule"}
            className={cn(
              "rounded-[8px] py-1.5 text-[13px] font-semibold transition-all",
              tab === "schedule"
                ? "bg-surface text-text-primary shadow-xs"
                : "text-text-secondary"
            )}
          >
            Schedule & Links
          </button>
        </div>
      </div>

      <div className={cn(SCROLL_BODY, "px-5 pt-1 pb-9")}>
        {tab === "message" ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <AvatarBadge size={52} />
              <div className="min-w-0">
                <h3 className="text-text-primary text-[17px] font-bold">
                  Send a Direct Message
                </h3>
                <p className="text-text-muted text-[12.5px]">
                  Delivered directly to {RESUME_DATA.email}
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => void handleSubmit(e)}
              onFocus={() => {
                if (openedAtRef.current === 0) openedAtRef.current = Date.now();
              }}
              className="space-y-3"
            >
              <div>
                <label
                  htmlFor="ios-contact-name"
                  className="text-text-secondary mb-1 block text-[12px] font-medium"
                >
                  Name
                </label>
                <input
                  id="ios-contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="border-divider bg-surface-muted/75 text-text-primary placeholder:text-text-muted focus:border-os-accent h-11 w-full rounded-xl border px-3.5 text-[15px] outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ios-contact-email"
                  className="text-text-secondary mb-1 block text-[12px] font-medium"
                >
                  Email
                </label>
                <input
                  id="ios-contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="border-divider bg-surface-muted/75 text-text-primary placeholder:text-text-muted focus:border-os-accent h-11 w-full rounded-xl border px-3.5 text-[15px] outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="ios-contact-message"
                  className="text-text-secondary mb-1 block text-[12px] font-medium"
                >
                  Message
                </label>
                <textarea
                  id="ios-contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project, or timeline…"
                  className="border-divider bg-surface-muted/75 text-text-primary placeholder:text-text-muted focus:border-os-accent w-full resize-none rounded-xl border px-3.5 py-2.5 text-[15px] outline-none"
                />
              </div>

              {feedback ? (
                <p
                  role={status === "error" ? "alert" : "status"}
                  className={cn(
                    "rounded-xl px-3.5 py-2.5 text-[13px] font-medium",
                    status === "sent"
                      ? "bg-terminal-green/15 text-terminal-green"
                      : "bg-os-danger/12 text-os-danger"
                  )}
                >
                  {feedback}
                </p>
              ) : null}

              <button
                type="submit"
                disabled={status === "sending"}
                className="bg-os-accent text-os-accent-foreground flex h-12 w-full items-center justify-center gap-2 rounded-xl text-[15px] font-semibold active:opacity-85 disabled:opacity-60"
              >
                {status === "sending" ? (
                  <>
                    <Loader2
                      className="size-4 animate-spin"
                      aria-hidden="true"
                    />
                    <span>Sending…</span>
                  </>
                ) : (
                  <>
                    <Send className="size-4" aria-hidden="true" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Copy Email + Open Native Mail App */}
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => void handleCopy()}
                className="border-divider bg-surface-muted/75 text-text-primary flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-[13px] font-medium active:opacity-75"
              >
                {copied ? (
                  <>
                    <Check
                      className="text-terminal-green size-4"
                      aria-hidden="true"
                    />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy className="size-4" aria-hidden="true" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${RESUME_DATA.email}`}
                className="border-divider bg-surface-muted/75 text-text-primary flex flex-1 items-center justify-center gap-1.5 rounded-xl border py-2.5 text-[13px] font-medium active:opacity-75"
              >
                <Mail className="text-os-accent size-4" aria-hidden="true" />
                <span>Mail App</span>
              </a>
            </div>
          </div>
        ) : (
          /* Schedule & Direct Connect Channels */
          <div className="space-y-4">
            <div className="border-divider bg-surface-muted/65 rounded-2xl border p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 text-[13px] font-semibold">
                  <span className="bg-terminal-green size-2.5 rounded-full" />
                  Available for Global Remote Roles
                </span>
                <span className="text-text-muted font-mono text-[11.5px] tabular-nums">
                  {pktTime}
                </span>
              </div>
              <p className="text-text-secondary mt-2 text-[13px] leading-relaxed">
                Based in Islamabad / Rawalpindi (UTC+5) with flexible overlap
                for EU, UK, and US teams.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`mailto:${RESUME_DATA.email}?subject=Let%27s%20schedule%20a%20call`}
                className="ios-card-red text-os-accent-foreground flex h-[88px] flex-col justify-between rounded-[14px] p-3.5 text-[13.5px] font-semibold active:opacity-85"
              >
                <CalendarPlus className="size-5" aria-hidden="true" />
                <span>Schedule Call</span>
              </a>

              <a
                href={SITE_CONFIG.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-card-green text-os-accent-foreground flex h-[88px] flex-col justify-between rounded-[14px] p-3.5 text-[13.5px] font-semibold active:opacity-85"
              >
                <MessageCircle className="size-5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>

              <a
                href={linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-card-blue text-os-accent-foreground flex h-[88px] flex-col justify-between rounded-[14px] p-3.5 text-[13.5px] font-semibold active:opacity-85"
              >
                <Image
                  src="/assets/icons/linkedin.svg"
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 object-contain"
                />
                <span>LinkedIn</span>
              </a>

              <a
                href={instagramLink}
                target="_blank"
                rel="noopener noreferrer"
                className="ios-card-orange text-os-accent-foreground flex h-[88px] flex-col justify-between rounded-[14px] p-3.5 text-[13.5px] font-semibold active:opacity-85"
              >
                <Share2 className="size-5" aria-hidden="true" />
                <span>Instagram</span>
              </a>
            </div>

            <a
              href={SITE_CONFIG.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border-divider bg-surface-muted/70 text-text-primary flex items-center justify-between rounded-xl border px-4 py-3 text-[13.5px] font-medium active:opacity-75"
            >
              <span className="inline-flex items-center gap-2.5">
                <Image
                  src="/assets/icons/github.svg"
                  alt=""
                  width={18}
                  height={18}
                  className="size-4.5 object-contain invert dark:invert-0"
                />
                <span>github.com/MuhammmadAwais</span>
              </span>
              <ExternalLink
                className="text-text-muted size-4"
                aria-hidden="true"
              />
            </a>
          </div>
        )}
      </div>
    </>
  );
}

/* ───────────── Router ───────────── */

export function MobileAppContent({
  appId,
  safariInitialSlug,
  contactInitialTab,
  onOpenSafari,
  onOpenResume,
  onOpenPhotoViewer,
  onOpenTextViewer,
  onClose,
}: MobileAppContentProps) {
  switch (appId) {
    case "projects":
      return (
        <MobileProjectsView
          onOpenSafari={onOpenSafari}
          onOpenResume={onOpenResume}
          onOpenPhotoViewer={onOpenPhotoViewer}
          onOpenTextViewer={onOpenTextViewer}
          onClose={onClose}
        />
      );
    case "about":
      return <MobileAboutView onOpenResume={onOpenResume} onClose={onClose} />;
    case "skills":
      return <MobileSkillsView onOpenSafari={onOpenSafari} onClose={onClose} />;
    case "photos":
      return (
        <DynamicIosPhotosView
          onOpenViewer={onOpenPhotoViewer}
          onClose={onClose}
        />
      );
    case "safari":
      return (
        <DynamicIosSafariView
          initialSlug={safariInitialSlug}
          onOpenResume={onOpenResume}
          onClose={onClose}
        />
      );
    case "resume":
      return <DynamicIosResumeView onClose={onClose} />;
    case "contact":
      return (
        <MobileContactView initialTab={contactInitialTab} onClose={onClose} />
      );
  }
}
