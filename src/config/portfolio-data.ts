import type {
  AboutProfile,
  AppWindowId,
  BlogPostItem,
  DockAppItem,
  GalleryItem,
  NavLinkItem,
  PhotoSidebarLink,
  PortfolioProject,
  ResumeData,
  ShowreelConfig,
  SocialLinkItem,
  TechStackGroup,
  WallpaperOption,
  WindowState,
} from "@/types";

export const NAV_LINKS = [
  { id: "projects", label: "Projects", windowId: "finder" },
  { id: "contact", label: "Contact", windowId: "contact" },
  { id: "resume", label: "Resume", windowId: "resume" },
] as const satisfies readonly NavLinkItem[];

export const DOCK_APPS = [
  {
    id: "finder",
    name: "Portfolio",
    icon: "/assets/apps/finder.png",
    canOpen: true,
  },
  {
    id: "safari",
    name: "Articles",
    icon: "/assets/apps/safari.png",
    canOpen: true,
  },
  {
    id: "photos",
    name: "Gallery",
    icon: "/assets/apps/photos.png",
    canOpen: true,
  },
  {
    id: "contact",
    name: "Contact",
    icon: "/assets/apps/contact.png",
    canOpen: true,
  },
  {
    id: "terminal",
    name: "Skills",
    icon: "/assets/apps/terminal.png",
    canOpen: true,
  },
  {
    id: "trash",
    name: "Archive",
    icon: "/assets/apps/trash.png",
    canOpen: false,
  },
] as const satisfies readonly DockAppItem[];

export const WALLPAPERS = [
  {
    id: "aurora",
    label: "Sequoia Aurora",
    description: "Dynamic GPU silk mesh adapting to Light & Dark mode",
    previewImage: "/assets/wallpapers/wallpaper-default.png",
  },
  {
    id: "sequoia",
    label: "Studio Gradient",
    description: "Crisp static macOS Sequoia wallpaper",
    previewImage: "/assets/wallpapers/wallpaper-default.png",
  },
  {
    id: "figma",
    label: "Figma Cobalt",
    description: "Original deep cobalt wave from reference design",
    previewImage: "/assets/wallpapers/wallpaper-figma-export.png",
  },
  {
    id: "desktop-1",
    label: "Sequoia Dusk",
    description: "macOS desktop wallpaper edition 1",
    previewImage: "/assets/wallpapers/desktop-wallpaper-1.png",
  },
  {
    id: "desktop-2",
    label: "Ocean Horizon",
    description: "macOS desktop wallpaper edition 2",
    previewImage: "/assets/wallpapers/desktop-wallpaper-2.png",
  },
  {
    id: "desktop-3",
    label: "Alpine Ridge",
    description: "macOS desktop wallpaper edition 3",
    previewImage: "/assets/wallpapers/desktop-wallpaper-3.png",
  },
  {
    id: "desktop-4",
    label: "Midnight Silk",
    description: "macOS desktop wallpaper edition 4",
    previewImage: "/assets/wallpapers/desktop-wallpaper-4.png",
  },
  {
    id: "desktop-5",
    label: "Minimal Mist",
    description: "macOS desktop wallpaper edition 5",
    previewImage: "/assets/wallpapers/desktop-wallpaper-5.png",
  },
] as const satisfies readonly WallpaperOption[];

export const SHOWREEL_CONFIG = {
  title: "Portfolio Showreel — Flagship Engineering",
  durationLabel: "0:40",
  previewLoopUrl: null,
  fullVideoUrl: null,
  captionsUrl: null,
  posterImage: "/assets/placeholders/macbook.png",
  chapters: [
    { label: "Intro", timestampSeconds: 0 },
    { label: "UI Systems", timestampSeconds: 8 },
    { label: "AI Workflows", timestampSeconds: 20 },
    { label: "Architecture", timestampSeconds: 30 },
  ],
} as const satisfies ShowreelConfig;

