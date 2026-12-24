export interface EditorialNavLink {
  id: number;
  name: string;
  href: string;
}

export interface EditorialClientReview {
  id: number;
  name: string;
  position: string;
  img: string;
  review: string;
}

export interface EditorialProjectTag {
  id: number;
  name: string;
  path: string;
}

export interface EditorialProject {
  title: string;
  desc: string;
  subdesc: string;
  href: string;
  texture: string;
  logo: string;
  logoClassName: string;
  spotlight: string;
  tags: readonly EditorialProjectTag[];
}

export type DeveloperAnimationName = "idle" | "victory" | "clapping" | "salute";

export interface EditorialWorkExperience {
  id: number;
  name: string;
  pos: string;
  duration: string;
  title: string;
  icon: string;
  animation: DeveloperAnimationName;
  borderDurationMs: number;
}

export interface EditorialApproachPhase {
  id: number;
  order: string;
  title: string;
  description: string;
  animationSpeed: number;
  dotSize: number;
  backdropClassName: string;
  colors: readonly (readonly [number, number, number])[];
  lightColors: readonly (readonly [number, number, number])[];
}

export interface EditorialFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface EditorialHeroSizes {
  deskScale: number;
  deskPosition: [number, number, number];
  cubePosition: [number, number, number];
  reactLogoPosition: [number, number, number];
  ringPosition: [number, number, number];
  targetPosition: [number, number, number];
}

export const EDITORIAL_NAV_LINKS: readonly EditorialNavLink[] = [
  { id: 1, name: "Home", href: "#home" },
  { id: 2, name: "About", href: "#about" },
  { id: 3, name: "Work", href: "#projects" },
  { id: 4, name: "Reviews", href: "#reviews" },
  { id: 5, name: "FAQ", href: "#faq" },
];

export const EDITORIAL_CLIENT_REVIEWS: readonly EditorialClientReview[] = [
  {
    id: 1,
    name: "Product Lead · AI SaaS",
    position: "Multi-Model Platform Engagement (Nexar Solutions)",
    img: "/editorial/assets/review1.png",
    review:
      "Awais led the multi-chat web client, marketing site, and operations admin as one cohesive ecosystem. Streaming six concurrent model lanes without UI stutter and offloading repo packing to a Web Worker solved our biggest user friction.",
  },
  {
    id: 2,
    name: "Engineering Manager · Mobility",
    position: "Endurance Club & Geospatial Platform",
    img: "/editorial/assets/review2.png",
    review:
      "Owning a 300+ module React codebase with 158 RTK Query endpoints, GPX elevation charts, and Stripe Connect payouts takes discipline. Awais kept types strict, caught regressions early in code review, and shipped on deadline.",
  },
  {
    id: 3,
    name: "Operations Founder · Automotive",
    position: "Canadian B2B Vehicle Exchange",
    img: "/editorial/assets/review3.png",
    review:
      "From the luxury consumer valuation flow to the dealer trading floor and compliance moderation queue, Awais bridged visual polish with real Postgres integrity — atomic sealed-bid locks, bilingual routes, and crisp telemetry.",
  },
  {
    id: 4,
    name: "Creative Director · Sports Editorial",
    position: "Interactive Archival Tribute Build",
    img: "/editorial/assets/review4.png",
    review:
      "Every GSAP ScrollTrigger beat and Lenis smooth-scroll transition stayed locked at 60fps across desktop and mobile. Awais translates design art direction into clean, maintainable React code without cutting corners.",
  },
  {
    id: 5,
    name: "Growth Lead · UK Healthtech",
    position: "Clinical Aftercare & Telemetry Launch",
    img: "/editorial/assets/review1.png",
    review:
      "Instead of bolting on heavy third-party analytics scripts, Awais built a zero-cookie Supabase telemetry pipeline and clean conversion funnel that kept our Core Web Vitals green from launch day.",
  },
  {
    id: 6,
    name: "B2B Client · Logistics & Healthcare",
    position: "Independent Freelance Delivery (Fiverr)",
    img: "/editorial/assets/review2.png",
    review:
      "Clear async communication across time zones, sharp UI/UX instincts, and dependable full-stack execution. Awais thinks beyond components — he flags architecture and conversion gaps before they cost sprint time.",
  },
];

const DEFAULT_PROJECT_TAGS: readonly EditorialProjectTag[] = [
  { id: 1, name: "React 19", path: "/editorial/assets/react.svg" },
  { id: 2, name: "Tailwind CSS", path: "/editorial/assets/tailwindcss.png" },
  { id: 3, name: "TypeScript", path: "/editorial/assets/typescript.png" },
  { id: 4, name: "Motion / GSAP", path: "/editorial/assets/framer.png" },
];

