/**
 * Global shared TypeScript contracts across portfolio features.
 */

export type AppWindowId =
  | "finder"
  | "safari"
  | "photos"
  | "contact"
  | "terminal"
  | "resume"
  | "about"
  | "txtfile"
  | "imgfile"
  | "casestudy";

export type WallpaperId =
  | "aurora"
  | "sequoia"
  | "figma"
  | "desktop-1"
  | "desktop-2"
  | "desktop-3"
  | "desktop-4"
  | "desktop-5";

export type ViewMode = "os" | "editorial";

export interface WindowPosition {
  x: number;
  y: number;
}

export interface WindowSize {
  width: number;
  height: number;
}

export type FinderLocationId = "work" | "about" | "resume" | "archive";

export interface PreviewImageItem {
  title: string;
  imageUrl: string;
  caption?: string;
}

export type WindowPayload =
  | {
      kind: "txt";
      title: string;
      subtitle?: string;
      image?: string;
      paragraphs: readonly string[];
    }
  | {
      kind: "img";
      title: string;
      imageUrl: string;
      caption?: string;
      items?: readonly PreviewImageItem[];
      initialIndex?: number;
    }
  | {
      kind: "project";
      slug: string;
    }
  | {
      kind: "finder-location";
      location: FinderLocationId;
    }
  | {
      kind: "glb";
      title: string;
      modelUrl: string | null;
      caption?: string;
    }
  | null;

export interface WindowState {
  id: AppWindowId;
  title: string;
  isOpen: boolean;
  isMinimized: boolean;
  isMaximized: boolean;
  zIndex: number;
  position: WindowPosition;
  size: WindowSize;
  data: WindowPayload;
}

export interface NavLinkItem {
  id: string;
  label: string;
  windowId: AppWindowId;
}

export interface DockAppItem {
  id: AppWindowId | "trash";
  name: string;
  icon: string;
  canOpen: boolean;
}

export interface WallpaperOption {
  id: WallpaperId;
  label: string;
  description: string;
  previewImage: string;
  /** Optional bright daylight variant shown automatically in Light Mode */
  lightImage?: string;
}

export type ProjectFileKind = "txt" | "url" | "img" | "fig" | "casestudy";

export interface ProjectFileItem {
  id: string;
  name: string;
  icon: string;
  fileType: ProjectFileKind;
  href?: string;
  imageUrl?: string;
  paragraphs?: readonly string[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface ArchitectureNode {
  id: string;
  label: string;
  sublabel: string;
  column: 0 | 1 | 2;
  row: 0 | 1;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
}

export interface CaseStudyShowcaseCard {
  title: string;
  caption: string;
  image: string;
}

export interface CaseStudyGallerySlide {
  id: string;
  image: string;
  title: string;
  caption: string;
  tag: string;
  surfaceId?: string;
}

export interface CaseStudySurface {
  id: string;
  label: string;
  summary: string;
}

export interface CaseStudyStoryChapter {
  id: string;
  tag: string;
  title: string;
  body: string;
  image: string;
  isTallScroll?: boolean;
}

export interface CaseStudyTradeOff {
  title: string;
  decision: string;
  impact: string;
}

export type FeatureShowcaseSlot =
  | "top-right"
  | "center-left"
  | "mid-right"
  | "bottom-left"
  | "top-left"
  | "bottom-right";

export interface FeatureShowcaseImage {
  id: string;
  image: string;
  title: string;
  calloutTag: string;
  calloutNote: string;
  desktopSlot: FeatureShowcaseSlot;
  calloutSide?: "left" | "right";
}

export interface ProjectFeatureGroup {
  id: string;
  label: string;
  subtitle: string;
  lineOne: string;
  lineTwo: string;
  slides: readonly FeatureShowcaseImage[];
}

export interface CaseStudySpecRow {
  layer: string;
  technology: string;
  purpose: string;
}

export interface CaseStudyStatItem {
  value: string;
  label: string;
}

export interface CaseStudyInlineFigure {
  image: string;
  title: string;
  caption: string;
  tag: string;
}

export interface CaseStudyNarrative {
  heroHeadline: string;
  heroItalic: string;
  tags: readonly string[];
  stats: readonly CaseStudyStatItem[];
  sidebarSummary: string;
  challenge: readonly string[];
  goals: readonly string[];
  approach: readonly string[];
  approachFigure: CaseStudyInlineFigure;
  architectureIntro: string;
  decisionsIntro: string;
  decisionsFigure: CaseStudyInlineFigure;
  resultsIntro: string;
  results: readonly string[];
}

export interface ProjectCaseStudy {
  headlineLead?: string;
  headlineItalic?: string;
  overviewLineOne?: string;
  overviewLineTwo?: string;
  summary: string;
  problem: string;
  solution: string;
  highlights: readonly string[];
  metrics: readonly CaseStudyMetric[];
  architectureNodes: readonly ArchitectureNode[];
  architectureEdges: readonly ArchitectureEdge[];
  showcaseCards: readonly CaseStudyShowcaseCard[];
  surfaces?: readonly CaseStudySurface[];
  storyChapters?: readonly CaseStudyStoryChapter[];
  tradeOffs?: readonly CaseStudyTradeOff[];
  gallerySlides?: readonly CaseStudyGallerySlide[];
  featureGroups?: readonly ProjectFeatureGroup[];
  specTable?: readonly CaseStudySpecRow[];
  narrative?: CaseStudyNarrative;
}

export interface PortfolioProject {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  role: string;
  year: string;
  icon: string;
  posterImage: string;
  microLoopUrl: string | null;
  walkthroughUrl: string | null;
  walkthroughCaptionsUrl: string | null;
  liveUrl: string;
  githubUrl: string;
  stack: readonly string[];
  files: readonly ProjectFileItem[];
  caseStudy: ProjectCaseStudy;
}

export interface TechStackGroup {
  category: string;
  items: readonly string[];
}

export interface BlogPostItem {
  id: string;
  date: string;
  title: string;
  excerpt: string;
  readTime: string;
  image: string;
  link: string;
}

export interface PhotoSidebarLink {
  id: string;
  title: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  category: string;
  title: string;
  img: string;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  handle: string;
  icon: string;
  accentToken: string;
  href: string;
}

export interface ShowreelChapter {
  label: string;
  timestampSeconds: number;
}

export interface ShowreelConfig {
  title: string;
  durationLabel: string;
  previewLoopUrl: string | null;
  fullVideoUrl: string | null;
  captionsUrl: string | null;
  posterImage: string;
  chapters: readonly ShowreelChapter[];
}

export interface ResumeExperienceItem {
  role: string;
  company: string;
  period: string;
  highlights: readonly string[];
}

export interface ResumeData {
  name: string;
  title: string;
  location: string;
  email: string;
  website: string;
  summary: string;
  pdfUrl: string | null;
  skills: readonly string[];
  experience: readonly ResumeExperienceItem[];
  education: readonly {
    degree: string;
    institution: string;
    period: string;
  }[];
}

export interface AboutProfile {
  name: string;
  role: string;
  headline: string;
  location: string;
  timezone: string;
  avatarImage: string;
  bio: readonly string[];
  highlights: readonly string[];
}