export const DEMO_PROJECTS = [
  {
    id: "project-alpha",
    slug: "project-alpha",
    name: "Project Alpha — AI Workflow Workspace",
    shortName: "Project Alpha",
    tagline: "Real-time AI-assisted engineering workspace (Demo Placeholder)",
    role: "Lead Frontend & Full-Stack Engineer",
    year: "2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/placeholders/project-1.png",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://github.com/MuhammmadAwais",
    githubUrl: "https://github.com/MuhammmadAwais",
    stack: ["Next.js 16", "TypeScript", "Tailwind v4", "Supabase", "Vercel AI"],
    files: [
      {
        id: "alpha-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Demo placeholder for Project Alpha. Real case-study details, live metrics, and Saif's micro UI loop will be plugged in during Phase 5.",
          "Designed to demonstrate split Finder previews, Quick Look file windows, and full scrollable case studies.",
        ],
      },
      {
        id: "alpha-preview",
        name: "Screenshot.png",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/placeholders/project-1.png",
      },
      {
        id: "alpha-url",
        name: "project-alpha.dev",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://github.com/MuhammmadAwais",
      },
      {
        id: "alpha-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      summary:
        "Placeholder flagship engineering case study demonstrating dual-route case study architecture and scroll storytelling.",
      problem:
        "Placeholder description of the user workflow bottleneck and system latency constraints solved in this build.",
      solution:
        "Placeholder breakdown of server-first Next.js App Router streaming, optimistic mutations, and strict TypeScript boundaries.",
      highlights: [
        "Streaming AI UX with sub-100ms optimistic state updates",
        "Strict RLS database isolation and edge caching",
        "95+ Lighthouse scores across mobile and desktop",
      ],
      metrics: [
        { label: "Lighthouse Score", value: "99 / 100" },
        { label: "P95 API Latency", value: "< 85 ms" },
        { label: "Bundle Impact", value: "Code-Split" },
      ],
      architectureNodes: [
        {
          id: "client",
          label: "Next.js RSC Shell",
          sublabel: "React 19 Streaming UI",
          column: 0,
          row: 0,
        },
        {
          id: "ai-edge",
          label: "Edge AI Orchestrator",
          sublabel: "Vercel AI SDK · Tools",
          column: 1,
          row: 0,
        },
        {
          id: "cache",
          label: "Runtime State Store",
          sublabel: "Optimistic Mutations",
          column: 1,
          row: 1,
        },
        {
          id: "db",
          label: "Supabase Postgres",
          sublabel: "Row-Level Security",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "client", to: "ai-edge", label: "Stream" },
        { from: "client", to: "cache", label: "1:1 Optimistic" },
        { from: "ai-edge", to: "db", label: "Persist" },
        { from: "cache", to: "db", label: "Sync" },
      ],
      showcaseCards: [
        {
          title: "Command & Prompt Workspace",
          caption:
            "Streaming token output paired with optimistic action cards (Demo Preview).",
          image: "/assets/placeholders/project-1.png",
        },
        {
          title: "Edge Telemetry Overview",
          caption:
            "Low-latency execution trace and clean state inspection (Demo Preview).",
          image: "/assets/placeholders/macbook.png",
        },
      ],
    },
  },
  {
    id: "project-beta",
    slug: "project-beta",
    name: "Project Beta — Realtime Platform",
    shortName: "Project Beta",
    tagline: "High-concurrency web platform with live telemetry (Demo)",
    role: "Senior Frontend Engineer",
    year: "2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/placeholders/project-2.png",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://github.com/MuhammmadAwais",
    githubUrl: "https://github.com/MuhammmadAwais",
    stack: ["React 19", "Next.js", "PostgreSQL", "Motion", "Zod"],
    files: [
      {
        id: "beta-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Demo placeholder for Project Beta. Showcases complex data grids, real-time presence, and accessible keyboard workflows.",
        ],
      },
      {
        id: "beta-preview",
        name: "Screenshot.png",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/placeholders/project-2.png",
      },
      {
        id: "beta-url",
        name: "project-beta.dev",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://github.com/MuhammmadAwais",
      },
      {
        id: "beta-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      summary:
        "Placeholder architecture study highlighting resilient state synchronization and fluid Apple-grade motion.",
      problem:
        "Placeholder explanation of data staleness and UI jitter under concurrent live updates.",
      solution:
        "Placeholder implementation using deterministic state reducers, virtualized lists, and GPU-composited springs.",
      highlights: [
        "Interruptible gesture and spring UI interactions",
        "Zero-CLS responsive layouts across desktop and iOS",
        "End-to-end Zod contract validation",
      ],
      metrics: [
        { label: "Frame Rate", value: "60–120 fps" },
        { label: "Type Coverage", value: "100% Strict" },
        { label: "TTFB", value: "< 50 ms" },
      ],
      architectureNodes: [
        {
          id: "ui",
          label: "Virtualized Grid",
          sublabel: "60–120fps Viewport",
          column: 0,
          row: 0,
        },
        {
          id: "reducer",
          label: "Deterministic Engine",
          sublabel: "Zod-Guarded Actions",
          column: 1,
          row: 0,
        },
        {
          id: "presence",
          label: "Presence Channel",
          sublabel: "Delta Sync Protocol",
          column: 1,
          row: 1,
        },
        {
          id: "pg",
          label: "PostgreSQL Store",
          sublabel: "Indexed Views",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "ui", to: "reducer", label: "Dispatch" },
        { from: "ui", to: "presence", label: "Broadcast" },
        { from: "reducer", to: "pg", label: "Commit" },
        { from: "presence", to: "pg", label: "Reconcile" },
      ],
      showcaseCards: [
        {
          title: "High-Density Realtime Board",
          caption:
            "Keyboard-first navigation across live collaborative rows (Demo Preview).",
          image: "/assets/placeholders/project-2.png",
        },
        {
          title: "Presence & Diff Inspector",
          caption:
            "Deterministic conflict resolution without UI layout shifts (Demo Preview).",
          image: "/assets/placeholders/project-1.png",
        },
      ],
    },
  },
  {
    id: "project-gamma",
    slug: "project-gamma",
    name: "Project Gamma — Interactive 3D & Design System",
    shortName: "Project Gamma",
    tagline: "Design-engineered web experience with on-demand 3D (Demo)",
    role: "Design Engineer",
    year: "2025",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/placeholders/project-3.png",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://github.com/MuhammmadAwais",
    githubUrl: "https://github.com/MuhammmadAwais",
    stack: ["Next.js", "React Three Fiber", "GSAP", "Tailwind CSS"],
    files: [
      {
        id: "gamma-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Demo placeholder for Project Gamma. Built to verify multi-project Finder navigation and lazy-loaded 3D case study layouts.",
        ],
      },
      {
        id: "gamma-preview",
        name: "Screenshot.png",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/placeholders/project-3.png",
      },
      {
        id: "gamma-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      summary:
        "Placeholder case study detailing lazy-loaded WebGL scenes paired with crisp editorial typography.",
      problem:
        "Placeholder challenge of balancing interactive 3D visuals with strict Core Web Vitals budgets.",
      solution:
        "Placeholder solution using dynamic chunk splitting, compressed geometry, and demand-driven render loops.",
      highlights: [
        "Dynamic WebGL loading with zero initial LCP penalty",
        "Accessible reduced-motion fallbacks",
        "Token-driven multi-theme styling",
      ],
      metrics: [
        { label: "Initial JS", value: "< 95 KB" },
        { label: "CLS", value: "0.00" },
        { label: "Accessibility", value: "100 / 100" },
      ],
      architectureNodes: [
        {
          id: "shell",
          label: "App Router Entry",
          sublabel: "0 KB 3D on LCP",
          column: 0,
          row: 0,
        },
        {
          id: "dynamic",
          label: "Lazy R3F Boundary",
          sublabel: "ssr: false Split",
          column: 1,
          row: 0,
        },
        {
          id: "tokens",
          label: "Design Tokens v4",
          sublabel: "CSS-First Surface",
          column: 1,
          row: 1,
        },
        {
          id: "gpu",
          label: "Demand Canvas",
          sublabel: "Pauses When Hidden",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "shell", to: "dynamic", label: "Hydrate" },
        { from: "shell", to: "tokens", label: "Style" },
        { from: "dynamic", to: "gpu", label: "Render" },
        { from: "tokens", to: "gpu", label: "Theme" },
      ],
      showcaseCards: [
        {
          title: "Interactive 3D Viewport",
          caption:
            "On-demand WebGL rendering with full reduced-motion fallbacks (Demo Preview).",
          image: "/assets/placeholders/project-3.png",
        },
        {
          title: "Token-Driven Liquid Glass",
          caption:
            "Consistent contrast and vibrancy across Light & Dark palettes (Demo Preview).",
          image: "/assets/placeholders/project-2.png",
        },
      ],
    },
  },
  {
    id: "project-delta",
    slug: "project-delta",
    name: "Project Delta — Full-Stack SaaS Architecture",
    shortName: "Project Delta",
    tagline: "Production multi-tenant SaaS & automated workflows (Demo)",
    role: "Full-Stack Developer",
    year: "2025",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/placeholders/macbook.png",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://github.com/MuhammmadAwais",
    githubUrl: "https://github.com/MuhammmadAwais",
    stack: ["TypeScript", "Next.js", "Supabase", "Postgres", "Resend"],
    files: [
      {
        id: "delta-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Demo placeholder for Project Delta covering transactional workflows, multi-role RBAC, and clean API boundaries.",
        ],
      },
      {
        id: "delta-preview",
        name: "Screenshot.png",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/placeholders/macbook.png",
      },
      {
        id: "delta-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      summary:
        "Placeholder full-stack SaaS architecture study with Postgres RLS and reliable transactional pipelines.",
      problem:
        "Placeholder challenge around multi-tenant authorization, rate limiting, and zero-downtime schema evolution.",
      solution:
        "Placeholder solution using thin Next.js BFF handlers, atomic Postgres RPCs, and strict schema validation.",
      highlights: [
        "Row-Level Security verified across every role",
        "Unified transactional email adapter",
        "Clean Feature-Sliced codebase organization",
      ],
      metrics: [
        { label: "Uptime Target", value: "99.9%" },
        { label: "RLS Coverage", value: "100%" },
        { label: "Auth Latency", value: "< 40 ms" },
      ],
      architectureNodes: [
        {
          id: "bff",
          label: "Next.js BFF API",
          sublabel: "Zod + Rate-Limit RPC",
          column: 0,
          row: 0,
        },
        {
          id: "rls",
          label: "Supabase RLS Core",
          sublabel: "Multi-Tenant Isolation",
          column: 1,
          row: 0,
        },
        {
          id: "mailer",
          label: "Email Adapter",
          sublabel: "Resend / SMTP Unified",
          column: 1,
          row: 1,
        },
        {
          id: "cron",
          label: "Scheduled Heartbeat",
          sublabel: "Zero Cold Pause",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "bff", to: "rls", label: "Enforce" },
        { from: "bff", to: "mailer", label: "Notify" },
        { from: "rls", to: "cron", label: "Health" },
        { from: "mailer", to: "cron", label: "Logs" },
      ],
      showcaseCards: [
        {
          title: "Tenant & Security Envelope",
          caption:
            "Validated API routes backed by atomic Postgres rate limiting (Demo Preview).",
          image: "/assets/placeholders/macbook.png",
        },
        {
          title: "Unified Transactional Pipeline",
          caption:
            "Admin alerts and user receipts via Resend or custom-domain SMTP (Demo Preview).",
          image: "/assets/placeholders/project-3.png",
        },
      ],
    },
  },
] as const satisfies readonly PortfolioProject[];