export const EDITORIAL_PROJECTS: readonly EditorialProject[] = [
  {
    title: "Integri AI — 3-App SaaS Ecosystem",
    desc: "Multi-model AI productivity ecosystem spanning the main web client (28 models across 9 providers, 6 concurrent WebSocket lanes, 29 locales), an 8-scene WebGL/GSAP marketing site, and a 31k-LOC virtualized admin console.",
    subdesc:
      "Engineered dual-token auth (Firebase + JWT), a 1M-token Web Worker GitHub Repo Packer, 16kHz PCM bidirectional voice over WebSockets, and a 7-slice Redux Toolkit architecture.",
    href: "/projects/integri-ai",
    texture: "/assets/projects/integri-ai/app-multichat.webp",
    logo: "/editorial/assets/project-logo1.png",
    logoClassName: "editorial-logo-1",
    spotlight: "/editorial/assets/spotlight1.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "Ride With Pals — Endurance Club Platform",
    desc: "Dual-application geospatial sports & community platform (Web App + merged landing + Admin Panel) supporting interactive club mapping, GPX route elevation/slope telemetry, real-time Socket.IO chat, and Stripe Connect payouts.",
    subdesc:
      "Scaled across 302 TypeScript modules, 156 routes, 158 RTK Query endpoints, 17 Lingui locales, a zero-dependency DOMParser GPX 1.1 engine, Strava OAuth, and 5-flag RBAC.",
    href: "/projects/ride-with-pals",
    texture: "/assets/projects/ride-with-pals/map-clubs.webp",
    logo: "/editorial/assets/project-logo2.png",
    logoClassName: "editorial-logo-2",
    spotlight: "/editorial/assets/spotlight2.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "Zentris — Full-Stack Multimodal AI Platform",
    desc: "Personal flagship AI learning suite uniting a real-time Gemini Live PCM16 voice tutor synchronized with an ELKjs live whiteboard compiler, browser WASM MediaPipe proctored oral exams, and a deterministic career risk simulator.",
    subdesc:
      "Built solo end-to-end with Next.js 16, React 19, TypeScript, and 13 pgvector + Row-Level Security Supabase tables with 0 KB webcam video uploads.",
    href: "/projects/zentris",
    texture: "/assets/projects/zentris/forge-whiteboard.webp",
    logo: "/editorial/assets/project-logo3.png",
    logoClassName: "editorial-logo-3",
    spotlight: "/editorial/assets/spotlight3.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "AutoNexa — 24h Sealed-Bid Vehicle Exchange",
    desc: "Full-stack bilingual (EN/FR) Canadian automotive marketplace bridging a luxury consumer VIN appraisal funnel with a 3-portal B2B exchange for sellers, OMVIC-verified dealers, and compliance moderators.",
    subdesc:
      "Architected across 36 pages, 57 API routes, 23 PostGIS/RLS Supabase tables, an atomic FOR UPDATE sealed-bid Postgres RPC in bigint CAD cents, AAL2 TOTP MFA, and a Law-25 SHA-256 audit chain.",
    href: "/projects/autonexa",
    texture: "/assets/projects/autonexa/hero-valuation.webp",
    logo: "/editorial/assets/project-logo4.png",
    logoClassName: "editorial-logo-4",
    spotlight: "/editorial/assets/spotlight4.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
  {
    title: "Conversion & Motion Lab — Selected Client Builds",
    desc: "Curated anthology of high-conversion, editorial-grade client builds: DB10 (Dennis Bergkamp tribute), Nexar Dispatch (400vh MotionPath logistics showcase), Lotessa (UK GLP-1 healthtech + zero-cookie telemetry), and Mr. Dentist.",
    subdesc:
      "Demonstrates UI/UX conversion psychology, Lenis-in-GSAP-ticker 60fps choreography, custom SVG masking, and clean Supabase lead pipelines across four distinct industries.",
    href: "/projects/conversion-motion-lab",
    texture: "/assets/projects/conversion-motion-lab/db10-journey.webp",
    logo: "/editorial/assets/project-logo5.png",
    logoClassName: "editorial-logo-5",
    spotlight: "/editorial/assets/spotlight5.png",
    tags: DEFAULT_PROJECT_TAGS,
  },
];

export function calculateEditorialHeroSizes(
  isSmall: boolean,
  isMobile: boolean,
  isTablet: boolean
): EditorialHeroSizes {
  return {
    deskScale: isSmall ? 0.05 : isMobile ? 0.06 : 0.065,
    deskPosition: isMobile ? [0.5, -4.5, 0] : [0.25, -5.5, 0],
    cubePosition: isSmall
      ? [4, -5, 0]
      : isMobile
        ? [5, -5, 0]
        : isTablet
          ? [5, -5, 0]
          : [9, -5.5, 0],
    reactLogoPosition: isSmall
      ? [3, 4, 0]
      : isMobile
        ? [5, 4, 0]
        : isTablet
          ? [5, 4, 0]
          : [12, 3, 0],
    ringPosition: isSmall
      ? [-5, 7, 0]
      : isMobile
        ? [-10, 10, 0]
        : isTablet
          ? [-12, 10, 0]
          : [-24, 10, 0],
    targetPosition: isSmall
      ? [-5, -10, -10]
      : isMobile
        ? [-9, -10, -10]
        : isTablet
          ? [-11, -7, -10]
          : [-13, -13, -10],
  };
}

export const EDITORIAL_WORK_EXPERIENCES: readonly EditorialWorkExperience[] = [
  {
    id: 1,
    name: "Lead Frontend Engineer",
    pos: "Nexar Solutions · Frontend Architecture & Delivery",
    duration: "Sep 2025 - Present",
    title:
      "Directing frontend architecture and delivery pipelines across client products, cutting production regression bugs by 35% through standardized code review while mentoring junior engineers.",
    icon: "/editorial/assets/exp-lead.svg",
    animation: "victory",
    borderDurationMs: 12000,
  },
  {
    id: 2,
    name: "Web Developer (Freelance)",
    pos: "Independent B2B Clients · React & Next.js",
    duration: "Feb 2024 - Present",
    title:
      "Scaled complex frontend solutions for high-stakes B2B clients with React 19 patterns and optimized build processes, delivering projects consistently under deadline.",
    icon: "/editorial/assets/exp-freelance.svg",
    animation: "clapping",
    borderDurationMs: 16000,
  },
];

export const EDITORIAL_APPROACH_PHASES: readonly EditorialApproachPhase[] = [
  {
    id: 1,
    order: "Phase 1",
    title: "Planning & Strategy",
    description:
      "We collaborate to map out product goals, target audience, and core architecture—defining information hierarchy, interactions, and technical requirements up front.",
    animationSpeed: 4.5,
    dotSize: 2.6,
    backdropClassName: "editorial-approach-phase-1",
    colors: [
      [78, 162, 190],
      [186, 212, 224],
    ],
    lightColors: [
      [36, 97, 121],
      [84, 140, 162],
    ],
  },
  {
    id: 2,
    order: "Phase 2",
    title: "Development & Progress Update",
    description:
      "Once the architecture is locked, I dive into engineering—shipping clean, modular builds from initial components to interactive motion with transparent milestone updates.",
    animationSpeed: 3.2,
    dotSize: 2.2,
    backdropClassName: "editorial-approach-phase-2",
    colors: [
      [213, 216, 234],
      [122, 178, 198],
    ],
    lightColors: [
      [62, 82, 102],
      [36, 97, 121],
    ],
  },
  {
    id: 3,
    order: "Phase 3",
    title: "Development & Launch",
    description:
      "Every detail is stress-tested for accessibility, SEO, and 95+ Core Web Vitals before production deployment—turning the approved blueprint into a fast, live product.",
    animationSpeed: 3.4,
    dotSize: 2.5,
    backdropClassName: "editorial-approach-phase-3",
    colors: [
      [36, 97, 121],
      [124, 196, 218],
    ],
    lightColors: [
      [28, 84, 106],
      [74, 134, 154],
    ],
  },
];

export const EDITORIAL_FAQS: readonly EditorialFaqItem[] = [
  {
    id: "faq-1",
    question: "What types of projects and roles do you take on?",
    answer:
      "I focus on lead-level frontend architecture, high-performance Next.js & TypeScript web applications, GSAP/WebGL motion experiences built to convert, and Supabase/Firebase-backed full-stack builds—working with startups, agencies, and product teams globally.",
  },
  {
    id: "faq-2",
    question:
      "How do you handle communication across international time zones?",
    answer:
      "Based in Pakistan (UTC+5), I'm flexible with working hours to create meaningful overlap with UK, EU, and US teams, paired with structured async written updates so milestones stay transparent and unblocked.",
  },
  {
    id: "faq-3",
    question: "What does your typical build process and timeline look like?",
    answer:
      "Every engagement follows three clear phases: architecture & design-token alignment, iterative feature sprints with live preview deployments, and a final QA, SEO/AIO, and 95+ Core Web Vitals performance pass before launch.",
  },
  {
    id: "faq-4",
    question: "Can you work with existing Figma designs and backend stacks?",
    answer:
      "Yes. I regularly translate Figma design systems into pixel-faithful Tailwind CSS v4 component libraries and integrate with Supabase, Firebase, REST and WebSocket APIs, and cloud media pipelines.",
  },
  {
    id: "faq-5",
    question: "How do we get started on a project or interview?",
    answer:
      "Reach out through the Contact page with a brief overview of your product, timeline, or role. I typically respond within 24 hours to schedule a quick discovery call and outline concrete next steps.",
  },
];
