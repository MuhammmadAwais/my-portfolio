"use client";

import * as React from "react";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  BookOpen,
  Camera,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  Check,
  Folder,
  Headphones,
  Images,
  Layers,
  Library,
  List,
  ListChecks,
  Mic,
  PenLine,
  Search,
  Send,
  Share2,
  SquarePen,
  CalendarPlus,
  Copy as CopyTabs,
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
import { SITE_CONFIG } from "@/config/site";
import {
  IosAppIcon,
  IosNavBar,
  IosTabBar,
  type IosTabItem,
} from "@/features/mobile-shell/components/ios-ui";
import { cn } from "@/lib/utils";
import type { BlogPostItem, PortfolioProject, ProjectFileItem } from "@/types";

export type MobileAppId =
  "projects" | "about" | "skills" | "photos" | "blogs" | "resume" | "contact";

interface MobileViewProps {
  onClose: () => void;
}

const SCROLL_BODY = "min-h-0 flex-1 overflow-y-auto";

function AvatarBadge({ size = 70 }: { size?: number }) {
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

/* ───────────── Files app: Work / About Me ───────────── */

type FilesTab = "work" | "about";

interface FileTileProps {
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  href?: string;
  external?: boolean;
}

function FileTile({ label, icon, onClick, href, external }: FileTileProps) {
  const content = (
    <>
      <span className="flex h-[66px] items-center justify-center">{icon}</span>
      <span className="text-text-primary mt-2 text-center text-[13px] leading-[18px] text-balance">
        {label}
      </span>
    </>
  );
  const className =
    "focus-visible:outline-ring flex w-full flex-col items-center rounded-lg px-1 py-1 focus-visible:outline-2 active:opacity-60";

  if (href && external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {content}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" onClick={onClick} className={className}>
      {content}
    </button>
  );
}

function FolderGlyph() {
  return (
    <Image
      src="/assets/ios/folder.svg"
      alt=""
      width={66}
      height={54}
      className="h-[54px] w-[66px] object-contain"
    />
  );
}

function fileGlyph(file: ProjectFileItem) {
  switch (file.fileType) {
    case "casestudy":
      return <FolderGlyph />;
    case "url":
      return <IosAppIcon src="/assets/ios/safari.svg" size={56} />;
    case "img":
      return (
        <Image
          src="/assets/apps/image.png"
          alt=""
          width={54}
          height={54}
          className="size-[54px] object-contain"
        />
      );
    case "fig":
      return (
        <Image
          src="/assets/apps/figma.png"
          alt=""
          width={54}
          height={54}
          className="size-[54px] object-contain"
        />
      );
    default:
      return (
        <Image
          src="/assets/apps/txt.png"
          alt=""
          width={54}
          height={54}
          className="size-[54px] object-contain"
        />
      );
  }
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

function MobileProjectsView({ onClose }: MobileViewProps) {
  const [tab, setTab] = useState<FilesTab>("work");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<PortfolioProject | null>(null);
  const [openText, setOpenText] = useState<ProjectFileItem | null>(null);

  const q = query.trim().toLowerCase();
  const projects = DEMO_PROJECTS.filter(
    (p) =>
      !q ||
      p.shortName.toLowerCase().includes(q) ||
      p.stack.some((s) => s.toLowerCase().includes(q))
  );

  const goBack = () => {
    if (openText) setOpenText(null);
    else if (selected) setSelected(null);
    else onClose();
  };

  const cancel = () => {
    setQuery("");
    setOpenText(null);
    setSelected(null);
  };

  return (
    <>
      <IosNavBar
        title={tab === "about" ? "About Me" : "Work"}
        onBack={goBack}
        right={
          tab === "work" ? (
            <button
              type="button"
              onClick={cancel}
              className="focus-visible:outline-ring inline-flex items-center gap-2 rounded-lg px-1 py-1 focus-visible:outline-2"
            >
              <List className="size-6" strokeWidth={2} aria-hidden="true" />
              <span>Cancel</span>
            </button>
          ) : null
        }
      />

      {tab === "work" ? (
        <div className={cn(SCROLL_BODY, "px-4 pt-3 pb-4")}>
          <label className="bg-surface-muted text-text-muted flex h-9 items-center gap-2 rounded-[10px] px-2.5 text-[17px]">
            <Search className="size-[18px] shrink-0" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search"
              aria-label="Search projects"
              className="text-text-primary placeholder:text-text-muted min-w-0 flex-1 bg-transparent outline-none"
            />
            <Mic className="size-[18px] shrink-0" aria-hidden="true" />
          </label>

          {selected ? (
            <>
              <div className="mt-7 grid grid-cols-3 gap-x-3 gap-y-6">
                {selected.files.map((file) => {
                  const glyph = fileGlyph(file);
                  if (file.fileType === "casestudy") {
                    return (
                      <FileTile
                        key={file.id}
                        label={file.name}
                        icon={glyph}
                        href={`/projects/${selected.slug}`}
                      />
                    );
                  }
                  if (file.fileType === "url" && file.href) {
                    return (
                      <FileTile
                        key={file.id}
                        label={file.name}
                        icon={glyph}
                        href={file.href}
                        external
                      />
                    );
                  }
                  if (file.fileType === "img" && file.imageUrl) {
                    return (
                      <FileTile
                        key={file.id}
                        label={file.name}
                        icon={glyph}
                        href={file.imageUrl}
                        external
                      />
                    );
                  }
                  return (
                    <FileTile
                      key={file.id}
                      label={file.name}
                      icon={glyph}
                      onClick={() => setOpenText(file)}
                    />
                  );
                })}
              </div>

              {openText ? (
                <div className="border-divider bg-surface-muted/70 mt-6 space-y-2 rounded-2xl border p-4">
                  <p className="text-text-primary text-[15px] font-semibold">
                    {openText.name}
                  </p>
                  {(openText.paragraphs ?? []).map((para) => (
                    <p
                      key={para}
                      className="text-text-secondary text-[14px] leading-[20px]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              ) : null}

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
            </>
          ) : (
            <div className="mt-7 grid grid-cols-3 gap-x-3 gap-y-6">
              {projects.map((project) => (
                <FileTile
                  key={project.id}
                  label={project.shortName}
                  icon={<FolderGlyph />}
                  onClick={() => setSelected(project)}
                />
              ))}
              {RESUME_DATA.pdfUrl && !q ? (
                <FileTile
                  label="Resume.pdf"
                  icon={
                    <Image
                      src="/assets/apps/pdf.png"
                      alt=""
                      width={54}
                      height={54}
                      className="size-[54px] object-contain"
                    />
                  }
                  href={RESUME_DATA.pdfUrl}
                  external
                />
              ) : null}
            </div>
          )}
        </div>
      ) : (
        <div className={cn(SCROLL_BODY, "space-y-4 px-6 pt-6 pb-6")}>
          <p className="text-text-primary text-[17px] leading-[24px]">
            {RESUME_DATA.summary}
          </p>
          {RESUME_DATA.experience.map((exp) => (
            <div key={exp.role} className="bg-surface-muted/70 rounded-2xl p-4">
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

/* ───────────── Books-style About Me ───────────── */

type AboutTab = "reading" | "library" | "audio";

const ABOUT_TABS: readonly IosTabItem<AboutTab>[] = [
  {
    id: "reading",
    label: "Reading Now",
    icon: (
      <BookOpen className="size-6" fill="currentColor" aria-hidden="true" />
    ),
  },
  {
    id: "library",
    label: "Library",
    icon: <Library className="size-6" aria-hidden="true" />,
  },
  {
    id: "audio",
    label: "Audiobooks",
    icon: <Headphones className="size-6" aria-hidden="true" />,
  },
];

function MobileAboutView({ onClose }: MobileViewProps) {
  const [tab, setTab] = useState<AboutTab>("reading");

  return (
    <>
      <IosNavBar title="About Me" onBack={onClose} />

      <div className={cn(SCROLL_BODY, "px-6 pt-6 pb-6")}>
        {tab === "reading" ? (
          <div className="space-y-4">
            <AvatarBadge />
            <h3 className="text-text-primary text-[17px] leading-[22px] font-semibold">
              Meet the Developer Behind the Code
            </h3>
            {ABOUT_PROFILE.bio.map((p) => (
              <p
                key={p}
                className="text-text-primary text-[17px] leading-[22px]"
              >
                {p}
              </p>
            ))}
          </div>
        ) : null}

        {tab === "library" ? (
          <div className="space-y-3">
            <h3 className="text-text-primary text-[17px] font-semibold">
              Highlights
            </h3>
            {ABOUT_PROFILE.highlights.map((item) => (
              <p
                key={item}
                className="bg-surface-muted text-text-primary rounded-xl px-4 py-3 text-[15px] leading-[20px]"
              >
                {item}
              </p>
            ))}
          </div>
        ) : null}

        {tab === "audio" ? (
          <div className="space-y-3">
            <h3 className="text-text-primary text-[17px] font-semibold">
              {ABOUT_PROFILE.name}
            </h3>
            <p className="text-os-accent text-[15px] font-medium">
              {ABOUT_PROFILE.role}
            </p>
            <p className="text-text-secondary text-[15px] leading-[20px]">
              {ABOUT_PROFILE.location}
              <br />
              {ABOUT_PROFILE.timezone}
            </p>
          </div>
        ) : null}
      </div>

      <IosTabBar tabs={ABOUT_TABS} active={tab} onChange={setTab} />
    </>
  );
}

/* ───────────── Notes-style Tech Stack ───────────── */

function MobileSkillsView({ onClose }: MobileViewProps) {
  return (
    <>
      <IosNavBar title="Tech Stack" onBack={onClose} />

      <div
        className={cn(
          SCROLL_BODY,
          "text-text-primary px-6 pt-10 pb-6 font-mono text-[13px] leading-[20px]"
        )}
      >
        <p>Techstack</p>
        <p className="mt-5 whitespace-pre">
          {"    Category        Technologies"}
        </p>
        <p className="text-text-muted overflow-hidden whitespace-nowrap">
          {"-".repeat(60)}
        </p>
        <div className="space-y-2.5 py-1">
          {TECH_STACK.map((group) => (
            <div key={group.category} className="flex gap-2">
              <Check
                className="text-terminal-green mt-[3px] size-3.5 shrink-0"
                strokeWidth={3}
                aria-hidden="true"
              />
              <span className="text-terminal-green w-[88px] shrink-0">
                {group.category}
              </span>
              <span className="min-w-0 flex-1">{group.items.join(", ")}</span>
            </div>
          ))}
        </div>
        <p className="text-text-muted overflow-hidden whitespace-nowrap">
          {"-".repeat(60)}
        </p>
        <p className="text-terminal-green mt-2 flex items-center gap-2">
          <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
          {TECH_STACK.length} of {TECH_STACK.length} stacks loaded successfully
          (100%)
        </p>
        <p className="mt-1 tabular-nums">▸ Render time: 6ms</p>
      </div>

      <div
        aria-hidden="true"
        className="text-os-warning flex h-[83px] shrink-0 items-start justify-between px-10 pt-3"
      >
        <ListChecks className="size-6" />
        <Camera className="size-6" />
        <PenLine className="size-6" />
      </div>
    </>
  );
}

/* ───────────── Photos ───────────── */

type PhotosTab = "all" | "albums" | "search";

const PHOTOS_TABS: readonly IosTabItem<PhotosTab>[] = [
  {
    id: "all",
    label: "All Photos",
    icon: <Images className="size-6" aria-hidden="true" />,
  },
  {
    id: "albums",
    label: "Albums",
    icon: <Layers className="size-6" aria-hidden="true" />,
  },
  {
    id: "search",
    label: "Search",
    icon: <Search className="size-6" aria-hidden="true" />,
  },
];

function MobilePhotosView({ onClose }: MobileViewProps) {
  const [tab, setTab] = useState<PhotosTab>("all");
  const [zoomed, setZoomed] = useState<(typeof GALLERY_PHOTOS)[number] | null>(
    null
  );

  return (
    <>
      <IosNavBar
        title={zoomed ? zoomed.title : "All Photos"}
        onBack={zoomed ? () => setZoomed(null) : onClose}
        backLabel={zoomed ? "All Photos" : "Go back"}
      />

      <div className={cn(SCROLL_BODY, "px-4 pt-5 pb-6")}>
        {zoomed ? (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
            <Image
              src={zoomed.img}
              alt={zoomed.title}
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ) : tab === "all" ? (
          <div className="grid grid-cols-2 gap-[10px]">
            {GALLERY_PHOTOS.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setZoomed(photo)}
                className="focus-visible:outline-ring bg-surface-muted relative aspect-square overflow-hidden rounded-[4px] focus-visible:outline-2 active:opacity-80"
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
        ) : (
          <p className="text-text-muted pt-16 text-center text-[15px]">
            {tab === "albums" ? "No albums yet" : "Search your library"}
          </p>
        )}
      </div>

      <IosTabBar
        tabs={PHOTOS_TABS}
        active={tab}
        onChange={(id) => {
          setZoomed(null);
          setTab(id);
        }}
        activeClassName="text-os-accent"
      />
    </>
  );
}

/* ───────────── Safari: Developer Blog ───────────── */

function MobileBlogsView({ onClose }: MobileViewProps) {
  const [selected, setSelected] = useState<BlogPostItem | null>(null);

  return (
    <>
      <IosNavBar
        title="Safari"
        onBack={selected ? () => setSelected(null) : onClose}
      />

      <div className={cn(SCROLL_BODY, "px-[30px] pt-[52px] pb-6")}>
        {selected ? (
          <article className="space-y-4">
            <p className="text-text-muted text-[12px]">
              {selected.date} · {selected.readTime}
            </p>
            <h3 className="text-text-primary text-[20px] leading-[26px] font-bold">
              {selected.title}
            </h3>
            <div className="relative aspect-video w-full overflow-hidden rounded-[10px]">
              <Image
                src={selected.image}
                alt={selected.title}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </div>
            <p className="text-text-secondary text-[15px] leading-[21px]">
              {selected.excerpt}
            </p>
          </article>
        ) : (
          <>
            <h3 className="text-os-danger text-[17px] leading-[22px] font-bold">
              My Developer Blog
            </h3>
            <ul className="mt-5 space-y-[26px]">
              {BLOG_POSTS.map((post) => (
                <li key={post.id}>
                  <button
                    type="button"
                    onClick={() => setSelected(post)}
                    className="focus-visible:outline-ring flex w-full items-start gap-3 text-left focus-visible:outline-2 active:opacity-60"
                  >
                    <Image
                      src={post.image}
                      alt=""
                      width={76}
                      height={76}
                      className="size-[76px] shrink-0 rounded-[8px] object-cover"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="text-text-primary block text-[11px] leading-[14px]">
                        {post.date}
                      </span>
                      <span className="text-text-primary mt-1 block text-[15px] leading-[19px] font-bold">
                        {post.title}
                      </span>
                      <span className="text-os-accent mt-1 inline-flex items-center text-[11px] leading-[14px]">
                        Check out the full post
                        <ChevronRight className="size-3" aria-hidden="true" />
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>

      {/* Safari bottom toolbar */}
      <div
        aria-hidden="true"
        className="border-divider flex h-[104px] shrink-0 flex-col gap-3 border-t px-3 pt-2"
      >
        <div className="bg-surface-muted text-text-muted flex h-[44px] items-center gap-3 rounded-[14px] px-4 text-[17px] shadow-sm">
          <Search className="size-[18px]" />
          <span className="flex-1 truncate text-center">
            Search or enter website name
          </span>
          <Mic className="size-[18px]" />
        </div>
        <div className="flex items-center justify-between px-5">
          <ChevronLeft className="text-text-muted size-7" />
          <ChevronRight className="text-text-muted size-7" />
          <Share2 className="text-os-accent size-6" />
          <BookOpen className="text-os-accent size-6" />
          <CopyTabs className="text-os-accent size-6" />
        </div>
      </div>
    </>
  );
}

/* ───────────── Notes: Resume ───────────── */

function MobileResumeView({ onClose }: MobileViewProps) {
  return (
    <>
      <IosNavBar title="Resume" onBack={onClose} />

      <div className={cn(SCROLL_BODY, "space-y-5 px-6 pt-6 pb-6")}>
        <div>
          <h3 className="text-text-primary text-[22px] leading-[28px] font-bold">
            {RESUME_DATA.name}
          </h3>
          <p className="text-os-accent text-[15px] font-medium">
            {RESUME_DATA.title}
          </p>
          <p className="text-text-primary mt-3 text-[17px] leading-[22px]">
            {RESUME_DATA.summary}
          </p>
        </div>

        {RESUME_DATA.pdfUrl ? (
          <a
            href={RESUME_DATA.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-os-accent text-os-accent-foreground flex h-12 w-full items-center justify-center rounded-xl text-[17px] font-semibold active:opacity-80"
          >
            Open Resume.pdf
          </a>
        ) : null}

        <div className="space-y-3">
          <h4 className="text-text-muted text-[13px] font-semibold uppercase">
            Experience
          </h4>
          {RESUME_DATA.experience.map((exp) => (
            <div key={exp.role} className="bg-surface-muted rounded-2xl p-4">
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

      <div
        aria-hidden="true"
        className="text-os-warning flex h-[83px] shrink-0 items-start justify-between px-10 pt-3"
      >
        <ListChecks className="size-6" />
        <Camera className="size-6" />
        <SquarePen className="size-6" />
      </div>
    </>
  );
}

/* ───────────── Contact Me ───────────── */

interface ContactCardProps {
  label: string;
  href: string;
  tone: string;
  icon: React.ReactNode;
  external?: boolean;
}

function ContactCard({ label, href, tone, icon, external }: ContactCardProps) {
  return (
    <a
      href={href}
      {...(external
        ? { target: "_blank", rel: "noopener noreferrer" }
        : undefined)}
      className={cn(
        "text-os-accent-foreground flex h-[90px] flex-col justify-between rounded-[8px] px-5 pt-4 pb-3.5 text-[14px] leading-[18px] font-semibold active:opacity-85",
        tone
      )}
    >
      <span className="size-[22px]">{icon}</span>
      <span>{label}</span>
    </a>
  );
}

function MobileContactView({ onClose }: MobileViewProps) {
  const [copied, setCopied] = useState(false);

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

  return (
    <>
      <IosNavBar title="Contact Me" onBack={onClose} />

      <div className={cn(SCROLL_BODY, "px-[30px] pt-6 pb-8")}>
        <div className="flex flex-col items-center text-center">
          <AvatarBadge size={74} />
          <h3 className="text-text-primary mt-5 text-[22px] leading-[28px] font-bold">
            Let&apos;s Connect
          </h3>
          <p className="text-text-primary mt-3 max-w-[260px] text-[15px] leading-[20px]">
            Got an idea? A bug to squash? Or just wanna talk tech? I&apos;m in.
          </p>
        </div>

        <div className="mt-6 space-y-[12px]">
          <ContactCard
            label="Schedule a call"
            href={`mailto:${RESUME_DATA.email}?subject=Let%27s%20schedule%20a%20call`}
            tone="ios-card-red"
            icon={<CalendarPlus className="size-[22px]" aria-hidden="true" />}
          />
          <ContactCard
            label="Email me"
            href={`mailto:${RESUME_DATA.email}`}
            tone="ios-card-green"
            icon={<Send className="size-[22px]" aria-hidden="true" />}
          />
          <ContactCard
            label="Instagram"
            href={instagramLink}
            tone="ios-card-orange"
            external
            icon={<Share2 className="size-[22px]" aria-hidden="true" />}
          />
          <ContactCard
            label="LinkedIn"
            href={linkedinLink}
            tone="ios-card-blue"
            external
            icon={
              <Image
                src="/assets/icons/linkedin.svg"
                alt=""
                width={22}
                height={22}
                className="size-[22px] object-contain"
              />
            }
          />
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className="bg-surface-muted text-text-primary mt-4 flex w-full items-center justify-between rounded-[8px] px-4 py-3 text-[14px] font-medium active:opacity-80"
        >
          <span className="truncate">{RESUME_DATA.email}</span>
          <span className="text-os-accent inline-flex shrink-0 items-center gap-1">
            {copied ? (
              <>
                <Check className="size-4" aria-hidden="true" />
                Copied
              </>
            ) : (
              <>
                <Copy className="size-4" aria-hidden="true" />
                Copy
              </>
            )}
          </span>
        </button>
      </div>
    </>
  );
}

export function MobileAppContent({
  appId,
  onClose,
}: {
  appId: MobileAppId;
  onClose: () => void;
}) {
  switch (appId) {
    case "projects":
      return <MobileProjectsView onClose={onClose} />;
    case "about":
      return <MobileAboutView onClose={onClose} />;
    case "skills":
      return <MobileSkillsView onClose={onClose} />;
    case "photos":
      return <MobilePhotosView onClose={onClose} />;
    case "blogs":
      return <MobileBlogsView onClose={onClose} />;
    case "resume":
      return <MobileResumeView onClose={onClose} />;
    case "contact":
      return <MobileContactView onClose={onClose} />;
  }
}