export function getProjectBySlug(slug: string): PortfolioProject | undefined {
  return DEMO_PROJECTS.find((project) => project.slug === slug);
}

export const TECH_STACK = [
  {
    category: "Frontend",
    items: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS v4"],
  },
  {
    category: "Motion & 3D",
    items: ["Motion", "GSAP ScrollTrigger", "Lenis", "React Three Fiber"],
  },
  {
    category: "AI & Full-Stack",
    items: ["Vercel AI SDK", "Gemini", "Node.js", "Zod", "REST / BFF"],
  },
  {
    category: "Data & Cloud",
    items: ["Supabase", "PostgreSQL", "Vercel", "Cloudinary"],
  },
  {
    category: "Craft & Tooling",
    items: ["Figma", "Git", "ESLint", "Prettier"],
  },
] as const satisfies readonly TechStackGroup[];

export const BLOG_POSTS = [
  {
    id: "blog-1",
    date: "Dec 2026",
    title: "Engineering an Adaptive macOS + iOS Portfolio in Next.js 16",
    excerpt:
      "Demo article placeholder: balancing Liquid Glass spring physics with 95+ Lighthouse Core Web Vitals.",
    readTime: "6 min read",
    image: "/assets/placeholders/blog1.png",
    link: "/projects/project-alpha",
  },
  {
    id: "blog-2",
    date: "Nov 2026",
    title: "Code-Splitting Three.js and GSAP Without Losing Awwwards Polish",
    excerpt:
      "Demo article placeholder: keeping heavy WebGL scenes and smooth scroll strictly off the critical LCP path.",
    readTime: "5 min read",
    image: "/assets/placeholders/blog2.png",
    link: "/projects/project-gamma",
  },
  {
    id: "blog-3",
    date: "Oct 2026",
    title: "Feature-Sliced Architecture for AI-Assisted Full-Stack Apps",
    excerpt:
      "Demo article placeholder: structuring Next.js App Router, Supabase RLS, and streaming LLM endpoints.",
    readTime: "7 min read",
    image: "/assets/placeholders/blog3.png",
    link: "/projects/project-delta",
  },
] as const satisfies readonly BlogPostItem[];

export const PHOTOS_SIDEBAR_LINKS = [
  { id: "library", title: "Library", icon: "/assets/icons/gicon1.svg" },
  { id: "memories", title: "Highlights", icon: "/assets/icons/gicon2.svg" },
  { id: "places", title: "Workspace", icon: "/assets/icons/file.svg" },
  { id: "favorites", title: "Favorites", icon: "/assets/icons/gicon5.svg" },
] as const satisfies readonly PhotoSidebarLink[];

export const GALLERY_PHOTOS = [
  {
    id: "gal-1",
    category: "library",
    title: "Showcase Preview 01 (Demo)",
    img: "/assets/placeholders/gal1.png",
  },
  {
    id: "gal-2",
    category: "memories",
    title: "Showcase Preview 02 (Demo)",
    img: "/assets/placeholders/gal2.png",
  },
  {
    id: "gal-3",
    category: "places",
    title: "Showcase Preview 03 (Demo)",
    img: "/assets/placeholders/gal3.png",
  },
  {
    id: "gal-4",
    category: "favorites",
    title: "Showcase Preview 04 (Demo)",
    img: "/assets/placeholders/gal4.png",
  },
] as const satisfies readonly GalleryItem[];

export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@MuhammmadAwais",
    icon: "/assets/icons/github.svg",
    accentToken: "bg-surface-elevated",
    href: "https://github.com/MuhammmadAwais",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "Awais Latif",
    icon: "/assets/icons/linkedin.svg",
    accentToken: "bg-os-accent",
    href: "https://www.linkedin.com/in/awais-latif-05893b381",
  },
  {
    id: "instagram",
    label: "Instagram",
    handle: "@awaisbusinessofficial",
    icon: "/assets/icons/share.svg",
    accentToken: "bg-surface-elevated",
    href: "https://www.instagram.com/awaisbusinessofficial/",
  },
  {
    id: "email",
    label: "Email",
    handle: "Direct Message",
    icon: "/assets/icons/user.svg",
    accentToken: "bg-terminal-green",
    href: "mailto:awaisbusinessofficial@gmail.com",
  },
] as const satisfies readonly SocialLinkItem[];

export const ABOUT_PROFILE = {
  name: "Awais Latif",
  role: "Lead Frontend Engineer & Emerging Full-Stack Developer",
  headline: "Award-caliber web experiences that load fast and convert.",
  location: "Rawalpindi / Islamabad, Pakistan (Remote Worldwide)",
  timezone: "PKT (UTC+5)",
  avatarImage: "/assets/icons/logo.svg",
  bio: [
    "I'm a Lead Frontend Engineer with nearly three years of experience shipping 15+ production websites and web apps — high-performance React 19 and Next.js systems, fluid GSAP motion, and 3D/WebGL experiences built to convert.",
    "I lead frontend architecture and delivery at Nexar Solutions, standardizing code review and mentoring junior engineers. Alongside it I design systems end to end: real-time WebSocket clients, Web Worker pipelines, and Supabase / Firebase backends.",
    "I'm actively deepening my backend and system-design skills (Node.js, Express, MongoDB, auth, deployment) and learning new stacks as projects demand — aiming to grow into a full-stack engineer who can own a product from interface to infrastructure.",
  ],
  highlights: [
    "Lead Frontend Engineer at Nexar Solutions — 15+ shipped websites",
    "React 19, Next.js & TypeScript with GSAP / WebGL motion that converts",
    "Supabase, Firebase & real-time WebSocket architectures (backend skills growing)",
  ],
} as const satisfies AboutProfile;

export const RESUME_DATA = {
  name: "Awais Latif",
  title: "Lead Frontend Engineer & Emerging Full-Stack Developer",
  location: "Rawalpindi / Islamabad · Remote · PKT (UTC+5)",
  email: "awaisbusinessofficial@gmail.com",
  website: "https://github.com/MuhammmadAwais",
  summary:
    "Lead Frontend Engineer (nearly 3 years, 15+ shipped websites) specializing in React 19, Next.js, TypeScript, GSAP/WebGL motion, and Supabase/Firebase integrations — growing into full-stack with Node.js, system design, and real-time architectures.",
  pdfUrl: "/assets/resume.pdf",
  skills: [
    "TypeScript",
    "React 19",
    "Next.js 16",
    "Tailwind CSS v4",
    "Motion / GSAP",
    "React Three Fiber",
    "Supabase / PostgreSQL",
    "Redux Toolkit",
    "Firebase",
  ],
  experience: [
    {
      role: "Lead Frontend Engineer",
      company: "Nexar Solutions",
      period: "Sep 2025 – Present",
      highlights: [
        "Engineered and directed frontend architecture and delivery pipelines across client product builds.",
        "Cut production regression bugs by 35% through standardized code-review protocols.",
        "Mentored junior engineers on React, TypeScript, and motion engineering.",
      ],
    },
    {
      role: "Web Developer (Freelance)",
      company: "Fiverr · Independent B2B Clients",
      period: "Feb 2024 – Present",
      highlights: [
        "Scaled complex frontend solutions for B2B clients with robust React 19 patterns.",
        "Delivered projects consistently under deadline through optimized build processes.",
      ],
    },
  ],
  education: [
    {
      degree: "ICS — Computer Science",
      institution: "Punjab Group of Colleges",
      period: "Jul 2025 – Oct 2027",
    },
  ],
} as const satisfies ResumeData;

export const INITIAL_WINDOWS = {
  finder: {
    id: "finder",
    title: "Portfolio — Finder",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 110, y: 76 },
    size: { width: 780, height: 490 },
    data: null,
  },
  safari: {
    id: "safari",
    title: "Safari — Articles",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 180, y: 92 },
    size: { width: 820, height: 520 },
    data: null,
  },
  photos: {
    id: "photos",
    title: "Photos — Gallery",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 230, y: 108 },
    size: { width: 760, height: 500 },
    data: null,
  },
  contact: {
    id: "contact",
    title: "Contact Me",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 220, y: 84 },
    size: { width: 840, height: 530 },
    data: null,
  },
  terminal: {
    id: "terminal",
    title: "Terminal — @awais",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 160, y: 120 },
    size: { width: 640, height: 420 },
    data: null,
  },
  resume: {
    id: "resume",
    title: "Resume.pdf",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 320, y: 74 },
    size: { width: 580, height: 560 },
    data: null,
  },
  about: {
    id: "about",
    title: "About Me",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 250, y: 96 },
    size: { width: 680, height: 460 },
    data: null,
  },
  txtfile: {
    id: "txtfile",
    title: "Notes.txt",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 420, y: 140 },
    size: { width: 440, height: 360 },
    data: null,
  },
  imgfile: {
    id: "imgfile",
    title: "Quick Look",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 210, y: 100 },
    size: { width: 660, height: 460 },
    data: null,
  },
  casestudy: {
    id: "casestudy",
    title: "Case Study",
    isOpen: false,
    isMinimized: false,
    isMaximized: false,
    zIndex: 100,
    position: { x: 130, y: 68 },
    size: { width: 920, height: 580 },
    data: null,
  },
} as const satisfies Record<AppWindowId, WindowState>;
