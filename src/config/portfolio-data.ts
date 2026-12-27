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
    name: "Case Studies",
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
    previewImage: "/assets/wallpapers/wallpaper-default.webp",
    lightImage: "/assets/wallpapers/desktop-wallpaper-3.webp",
  },
  {
    id: "sequoia",
    label: "Sequoia Wave",
    description: "Dynamic Day & Night macOS wave adapting to Appearance",
    previewImage: "/assets/wallpapers/wallpaper-default.webp",
    lightImage: "/assets/wallpapers/desktop-wallpaper-3.webp",
  },
  {
    id: "desktop-1",
    label: "Sequoia Rays",
    description: "Dynamic sunlit horizon & twilight beams",
    previewImage: "/assets/wallpapers/desktop-wallpaper-5.webp",
    lightImage: "/assets/wallpapers/desktop-wallpaper-4.webp",
  },
  {
    id: "figma",
    label: "Figma Cobalt",
    description: "Original deep cobalt wave from reference design",
    previewImage: "/assets/wallpapers/wallpaper-figma-export.webp",
  },
  {
    id: "desktop-2",
    label: "Ocean Horizon",
    description: "Warm sunset gradients across ocean dunes",
    previewImage: "/assets/wallpapers/desktop-wallpaper-2.webp",
  },
  {
    id: "desktop-3",
    label: "Alpine Day",
    description: "Crisp daylight azure silk wave",
    previewImage: "/assets/wallpapers/desktop-wallpaper-3.webp",
  },
  {
    id: "desktop-4",
    label: "Sunlit Rays",
    description: "Warm morning light shafts over cobalt sky",
    previewImage: "/assets/wallpapers/desktop-wallpaper-4.webp",
  },
  {
    id: "desktop-5",
    label: "Twilight Rays",
    description: "Cool nocturnal indigo & aurora rays",
    previewImage: "/assets/wallpapers/desktop-wallpaper-5.webp",
  },
] as const satisfies readonly WallpaperOption[];

export const SHOWREEL_CONFIG = {
  title: "Portfolio Showreel — Flagship Engineering",
  durationLabel: "0:40",
  previewLoopUrl: null,
  fullVideoUrl: null,
  captionsUrl: null,
  posterImage: "/assets/projects/integri-ai/landing-hero.webp",
  chapters: [
    { label: "Intro", timestampSeconds: 0 },
    { label: "AI Systems", timestampSeconds: 8 },
    { label: "Exchanges & Maps", timestampSeconds: 20 },
    { label: "Motion Lab", timestampSeconds: 30 },
  ],
} as const satisfies ShowreelConfig;

export const DEMO_PROJECTS = [
  {
    id: "integri-ai",
    slug: "integri-ai",
    name: "Integri AI — 3-App Multi-LLM SaaS Ecosystem",
    shortName: "Integri AI",
    tagline:
      "Multi-model AI web client, 3D/GSAP marketing funnel & 34k-LOC virtualized operations admin console",
    role: "Lead Frontend Engineer (Nexar Solutions · Aug 2025 – Dec 2026)",
    year: "2025–2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/integri-ai/app-multichat.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://www.integri.app",
    githubUrl: "",
    stack: [
      "React 19",
      "TypeScript",
      "Redux Toolkit (7 Slices)",
      "Native WebSockets",
      "Web Workers",
      "Firebase + JWT",
      "Three.js / GSAP",
      "29 Locales",
    ],
    files: [
      {
        id: "integri-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Three-application AI productivity ecosystem uniting the 32-route React 19 web client (www.integri.app), a 9-scene 3D/GSAP marketing funnel (7 R3F canvases + 2 model-viewers, 23-card 3D ring, 6,000px ScrollTrigger), and a 34,290-LOC (26-route) operations admin console (63 combined routes).",
          "Supports 28 active frontier models across 9 provider groups with up to 6 isolated Multi-Chat WebSocket lanes, a 1M-token Transferable ArrayBuffer Web Worker GitHub Repo Packer, 16kHz PCM voice with instant RMS VAD barge-in, 4-step direct presigned S3 OCR, Firebase + single-flight Sentinel JWT auth, RevenueCat/Stripe billing, and 29 locales (4 RTL).",
        ],
      },
      {
        id: "integri-preview",
        name: "MultiChat-Workspace.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/integri-ai/app-multichat.webp",
      },
      {
        id: "integri-landing",
        name: "Enterprise-Landing.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/integri-ai/landing-hero.webp",
      },
      {
        id: "integri-url",
        name: "integri.app",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://www.integri.app",
      },
      {
        id: "integri-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      headlineLead: "Multi-LLM AI",
      headlineItalic: "ecosystem",
      overviewLineOne: "Integri",
      overviewLineTwo: "Studio",
      featureGroups: [
        {
          id: "multichat",
          label: "Multi-Chat Engine",
          subtitle: "Six frontier models, one prompt",
          lineOne: "Multi",
          lineTwo: "Chat",
          slides: [
            {
              id: "ig-mc-1",
              image: "/assets/projects/integri-ai/app-multichat.webp",
              title: "4-Column Concurrent LLM Streaming",
              calloutTag: "6 WS Lanes",
              calloutNote:
                "Grok 4, Claude Haiku 4.5, Gemini 3 & GPT-5.2 stream side-by-side over isolated WebSocketService lanes.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "ig-mc-2",
              image: "/assets/projects/integri-ai/app-agents.webp",
              title: "Custom Agent Directives Modal",
              calloutTag: "7 Redux Slices",
              calloutNote:
                "Isolated agent prompt directives & quota state prevent cross-lane re-render cascades.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "ig-mc-3",
              image: "/assets/projects/integri-ai/landing-memory.webp",
              title: "Persistent Cross-Model Memory",
              calloutTag: "Global Memory",
              calloutNote:
                "Shares structured preferences across 28 models & 9 providers without re-prompting.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
            {
              id: "ig-mc-4",
              image: "/assets/projects/integri-ai/app-imagegen.webp",
              title: "Image Studio & Light Theme Parity",
              calloutTag: "29 Locales · RTL",
              calloutNote:
                "Full Light/Dark parity paired with 4-step S3 OCR ingestion & 29-locale RTL/LTR support.",
              desktopSlot: "mid-right",
              calloutSide: "left",
            },
          ],
        },
        {
          id: "landing",
          label: "Enterprise Funnel",
          subtitle: "3D motion built for B2B conversion",
          lineOne: "Growth",
          lineTwo: "Funnel",
          slides: [
            {
              id: "ig-ld-1",
              image: "/assets/projects/integri-ai/landing-hero.webp",
              title: "Enterprise Hero & Split Theme Preview",
              calloutTag: "9 3D Scenes",
              calloutNote:
                "Communicates 28-model breadth & dark/light parity in under 5 seconds above the fold.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "ig-ld-2",
              image: "/assets/projects/integri-ai/landing-highlights.webp",
              title: "Isometric Multi-Modal Bento",
              calloutTag: "23-Card 3D Ring",
              calloutNote:
                "Translates 16kHz PCM voice, agents & frustum-culled 3D feature ring into scannable buyer proof.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "ig-ld-3",
              image: "/assets/projects/integri-ai/landing-memory.webp",
              title: "Zero-Friction Memory Architecture",
              calloutTag: "Brevo REST API",
              calloutNote:
                "Backed by 35-line direct Brevo REST lead capture with zero heavy third-party form SDK bloat.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "admin",
          label: "Ops & Publishing",
          subtitle: "Virtualized admin & calibration",
          lineOne: "Ops",
          lineTwo: "Admin",
          slides: [
            {
              id: "ig-ad-1",
              // Phase 7.2 swap: /assets/projects/integri-ai/admin-calibration.webp
              image: "/assets/projects/integri-ai/app-agents.webp",
              title: "Personalization & Memory Calibration",
              calloutTag: "34k-LOC Admin",
              calloutNote:
                "26-route ops console with 5-page Personalization & Memory Calibration suite.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "ig-ad-2",
              image: "/assets/projects/integri-ai/app-blogs.webp",
              title: "29-Locale Content & Knowledge Hub",
              calloutTag: "TanStack Virtual",
              calloutNote:
                "Virtualized News & Blogs publishing synchronized across 29 localized editions.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "ig-ad-3",
              // Phase 7.2 swap: /assets/projects/integri-ai/admin-usage-models.webp
              image: "/assets/projects/integri-ai/app-imagegen.webp",
              title: "Telemetry, Orders & Media Surface",
              calloutTag: "Sentinel JWT",
              calloutNote:
                "Single-flight Firebase + Backend JWT refresh queue plus Stripe/DingConnect order ops.",
              desktopSlot: "mid-right",
              calloutSide: "left",
            },
          ],
        },
      ],
      narrative: {
        heroHeadline: "Unifying 28 AI models into one calm, high-concurrency",
        heroItalic: "web ecosystem",
        tags: [
          "Multi-LLM SaaS",
          "Realtime WebSockets",
          "Web Workers",
          "3-App Ecosystem",
        ],
        stats: [
          { value: "3 Apps", label: "63 Combined Routes" },
          { value: "6 Lanes", label: "Concurrent WS Streams" },
          { value: "28", label: "Models · 9 Providers" },
          { value: "29", label: "Locales (4 RTL)" },
          { value: "34.3k", label: "Admin JS/TS LOC" },
        ],
        sidebarSummary:
          "**Integri AI** is a 3-surface multi-model AI ecosystem uniting a daily React 19 web client, 3D/GSAP marketing funnel, and 34k-LOC operations admin. Led frontend architecture at Nexar Solutions across ==63 combined routes==, real-time multi-lane streaming, and *29-locale publishing*.",
        challenge: [
          "Power users rarely rely on a single AI model — they draft with Claude, verify reasoning with GPT or Grok, and generate visuals elsewhere. Juggling separate subscriptions meant **constant context loss and tab fatigue**, while naive frontends froze the browser whenever users streamed multiple columns at once or uploaded full GitHub repositories.",
          "Simultaneously, the business needed **three tightly aligned surfaces** sharing *one authentication and monetization truth*: a high-concurrency daily web client (32 routes), a 3D/GSAP marketing site communicating 28-model breadth in seconds (5 routes), and an internal operations console (26 routes) managing virtualized publishing, Stripe orders, and __Global Memory Calibration__.",
        ],
        goals: [
          "Stream up to ==six frontier LLMs== side-by-side over resilient WebSockets with pre-connection queuing and ==7 strict Redux slices==.",
          "Eliminate main-thread freezes during ==1M-token ZIP== repository packing, *4-step S3 OCR*, and __16kHz PCM voice__ sessions with instant barge-in.",
          "Unify **Firebase Auth**, backend JWT single-flight refresh, and __RevenueCat / Stripe__ billing across every surface.",
          "Ship Light/Dark parity across ==29 locales== (4 RTL) alongside a ==34k-LOC Admin Console== with TanStack Virtual tables and 5-page *Memory Calibration*.",
        ],
        approach: [
          "Rather than scattering ad-hoc fetch streams across components, we built a clean __WebSocketService__ with an **imperative pre-connection queue** — shared as a singleton for single chat and Image Studio, and instantiated per column for up to ==6 concurrent Multi-Chat lanes==. State was split across ==seven strict Redux Toolkit slices== while heavy GitHub ZIP extraction and js-tiktoken counting moved into a __dedicated Web Worker__ transferring *ArrayBuffers*.",
          "On the acquisition side, we engineered ==9 interactive 3D scenes== (7 R3F canvases + 2 model-viewers), a frustration-free **23-card 3D feature ring** with angular frustum culling, ==6,000px GSAP ScrollTrigger== storytelling, and 35-line direct Brevo REST lead capture. Internally, the ==34,290-LOC Admin Console== pairs a single-flight tokenReadyPromise refresh lock with **TanStack Virtual** publishing tables and a 5-page *Personalization & Memory Calibration* suite.",
        ],
        approachFigure: {
          image: "/assets/projects/integri-ai/app-multichat.webp",
          title: "4-Column Concurrent Multi-LLM Workspace",
          tag: "Multi-Chat Engine",
          caption:
            "One prompt fans out across Grok 4, Claude Haiku 4.5, Gemini 3, and GPT-5.2 over isolated WebSocketService lanes while sharing persistent Global Memory.",
        },
        architectureIntro:
          "Across the 32-route web client, __Web Worker pipeline__, 9-scene 3D marketing funnel, and ==34,290-LOC admin console==, every boundary was drawn to keep interactive frame times *predictable under heavy streaming load*.",
        decisionsIntro:
          "Three architectural trade-offs defined the **responsiveness** and long-term maintainability of the ecosystem.",
        decisionsFigure: {
          image: "/assets/projects/integri-ai/landing-hero.webp",
          title: "Enterprise Marketing Platform & Dual-Theme Preview",
          tag: "Growth Funnel",
          caption:
            "Nine interactive 3D scenes (7 R3F + 2 model-viewers), a 23-card feature ring, and 35-line direct Brevo REST lead capture.",
        },
        resultsIntro:
          "Consolidating three separate surfaces around **one disciplined frontend architecture** gave both end users and internal operators a noticeably *faster, more reliable product*:",
        results: [
          "Delivered ==63 production routes== across the 3-app ecosystem (32 Web App, 26 Ops Admin, 5 3D Marketing Funnel) unified by __Firebase + Backend JWT__ auth.",
          "Sustained responsive 60fps interaction during ==6-lane LLM streaming== (28 models, 9 providers) and **1M-token GitHub ZIP ingestion** via transferable ArrayBuffer Web Workers.",
          "Shipped a ==34,290-LOC Ops Admin Console== featuring __TanStack Virtual__ News/Blogs tables, a 5-page *Personalization & Memory Calibration* suite, and Stripe/DingConnect order tracking.",
          "Launched full Light/Dark parity across ==29 localized languages== (including RTL ar/fa/ur/ps + LTR KaTeX BiDi protection) paired with a **9-scene 3D/GSAP** marketing site.",
        ],
      },
      specTable: [
        {
          layer: "Web Client",
          technology:
            "React 19 · TypeScript · Redux Toolkit (7 Slices) · i18next",
          purpose:
            "==32 routes==, up to 6-lane __Multi-Chat streaming__, Custom Agents, Image Studio & ==29 locales== (4 RTL)",
        },
        {
          layer: "Realtime & Worker",
          technology:
            "Native WebSockets · Web Worker (JSZip/tiktoken) · 16kHz PCM",
          purpose:
            "__Pre-connection queue__, ==1M-token ZIP== packing, *4-step S3 OCR* & RMS VAD voice barge-in",
        },
        {
          layer: "3D Marketing Funnel",
          technology:
            "Three.js / R3F · model-viewer · GSAP ScrollTrigger · Brevo",
          purpose:
            "==9 3D scenes== (7 R3F + 2 model-viewer), 23-card ring, ==6,000px choreography== & zero-SDK leads",
        },
        {
          layer: "Ops Admin Console",
          technology: "React 19 · TanStack Virtual/Table/Query · Sentinel JWT",
          purpose:
            "==34,290 JS/TS LOC== across 26 routes for __virtualized publishing__, *5-page Memory Calibration* & Stripe ops",
        },
      ],
      summary:
        "Architected a 3-surface AI SaaS ecosystem (63 combined routes) — a 32-route React 19 multi-model web client, a 9-scene 3D/GSAP marketing funnel, and a 34,290-LOC (26-route) virtualized operations admin console sharing Firebase + single-flight JWT auth and strict state boundaries.",
      problem:
        "Running side-by-side streaming across up to 6 LLMs while ingesting 1M-token GitHub repositories, processing 16kHz PCM voice with barge-in, and serving 29 locales (4 RTL) easily freezes the browser main thread and creates auth/socket race conditions across web and admin surfaces.",
      solution:
        "Engineered a resilient WebSocketService with imperative pre-connection queues (isolated sockets per Multi-Chat lane), offloaded GitHub ZIP/cl100k_base packing to a Transferable ArrayBuffer Web Worker, partitioned 7 Redux Toolkit slices, and built a single-flight Sentinel JWT queue with TanStack Virtual News/Blogs tables in the Admin Console.",
      highlights: [
        "Architected a 3-surface AI SaaS ecosystem — 6 concurrent Multi-Chat WebSocket lanes across 28 models, a 1M-token Web Worker GitHub Repo Packer, 29-locale RTL/LTR parity, and a 34k-LOC virtualized operations admin console",
        "Offloaded 1M-token GitHub repository ZIP extraction and cl100k_base tokenization into a dedicated Web Worker using Transferable ArrayBuffers with zero main-thread UI freeze",
        "Unified Firebase Auth + single-flight Backend JWT refresh, RevenueCat/Stripe + DingConnect billing ops, 16kHz PCM voice with instant RMS VAD barge-in, and 4-step direct S3 OCR",
      ],
      metrics: [
        { label: "Ecosystem Scale", value: "3 Apps · 63 Routes" },
        { label: "Parallel AI Lanes", value: "6 WS · 28 Models" },
        { label: "i18n & Admin", value: "29 Locales · 34k LOC" },
      ],
      surfaces: [
        {
          id: "webapp",
          label: "AI Web Client",
          summary:
            "32-route React 19 + TypeScript workspace featuring up to 6-column Multi-Chat streaming, Custom Agent Builder, Image Studio, 16kHz PCM voice with VAD barge-in, and Global Memory.",
        },
        {
          id: "landing",
          label: "3D Marketing Site",
          summary:
            "5-route conversion funnel combining 9 3D scenes (7 R3F + 2 model-viewer), a frustum-culled 23-card 3D ring, 6,000px GSAP ScrollTrigger choreography, and direct Brevo REST lead capture.",
        },
        {
          id: "admin",
          label: "Ops Admin Console",
          summary:
            "34,290-LOC internal operations portal (26 routes) with TanStack Virtual News/Blogs tables, 5-page Personalization & Memory Calibration, Sentinel JWT auth, and Stripe/DingConnect ops.",
        },
      ],
      gallerySlides: [
        {
          id: "integri-s1",
          surfaceId: "webapp",
          tag: "Web App · Multi-Chat",
          title: "4-Column Concurrent Multi-LLM Streaming",
          image: "/assets/projects/integri-ai/app-multichat.webp",
          caption:
            "Side-by-side token streaming across Grok 4, Claude Haiku 4.5, Gemini 3, and GPT-5.2 backed by isolated per-lane WebSocketService instances and shared Global Memory.",
        },
        {
          id: "integri-s2",
          surfaceId: "landing",
          tag: "Landing · Enterprise Hero",
          title: "Enterprise Positioning & Dual-Theme Preview",
          image: "/assets/projects/integri-ai/landing-hero.webp",
          caption:
            "High-conversion above-the-fold hero showcasing dark/light workspace parity, multi-provider trust marks, and zero-friction CTA routing.",
        },
        {
          id: "integri-s3",
          surfaceId: "landing",
          tag: "Landing · Capabilities Bento",
          title: "Isometric Multi-Modal Capabilities Showcase",
          image: "/assets/projects/integri-ai/landing-highlights.webp",
          caption:
            "2×2 visual architecture bento translating 16kHz PCM voice, custom agents, and the 23-card 3D feature ring into scannable buyer proof.",
        },
        {
          id: "integri-s4",
          surfaceId: "landing",
          tag: "Landing · Global Memory",
          title: "Cross-Model Persistent Memory Narrative",
          image: "/assets/projects/integri-ai/landing-memory.webp",
          caption:
            "Visual explanation of how Integri preserves structured user preferences across 28 models and 9 provider groups without re-prompting.",
        },
        {
          id: "integri-s5",
          surfaceId: "webapp",
          tag: "Web App · Light Theme",
          title: "AI Image Generation Studio & Prompt Gallery",
          image: "/assets/projects/integri-ai/app-imagegen.webp",
          caption:
            "Full Light/Dark theme parity for visual synthesis workflows, paired with 4-step direct presigned S3 OCR ingestion and instant gallery inspection.",
        },
        {
          id: "integri-s6",
          surfaceId: "admin",
          tag: "Web App & Admin · Agents",
          title: "Custom Agent Directives & Calibration Controls",
          image: "/assets/projects/integri-ai/app-agents.webp",
          caption:
            "Modular system-directive configuration backed by 7 Redux slices and governed from the 26-route virtualized Operations Admin Console.",
        },
        {
          id: "integri-s7",
          surfaceId: "admin",
          tag: "Ecosystem · Content Hub",
          title: "Multi-Locale Knowledge & Publishing Surface",
          image: "/assets/projects/integri-ai/app-blogs.webp",
          caption:
            "TanStack Virtual publishing surface synchronized across 29 locales (4 RTL) with zero layout shift.",
        },
      ],
      storyChapters: [
        {
          id: "integri-c1",
          tag: "Concurrent UX",
          title: "Comparing 4+ frontier models without tab-switching friction",
          body: "Power users previously copy-pasted prompts across separate AI subscriptions. The Multi-Chat workspace dispatches one prompt across up to 6 isolated WebSocket lanes, streaming tokens independently per column with pre-connection queuing and optimistic quota updates.",
          image: "/assets/projects/integri-ai/app-multichat.webp",
        },
        {
          id: "integri-c2",
          tag: "Conversion Funnel",
          title: "Bridging 3D WebGL spectacle with B2B conversion speed",
          body: "The 5-route marketing surface pairs 9 interactive 3D scenes (7 R3F canvases + 2 model-viewers), a 23-card frustum-culled ring, and a 6,000px GSAP ScrollTrigger narrative with 35-line direct Brevo REST lead capture.",
          image: "/assets/projects/integri-ai/landing-hero.webp",
        },
        {
          id: "integri-c3",
          tag: "Theme & Modality Parity",
          title: "Unified design tokens across text, image, voice & 29 locales",
          body: "Every modal, image studio, and custom agent honors Light/Dark parity and RTL/LTR localization across 29 languages (with LTR KaTeX BiDi protection), governed centrally through the 34,290-LOC Operations Admin portal.",
          image: "/assets/projects/integri-ai/app-imagegen.webp",
        },
      ],
      tradeOffs: [
        {
          title: "Dedicated Web Worker for 1M-Tok Packing",
          decision:
            "Offloaded GitHub ZIP extraction and **cl100k_base BPE counting** to `repoPackerWorker.ts` via transferable *ArrayBuffers*, isolating binary blobs in `repoBlobStore.ts`.",
          impact:
            "Typing, scrolling, and concurrent WebSocket rendering stay **fluid at 60fps** during massive repo ingestion.",
        },
        {
          title: "Isolated Per-Lane WS + Pre-Conn Queue",
          decision:
            "Built a zero-SDK __WebSocketService__ with imperative **pre-connection queuing** and deferred Strict-Mode close, spawning isolated sockets per Playground column (up to ==6 lanes==).",
          impact:
            "Zero lost early prompts, zero cross-lane interference, and predictable cleanup across ==28 models==.",
        },
        {
          title: "Single-Flight JWT + Virtualized Admin",
          decision:
            "Deduplicated concurrent auth refreshes via `tokenReadyPromise` + `failedQueue` and virtualized News/Blogs tables with **TanStack Virtual** inside the ==34k-LOC Admin==.",
          impact:
            "Eliminated 401 refresh stampedes and sustained smooth *60fps* browsing across operational datasets.",
        },
      ],
      architectureNodes: [
        {
          id: "client",
          label: "React 19 Web Client",
          sublabel: "32 Routes · 29 Locales",
          column: 0,
          row: 0,
        },
        {
          id: "worker",
          label: "Web Worker + Voice",
          sublabel: "1M-Tok ZIP · 16kHz PCM",
          column: 0,
          row: 1,
        },
        {
          id: "ws",
          label: "6-Lane WS Gateway",
          sublabel: "28 Models · 9 Providers",
          column: 1,
          row: 0,
        },
        {
          id: "admin",
          label: "34.3k-LOC Ops Admin",
          sublabel: "26 Routes · TanStack",
          column: 1,
          row: 1,
        },
        {
          id: "auth",
          label: "Firebase + JWT + S3",
          sublabel: "Single-Flight · Stripe",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "client", to: "ws", label: "6 WS Lanes" },
        { from: "worker", to: "ws", label: "ArrayBuffer" },
        { from: "ws", to: "auth", label: "JWT + S3 OCR" },
        { from: "admin", to: "auth", label: "Single-Flight" },
      ],
      showcaseCards: [
        {
          title: "4-Column Concurrent Multi-Chat",
          caption:
            "Synchronized streaming across Grok 4, Claude Haiku 4.5, Gemini 3, and GPT-5.2.",
          image: "/assets/projects/integri-ai/app-multichat.webp",
        },
        {
          title: "Enterprise Marketing Platform",
          caption:
            "9-scene 3D + GSAP conversion funnel driving cross-platform installs and B2B trials.",
          image: "/assets/projects/integri-ai/landing-hero.webp",
        },
      ],
    },
  },
  {
    id: "ride-with-pals",
    slug: "ride-with-pals",
    name: "Ride With Pals — Geospatial Endurance Platform",
    shortName: "Ride With Pals",
    tagline:
      "Dual-app cycling & endurance club platform (Web App + Landing + Admin) with GPX telemetry & Stripe Connect",
    role: "Lead Frontend Engineer (Nexar Solutions · Aug 2025 – Dec 2026)",
    year: "2025–2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/ride-with-pals/map-clubs.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://ride-with-pals.vercel.app",
    githubUrl: "",
    stack: [
      "React 19",
      "TypeScript (319 Modules)",
      "RTK Query (158 Endpoints)",
      "Socket.IO 8s ACK",
      "GPX 1.1 / Haversine",
      "Stripe Connect",
      "Strava OAuth",
      "Lingui (17 Locales)",
    ],
    files: [
      {
        id: "rwp-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Dual-application endurance sports platform combining the public landing & athlete web application (Ride-WP) with a dedicated club & platform governance portal (Ride-WP-Admin) sharing 1:1 mirrored Tailwind v4 design tokens.",
          "Built across 319 TypeScript modules (76,955 LOC), 156 routes, 158 RTK Query endpoints (12 tagTypes), 17 Lingui locales (with RTL), a zero-dependency DOMParser GPX 1.1 + Haversine elevation engine, 7-stage fallback geocoder, Socket.IO 8s ACK chat, 5-flag club RBAC, HTTP 402 subscription recovery, Strava OAuth, and Stripe Connect commercial payouts.",
        ],
      },
      {
        id: "rwp-map",
        name: "Geospatial-Club-Map.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/ride-with-pals/map-clubs.webp",
      },
      {
        id: "rwp-telemetry",
        name: "Cornisas-GPX-Route.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/ride-with-pals/cornisas-tall.webp",
      },
      {
        id: "rwp-url",
        name: "ride-with-pals.vercel.app",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://ride-with-pals.vercel.app",
      },
      {
        id: "rwp-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      headlineLead: "Geospatial endurance",
      headlineItalic: "platform",
      overviewLineOne: "Ride",
      overviewLineTwo: "Pals",
      featureGroups: [
        {
          id: "discovery",
          label: "Geospatial Discovery",
          subtitle: "Regional club maps & filters",
          lineOne: "Club",
          lineTwo: "Map",
          slides: [
            {
              id: "rwp-ds-1",
              image: "/assets/projects/ride-with-pals/map-clubs.webp",
              title: "Regional Clustered Club Map",
              calloutTag: "7-Stage Geocoder",
              calloutNote:
                "Clusters endurance clubs with floating dark-glass sport filters & local-first fallback geocoding.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "rwp-ds-2",
              image: "/assets/projects/ride-with-pals/explore-grid.webp",
              title: "Explore Clubs Discipline Grid",
              calloutTag: "158 RTK Endpoints",
              calloutNote:
                "12-tag RTK Query cache prefetches road, gravel & trail club pages across 156 routes.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "rwp-ds-3",
              image: "/assets/projects/ride-with-pals/onboarding-split.webp",
              title: "Editorial Split-Screen Club Onboarding",
              calloutTag: "17 Lingui Locales",
              calloutNote:
                "Phase-guided club registration pairing misty endurance visuals with RTL-ready i18n.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "telemetry",
          label: "GPX Route Telemetry",
          subtitle: "Instant elevation & slope charts",
          lineOne: "GPX",
          lineTwo: "Routes",
          slides: [
            {
              id: "rwp-tl-1",
              image: "/assets/projects/ride-with-pals/cornisas-tall.webp",
              title: "Cornisas Ride — Full GPX & Slope Profile",
              calloutTag: "0ms Browser GPX",
              calloutNote:
                "Parses GPX 1.1 XML locally via 3-tier DOMParser + Haversine math — zero GIS bloat.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "rwp-tl-2",
              image: "/assets/projects/ride-with-pals/schedule.webp",
              title: "Monthly Ride Agenda & RSVP Sync",
              calloutTag: "Strava OAuth",
              calloutNote:
                "Synchronizes recurring departures, pace targets & dual-mode Strava activity leaderboards.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "rwp-tl-3",
              // Phase 7.2 optional swap: /assets/projects/ride-with-pals/strava-leaderboard.webp
              image: "/assets/projects/ride-with-pals/map-clubs.webp",
              title: "Viewport-Bounded Geospatial Filtering",
              calloutTag: "Socket.IO 8s ACK",
              calloutNote:
                "Paired with real-time club ride chat featuring 8s ACK timeouts on rural cellular networks.",
              desktopSlot: "mid-right",
              calloutSide: "left",
            },
          ],
        },
        {
          id: "admin",
          label: "Admin & Payouts",
          subtitle: "Club governance & Stripe payouts",
          lineOne: "Club",
          lineTwo: "Admin",
          slides: [
            {
              id: "rwp-ad-1",
              image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
              title: "Stripe Connect Commercial Payouts",
              calloutTag: "HTTP 402 Recovery",
              calloutNote:
                "Token-scoped x-subscription-key retry recovery & PCI-DSS Stripe Connect payout ledgers.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "rwp-ad-2",
              image: "/assets/projects/ride-with-pals/club-admin.webp",
              title: "Dark Bento Club Governance Console",
              calloutTag: "5-Flag RBAC",
              calloutNote:
                "Granular permission gates separating rides, news, discounts, member approvals & fees.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "rwp-ad-3",
              image: "/assets/projects/ride-with-pals/onboarding-split.webp",
              title: "Multi-Phase Club Verification Pipeline",
              calloutTag: "319 TS Modules",
              calloutNote:
                "1:1 mirrored Tailwind v4 design tokens spanning 76,955 LOC across Web App & Admin.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
      ],
      narrative: {
        heroHeadline:
          "Scaling a 319-module endurance club platform across maps, GPX &",
        heroItalic: "Stripe Connect",
        tags: [
          "Geospatial SaaS",
          "RTK Query",
          "GPX Telemetry",
          "Stripe Connect",
        ],
        stats: [
          { value: "319", label: "TypeScript Modules" },
          { value: "158", label: "RTK Query Endpoints" },
          { value: "156", label: "App & Admin Routes" },
          { value: "17", label: "Lingui Locales" },
          { value: "0ms", label: "Browser GPX Parse" },
        ],
        sidebarSummary:
          "**Ride With Pals** unifies cycling, trail running, and triathlon clubs in one dual-app React 19 platform (athlete web app + club admin) across ==319 TypeScript modules== with regional maps, __0ms browser GPX telemetry__, Socket.IO 8s ACK chat, and *Stripe Connect payouts*.",
        challenge: [
          "Endurance clubs historically glue together **five disconnected tools**: Strava for GPX routes, WhatsApp for group ride updates, spreadsheets for RSVPs, bank transfers for membership fees, and social posts to attract visiting riders. Every handoff creates *friction, stale schedules, and silent payment failures*.",
          "From a frontend architecture perspective, unifying ==156 distinct routes== across an athlete web app (Ride-WP) and a platform governance console (Ride-WP-Admin) while supporting ==17 Lingui languages== risked massive cache duplication, slow geocoding bills, expired-subscription lockouts, and subtle __RBAC permission leaks__.",
        ],
        goals: [
          "Normalize ==158 REST endpoints== into typed RTK Query slices with ==12 tagTypes== and deterministic __HTTP 402 subscription recovery__.",
          "Compute **GPX 1.1 distance and elevation gain** directly in the browser (0ms) alongside a __7-stage fallback geocoder__ for rural club discovery.",
          "Guarantee explicit delivery feedback for group ride chat over flaky rural cellular networks via ==8-second Socket.IO ACKs==.",
          "Separate athlete, captain, club-admin, and platform-admin capabilities cleanly via ==5-flag club RBAC==, *Strava OAuth*, and *Stripe Connect payouts*.",
        ],
        approach: [
          "We anchored both React 19 + Vite 8 applications on strict TypeScript contracts (==319 modules==, 76,955 LOC) and a __158-endpoint RTK Query__ layer. Our customBaseQuery strips backend response envelopes, injects Lingui Accept-Language headers across ==17 locales==, and recovers cleanly from 402 SUBSCRIPTION_EXPIRED via token-scoped x-subscription-key retries.",
          "For route telemetry, we wrote a **zero-dependency browser GPX 1.1 engine** (DOMParser + *Haversine geometry*) computing distance and climb gain in ==0ms client-side==, paired with a __7-stage fallback geocoder__ (sessionStorage + city/country tables + Nominatim/Google fallback) and **1:1 mirrored Tailwind v4 design tokens** across Web App and Admin.",
        ],
        approachFigure: {
          image: "/assets/projects/ride-with-pals/map-clubs.webp",
          title: "Regional Clustered Club Discovery Map",
          tag: "Geospatial Discovery",
          caption:
            "Viewport-bounded club clustering with floating dark-glass discipline filters and a 7-stage local-first geocoder fallback.",
        },
        architectureIntro:
          "Separating client-side __GPX computation__, 158-endpoint RTK Query caching, 8s ACK Socket.IO messaging, and Stripe/Strava integrations kept both applications fast and *maintainable at 156-route scale*.",
        decisionsIntro:
          "Key engineering choices focused on removing **third-party GIS bloat** and hardening real-world mobile rider reliability.",
        decisionsFigure: {
          image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
          title: "Stripe Connect Commercial Payouts & Billing Recovery",
          tag: "Club Governance",
          caption:
            "Dedicated club treasurer console handling PCI-DSS payouts, membership tiers, and deterministic HTTP 402 recovery states.",
        },
        resultsIntro:
          "Shipping a unified dual-app architecture gave endurance communities **one operational home** across ==17 locales==:",
        results: [
          "Scaled ==319 TypeScript modules== (76,955 LOC), ==156 routes==, and __158 RTK Query endpoints__ sharing 1:1 mirrored Light/Dark Tailwind v4 tokens across Web App and Admin.",
          "Eliminated GIS bundle bloat and backend round-trips for GPX previews via a *zero-dependency* __DOMParser + Haversine__ browser engine + __7-stage geocoder__.",
          "Prevented silent message loss on weak cellular connections with an ==8-second Socket.IO ACK== timeout and pending-connect emit queue.",
          "Delivered **5-flag club RBAC**, deterministic __HTTP 402 recovery__, dual-mode *Strava Sync leaderboards*, ==17 Lingui locales==, and *Stripe Connect commercial payouts*.",
        ],
      },
      specTable: [
        {
          layer: "Dual-App Core",
          technology:
            "React 19 · Vite 8 · TypeScript (319 Modules) · 156 Routes",
          purpose:
            "Sibling-tokenized endurance platform uniting public landing, athlete app & **club admin**",
        },
        {
          layer: "State, Cache & RBAC",
          technology: "RTK Query (158 Endpoints · 12 Tags) · 5-Flag RBAC",
          purpose:
            "__Envelope unwrapping__, granular club gating & deterministic ==HTTP 402 retry recovery==",
        },
        {
          layer: "Geospatial & GPX",
          technology: "Native DOMParser GPX 1.1 · Haversine · 7-Stage Geocoder",
          purpose:
            "==0ms browser elevation== parsing & resilient Leaflet/Google Maps regional club clustering",
        },
        {
          layer: "Realtime & Commerce",
          technology:
            "Socket.IO (8s ACK) · Stripe Connect · Strava OAuth · Lingui",
          purpose:
            "Reliable group ride chat, *commercial club payouts*, Strava leaderboards & ==17 locales==",
        },
      ],
      summary:
        "Engineered a large-scale dual-app geospatial endurance platform (319 TypeScript modules, 76,955 LOC, 156 routes, 158 RTK Query endpoints) uniting club discovery, 0ms GPX route telemetry, real-time rider chat, Strava sync, and Stripe Connect administration.",
      problem:
        "Endurance clubs juggle disconnected tools for route GPX files, regional discovery maps, ride RSVPs, member chat, and commercial membership payouts — creating brittle caches, slow map renders, expired-plan lockouts, and inconsistent role permissions across 17 languages.",
      solution:
        "Structured a 158-endpoint RTK Query normalized cache (12 tagTypes) with 5-flag RBAC and token-scoped HTTP 402 retry recovery, built a zero-dependency client-side 3-tier DOMParser GPX 1.1 & Haversine calculator, wired a 7-stage fallback geocoder, and separated club finance & moderation into a sibling Admin portal.",
      highlights: [
        "Scaled 319 strict TypeScript modules, 156 routes, and 158 RTK Query endpoints across Web App and Admin — pairing a zero-dependency browser GPX 1.1 Haversine engine with a 7-stage fallback geocoder, 5-flag RBAC, and HTTP 402 billing recovery",
        "Built a zero-dependency browser GPX 1.1 parser & Haversine distance/elevation engine powering instant 0ms route telemetry without heavy GIS bundle bloat",
        "Shipped Socket.IO real-time club chat with 8-second ACK reliability, dual-mode Strava OAuth leaderboards, 17 Lingui locales (RTL), and Stripe Connect commercial payouts",
      ],
      metrics: [
        { label: "Codebase Scale", value: "319 TS Mods · 156 Routes" },
        { label: "API Surface", value: "158 RTK Endpoints" },
        { label: "Global & Geo", value: "17 Locales · GPX 1.1" },
      ],
      surfaces: [
        {
          id: "webapp",
          label: "Athlete Web App & Landing",
          summary:
            "143-route public discovery landing, clustered regional club map, 0ms GPX route telemetry, monthly ride agendas, Strava sync, and 8s ACK Socket.IO club chat.",
        },
        {
          id: "admin",
          label: "Club & Platform Admin",
          summary:
            "120-module dark bento club governance console, 5-flag RBAC permissions, Live Inquiries Terminal, HTTP 402 billing recovery, and PCI-DSS Stripe Connect payout dashboards.",
        },
      ],
      gallerySlides: [
        {
          id: "rwp-s1",
          surfaceId: "webapp",
          tag: "Web App · Geospatial Map",
          title: "Clustered Regional Club Map & Glass Filters",
          image: "/assets/projects/ride-with-pals/map-clubs.webp",
          caption:
            "Interactive map clustering regional cycling and running clubs with instant sport-discipline filtering and 7-stage local-first geocoding.",
        },
        {
          id: "rwp-s2",
          surfaceId: "webapp",
          tag: "Web App · GPX Telemetry",
          title: "Cornisas Ride — GPX Route, Slope & Athlete Roster",
          image: "/assets/projects/ride-with-pals/cornisas-tall.webp",
          caption:
            "Zero-dependency browser DOMParser GPX 1.1 parser rendering Mallorca route geometry, Haversine elevation gain, pace targets, and live RSVPs.",
        },
        {
          id: "rwp-s3",
          surfaceId: "webapp",
          tag: "Landing · Club Onboarding",
          title: "Editorial Split-Screen Club Creation Flow",
          image: "/assets/projects/ride-with-pals/onboarding-split.webp",
          caption:
            "Multi-phase club registration pairing dark editorial endurance photography with structured validation and 7-stage geocoding.",
        },
        {
          id: "rwp-s4",
          surfaceId: "webapp",
          tag: "Web App · Discovery",
          title: "Explore Clubs Dark Grid & Discipline Filters",
          image: "/assets/projects/ride-with-pals/explore-grid.webp",
          caption:
            "High-contrast card architecture across road cycling, gravel, trail running, and triathlon communities with 12-tag RTK Query prefetching.",
        },
        {
          id: "rwp-s5",
          surfaceId: "webapp",
          tag: "Web App · Calendar",
          title: "Monthly Ride Schedule & Agenda Export",
          image: "/assets/projects/ride-with-pals/schedule.webp",
          caption:
            "Synchronized club calendar with recurring group departures, pace targets, and instant attendance tracking.",
        },
        {
          id: "rwp-s6",
          surfaceId: "admin",
          tag: "Admin · Club Governance",
          title: "Dark Bento Club Management & 5-Flag RBAC",
          image: "/assets/projects/ride-with-pals/club-admin.webp",
          caption:
            "Centralized club captain & platform admin controls managing 5 granular capability flags, member tiers, and Strava Sync leaderboards.",
        },
        {
          id: "rwp-s7",
          surfaceId: "admin",
          tag: "Admin · Stripe Connect",
          title: "Commercial Payouts & Billing Recovery Flow",
          image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
          caption:
            "Stripe Connect onboarding, payout ledger visibility, and deterministic token-scoped HTTP 402 payment-required retry recovery.",
        },
      ],
      storyChapters: [
        {
          id: "rwp-c1",
          tag: "Geospatial Discovery",
          title: "Mapping regional endurance clubs with zero map-pan stutter",
          body: "Athletes discover nearby clubs through a clustered regional map paired with floating dark-glass sport filters and a 7-stage local-first fallback geocoder — keeping viewport interactions fluid across rural European and global locations.",
          image: "/assets/projects/ride-with-pals/map-clubs.webp",
        },
        {
          id: "rwp-c2",
          tag: "Client-Side Telemetry",
          title: "Parsing GPX 1.1 routes & elevation right in the browser",
          body: "Instead of blocking on a backend geometry service for every uploaded track, a zero-dependency 3-tier DOMParser + Haversine engine extracts elevation gain, distance, and route polylines in 0ms for full ride telemetry pages.",
          image: "/assets/projects/ride-with-pals/cornisas-tall.webp",
          isTallScroll: true,
        },
        {
          id: "rwp-c3",
          tag: "Commercial Ops & RBAC",
          title: "Club governance & Stripe Connect payouts in one admin plane",
          body: "Five granular RBAC capability flags separate athletes, ride leaders, club admins, and platform admins across 158 RTK Query endpoints, backed by PCI-DSS Stripe Connect payout dashboards and Socket.IO 8s ACK chat.",
          image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
        },
      ],
      tradeOffs: [
        {
          title: "Zero-Dep Browser GPX 1.1 Engine",
          decision:
            "Parsed GPX XML tracks via native **DOMParser (3-tier namespace fallback) + Haversine math** instead of importing heavy GIS libraries.",
          impact:
            "**Instant 0ms route distance & elevation preview** with minimal mobile bundle weight.",
        },
        {
          title: "158-Endpoint RTK Query + HTTP 402 Retry",
          decision:
            "Unified all REST calls, ==12 tag invalidation types==, and token-bound **`x-subscription-key` 402 retries** inside `customBaseQuery`.",
          impact:
            "Eliminated blank screens on expired plans and kept state consistent across ==156 routes==.",
        },
        {
          title: "Socket.IO 8s ACK Queue + 7-Stage Geo",
          decision:
            "Added explicit ==8-second ACK timeouts== + connect queueing for ride chat and a **7-stage local-first geocoder** with `sessionStorage` caching.",
          impact:
            "Prevented *silent chat drops* on mountain networks while slashing paid geocoding calls.",
        },
      ],
      architectureNodes: [
        {
          id: "webapp",
          label: "Ride-WP Web App",
          sublabel: "319 TS Mods · 17 Locales",
          column: 0,
          row: 0,
        },
        {
          id: "gpx",
          label: "GPX 1.1 & Geocoder",
          sublabel: "DOMParser · 7-Stage Geo",
          column: 0,
          row: 1,
        },
        {
          id: "rtk",
          label: "RTK Query + RBAC",
          sublabel: "158 Endpoints · 5 Flags",
          column: 1,
          row: 0,
        },
        {
          id: "socket",
          label: "Socket.IO Realtime",
          sublabel: "8s ACK · Support Desk",
          column: 1,
          row: 1,
        },
        {
          id: "integrations",
          label: "Stripe & Strava APIs",
          sublabel: "Connect · 402 · OAuth",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "webapp", to: "rtk", label: "Typed Cache" },
        { from: "gpx", to: "webapp", label: "0ms Parse" },
        { from: "rtk", to: "integrations", label: "402 Recovery" },
        { from: "socket", to: "integrations", label: "8s ACK Sync" },
      ],
      showcaseCards: [
        {
          title: "Clustered Geospatial Club Map",
          caption:
            "Regional endurance club search with glass discipline filters and 7-stage geocoding.",
          image: "/assets/projects/ride-with-pals/map-clubs.webp",
        },
        {
          title: "Stripe Connect Club Payouts",
          caption:
            "Commercial membership payouts and 5-flag RBAC governance in the Admin portal.",
          image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
        },
      ],
    },
  },
  {
    id: "zentris",
    slug: "zentris",
    name: "Zentris — Full-Stack Multimodal AI Platform",
    shortName: "Zentris",
    tagline:
      "Solo flagship AI EdTech platform: live voice + ELKjs whiteboard tutor, WASM CV oral defense & career simulator",
    role: "Creator & Full-Stack Engineer (Personal Flagship)",
    year: "2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/zentris/forge-whiteboard.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://zentris-beige.vercel.app",
    githubUrl: "",
    stack: [
      "Next.js 16.3",
      "React 19",
      "TypeScript",
      "Gemini Live PCM16",
      "ELKjs + React Flow",
      "MediaPipe WASM",
      "Supabase + pgvector",
      "Tailwind CSS v4",
    ],
    files: [
      {
        id: "zentris-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Solo competition flagship engineered end-to-end with Next.js 16.3.6, React 19, TypeScript, 21 App Router pages, 21 API/auth routes, and 20 Row-Level Security Supabase PostgreSQL tables (3 HNSW pgvector(768) indexes across 13 SQL files; 296 source modules).",
          "Combines Forge Studio (non-blocking Gemini Live 16kHz/24kHz PCM16 voice Director synchronized to a 9-grammar ELKjs + RoughJS whiteboard via a 24-token StreamingCueMatcher), Viva Studio (100% local browser WASM MediaPipe FaceLandmarker 10fps + EfficientDet 2.5fps proctoring with 0 KB webcam video upload), and Career Guide (0ms Shannon-entropy Akinator + <5ms 8-factor risk & 5-year financial simulator).",
        ],
      },
      {
        id: "zentris-forge",
        name: "Forge-Studio-Whiteboard.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/zentris/forge-whiteboard.webp",
      },
      {
        id: "zentris-dashboard",
        name: "Student-Dashboard.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/zentris/dashboard.webp",
      },
      {
        id: "zentris-url",
        name: "zentris-beige.vercel.app",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://zentris-beige.vercel.app",
      },
      {
        id: "zentris-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      headlineLead: "Multimodal AI",
      headlineItalic: "learning suite",
      overviewLineOne: "Zentris",
      overviewLineTwo: "Studio",
      featureGroups: [
        {
          id: "forge",
          label: "Forge Studio",
          subtitle: "Live voice synced with diagrams",
          lineOne: "Forge",
          lineTwo: "Studio",
          slides: [
            {
              id: "zn-fg-1",
              image: "/assets/projects/zentris/forge-whiteboard.webp",
              title: "Dr. Aris Voice Tutor + Star-Topology Board",
              calloutTag: "24-Tok Cue Sync",
              calloutNote:
                "StreamingCueMatcher triggers 9-grammar ELKjs layouts mid-sentence while PCM16 voice streams.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "zn-fg-2",
              image: "/assets/projects/zentris/dashboard.webp",
              title: "Student Mastery & Study Books Hub",
              calloutTag: "20 RLS · 3 pgvector",
              calloutNote:
                "Tracks mastery rings & HNSW pgvector-indexed textbooks feeding live tutoring across 20 RLS tables.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "zn-fg-3",
              image: "/assets/projects/zentris/auth-glass.webp",
              title: "Iridescent Dark-Glass Auth Gateway",
              calloutTag: "Supabase RLS",
              calloutNote:
                "Strict Row-Level Security isolates each student's study chunks & transcripts.",
              desktopSlot: "mid-right",
              calloutSide: "left",
            },
          ],
        },
        {
          id: "viva",
          label: "Viva Oral Defense",
          subtitle: "Private browser WASM oral exams",
          lineOne: "Viva",
          lineTwo: "Exam",
          slides: [
            {
              id: "zn-vv-1",
              image: "/assets/projects/zentris/viva-rubric-tall.webp",
              title: "Spoken-Transcript Oral Rubric Report",
              calloutTag: "0 KB Video Upload",
              calloutNote:
                "MediaPipe FaceLandmarker + EfficientDet run 100% in browser WASM — zero video uploaded.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "zn-vv-2",
              // Phase 7.2 optional swap: /assets/projects/zentris/viva-live-hud.webp
              image: "/assets/projects/zentris/dashboard.webp",
              title: "Targeted Mastery Remediation Loop",
              calloutTag: "10fps Edge CV",
              calloutNote:
                "Local WASM gaze & forbidden-object detection feeds weak rubric concepts back for focused refreshers.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "zn-vv-3",
              image: "/assets/projects/zentris/forge-whiteboard.webp",
              title: "Interactive Concept Defense Follow-Up",
              calloutTag: "Gemini PCM16",
              calloutNote:
                "Turns low-scoring viva topics directly into guided visual whiteboard walkthroughs.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "career",
          label: "Career Risk Guide",
          subtitle: "Deterministic degree & budget math",
          lineOne: "Risk",
          lineTwo: "Model",
          slides: [
            {
              id: "zn-cr-1",
              image: "/assets/projects/zentris/career-risk.webp",
              title: "8-Factor University & Career Risk Matrix",
              calloutTag: "<5ms 8-Factor Math",
              calloutNote:
                "Deterministic risk scoring + Shannon-entropy Akinator compare VU vs NUST SEECS without LLM guesses.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "zn-cr-2",
              image: "/assets/projects/zentris/career-budget.webp",
              title: "5-Year Financial Trajectory Chart",
              calloutTag: "5-Yr Cashflow",
              calloutNote:
                "Models cumulative tuition, hostel & ROI payback in <10ms with zero server round-trip latency.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "zn-cr-3",
              image: "/assets/projects/zentris/auth-glass.webp",
              title: "Persisted Decision Profiles",
              calloutTag: "21 Next.js Pages",
              calloutNote:
                "Persists scenario roadmaps & psychometric trait ledgers across 20 RLS Supabase tables.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
      ],
      narrative: {
        heroHeadline:
          "Designing a live voice-and-whiteboard AI tutor with zero-upload",
        heroItalic: "WASM proctoring",
        tags: [
          "Personal Flagship",
          "Gemini Live PCM16",
          "Browser WASM",
          "pgvector + RLS",
        ],
        stats: [
          { value: "21", label: "Next.js 16 Pages · 21 APIs" },
          { value: "20", label: "RLS Tables · 3 pgvector" },
          { value: "0 KB", label: "Webcam Data Uploaded" },
          { value: "9", label: "Visual AST Grammars" },
          { value: "<5ms", label: "8-Factor Risk Engine" },
        ],
        sidebarSummary:
          "**Zentris** is my solo full-stack flagship built with Next.js 16.3, React 19, __Gemini Live PCM16__, ELKjs, MediaPipe WASM, and Supabase pgvector — unifying visual STEM tutoring, *privacy-first proctored exams*, and deterministic career modeling across ==20 RLS tables==.",
        challenge: [
          "Text-only AI chatbots break down on real STEM studying. Ask a chat model to explain star network topologies or SN1 reaction kinetics and you receive a **wall of prose** rather than a *live teacher sketching on a board*. Conversely, automated oral exam tools typically stream webcam video to cloud GPUs — raising privacy concerns and prohibitive hosting bills.",
          "Meanwhile, students making major university and financial decisions receive vague, hallucinated numbers from generic AI prompts rather than **grounded, deterministic risk and ROI models** backed by real admission merit and tuition constraints.",
        ],
        goals: [
          "Draw structured STEM diagrams across ==9 visual grammars== in lockstep with spoken __Gemini Live PCM16 voice__ — without stalling speech playback.",
          "Run real-time oral exam gaze and forbidden-object proctoring ==100% locally in WASM== so zero bytes of student video ever touch a server.",
          "Ground degree and 5-year budget comparisons in **deterministic Shannon-entropy & 8-factor math** rather than LLM guesswork.",
          "Isolate every student's textbooks, __HNSW pgvector embeddings__, viva rubrics, and career roadmaps behind ==20 RLS tables==.",
        ],
        approach: [
          "In **Forge Studio**, we decoupled voice narration from diagram compilation via a non-blocking ==<35-token Director==, a __3-tier visual cache__, and a custom **24-token StreamingCueMatcher**. As Dr. Aris explains a concept aloud over 16kHz/24kHz PCM16 audio, phonetic cue matches illuminate nodes and cables from a **9-grammar ELKjs + RoughJS compiler** *on beat mid-sentence*.",
          "In **Viva Studio**, local browser WebAssembly executes __MediaPipe FaceLandmarker__ (10 FPS) and __EfficientDet__ (2.5 FPS) with a debounced 2-strike policy and zero webcam uploads. Finally, **Career Guide** pairs a ==0ms Shannon-entropy Akinator== with a ==<5ms 8-factor risk estimator== and 5-year PKR cashflow simulator backed by *20 RLS Supabase tables*.",
        ],
        approachFigure: {
          image: "/assets/projects/zentris/forge-whiteboard.webp",
          title: "Forge Studio — Synchronized Voice & ELKjs Star Topology",
          tag: "Voice ↔ Canvas Sync",
          caption:
            "Gemini Live PCM16 audio streams alongside a live ELKjs + RoughJS whiteboard illuminated mid-sentence via a 24-token cue matcher.",
        },
        architectureIntro:
          "Every subsystem was designed to keep inference latency *imperceptible* and recurring infrastructure costs near ==$0 GPU cost== while preserving strict 20-table RLS database isolation.",
        decisionsIntro:
          "Three core engineering decisions kept **Zentris** fast, private, and economically viable to operate solo.",
        decisionsFigure: {
          image: "/assets/projects/zentris/career-risk.webp",
          title: "Career Guide — 8-Factor University Risk Comparison",
          tag: "Deterministic Modeling",
          caption:
            "Deterministic 8-factor risk scoring and Shannon-entropy selection comparing VU and NUST SEECS across merit, tuition, and ROI in <5ms.",
        },
        resultsIntro:
          "Building **Zentris** end-to-end proved how multimodal AI UX, __edge WASM privacy__, and *PostgreSQL discipline* fit together cleanly:",
        results: [
          "Shipped ==21 App Router pages==, ==21 API/auth routes==, and **296 source modules** solo across Forge Studio, Viva Studio, Study Hub, Career Guide, and Analytics.",
          "Achieved non-blocking voice-to-whiteboard tutoring across ==9 visual grammars== with <1ms pre-baked / <35ms __pgvector visual cache__ hits and instant barge-in recovery.",
          "Reduced oral exam video bandwidth and server GPU proctoring costs to ==0 KB / $0== by running **MediaPipe FaceLandmarker + EfficientDet** locally in browser WASM.",
          "Secured ==20 PostgreSQL tables== (including ==3 HNSW pgvector(768)== tables) under strict __Row-Level Security__ alongside ==<5ms== deterministic career & 5-year budget simulations.",
        ],
      },
      specTable: [
        {
          layer: "Application Core",
          technology: "Next.js 16.3.6 · React 19 · TypeScript · Tailwind v4",
          purpose:
            "==21 App Router pages== & ==21 API routes== engineered solo across *five integrated studios*",
        },
        {
          layer: "Voice ↔ Whiteboard",
          technology:
            "Gemini Live PCM16 · 24-Tok CueMatcher · ELKjs (9 Grammars)",
          purpose:
            "Non-blocking ==<35-token Director== + __3-tier visual cache__ synced to live STEM diagrams",
        },
        {
          layer: "Edge Integrity CV",
          technology:
            "MediaPipe FaceLandmarker + EfficientDet (100% Browser WASM)",
          purpose:
            "Proctored oral defense with ==0 KB video upload==, 2-strike alerts & ==$0 GPU cost==",
        },
        {
          layer: "Data & Career OS",
          technology:
            "Supabase Postgres · 20 RLS · 3 HNSW pgvector · Entropy Engine",
          purpose:
            "__Tenant-isolated RAG__ across 20 tables + ==<5ms== Shannon-entropy & *8-factor risk modeling*",
        },
      ],
      summary:
        "Solo-architected multimodal AI learning platform uniting a live Gemini PCM16 voice tutor synchronized with a 9-grammar ELKjs + RoughJS whiteboard compiler, local browser WASM MediaPipe proctored oral exams, and a deterministic career risk engine backed by 20 RLS Supabase tables (3 HNSW pgvector).",
      problem:
        "Standard chat-box AI tutors fail for visual STEM concepts and academic integrity: text walls don't draw diagrams in sync with voice explanations, server-side webcam proctoring destroys privacy and bandwidth, and career guidance tools hallucinate ungrounded numbers.",
      solution:
        "Decoupled a non-blocking <35-token show_visual Director from a 3-tier visual cache and 9-grammar ELKjs + RoughJS compiler illuminated on beat by a 24-token StreamingCueMatcher, bundled MediaPipe FaceLandmarker (10fps) + EfficientDet (2.5fps) locally in WASM (0 KB video uploaded), and built <5ms Shannon-entropy, 8-factor risk, and 5-year cashflow engines.",
      highlights: [
        "Synchronized Gemini Live 16kHz/24kHz PCM16 voice with a 9-grammar ELKjs whiteboard compiler via a 24-token StreamingCueMatcher — while running MediaPipe FaceLandmarker + EfficientDet proctoring 100% in browser WASM with 0 KB video upload",
        "Ran real-time oral exam gaze & forbidden-object proctoring 100% in local browser WASM (/vision/wasm) — 0 KB of student webcam video ever leaves the device ($0 server GPU)",
        "Engineered 20 RLS-protected Supabase PostgreSQL tables (3 HNSW pgvector(768) indexes across 13 SQL files) alongside 0ms Shannon-entropy and <5ms 8-factor career & budget simulators",
      ],
      metrics: [
        { label: "Full-Stack Core", value: "21 Pages · 20 RLS Tables" },
        { label: "WASM Privacy", value: "0 KB Video · $0 GPU" },
        { label: "Voice ↔ Diagram", value: "24-Tok Cue · 9 Grammars" },
      ],
      surfaces: [
        {
          id: "forge",
          label: "Forge Studio (Voice + Board)",
          summary:
            "Real-time Dr. Aris 16/24kHz PCM16 voice tutor illuminating 9-grammar ELKjs + RoughJS STEM diagrams on beat via a 24-token StreamingCueMatcher.",
        },
        {
          id: "viva",
          label: "Viva Studio (WASM Exam)",
          summary:
            "Socratic oral defense suite with 100% client-side MediaPipe FaceLandmarker (10fps) + EfficientDet (2.5fps) proctoring and full spoken-transcript rubric diagnostics.",
        },
        {
          id: "career",
          label: "Career Guide (Risk Engine)",
          summary:
            "Neuro-symbolic 0ms Shannon-entropy Akinator, <5ms 8-factor university risk matrix (VU vs NUST SEECS), and 5-year financial trajectory modeling.",
        },
      ],
      gallerySlides: [
        {
          id: "zentris-s1",
          surfaceId: "forge",
          tag: "Forge Studio · Multimodal",
          title: "Dr. Aris Voice Tutor + Live Star-Topology Whiteboard",
          image: "/assets/projects/zentris/forge-whiteboard.webp",
          caption:
            "Gemini Live PCM16 voice streaming synchronized via a 24-token StreamingCueMatcher to compile and illuminate 9-grammar ELKjs + RoughJS diagrams mid-sentence.",
        },
        {
          id: "zentris-s2",
          surfaceId: "career",
          tag: "Career Guide · Risk Matrix",
          title: "8-Factor University & Career Risk Comparison",
          image: "/assets/projects/zentris/career-risk.webp",
          caption:
            "Deterministic <5ms 8-factor risk modeling & Shannon-entropy selection comparing degree pathways across tuition burden, merit, and global mobility.",
        },
        {
          id: "zentris-s3",
          surfaceId: "forge",
          tag: "Core · Learning Hub",
          title: "Student Mastery Dashboard & Book Ingestion",
          image: "/assets/projects/zentris/dashboard.webp",
          caption:
            "Tracks topic mastery, study streaks, and 3 HNSW pgvector-indexed tables across 20 RLS Supabase tables feeding Forge Studio and Viva exams.",
        },
        {
          id: "zentris-s4",
          surfaceId: "career",
          tag: "Career Guide · Financials",
          title: "5-Year Financial & Budget Trajectory Chart",
          image: "/assets/projects/zentris/career-budget.webp",
          caption:
            "Interactive Recharts area curve modeling cumulative tuition, hostel costs, and projected ROI in <10ms client-side.",
        },
        {
          id: "zentris-s5",
          surfaceId: "viva",
          tag: "Viva Studio · Rubric Report",
          title: "Spoken-Transcript Oral Defense Diagnostic Report",
          image: "/assets/projects/zentris/viva-rubric-tall.webp",
          caption:
            "Post-exam rubric scoring conceptual accuracy, spoken clarity, and local WASM FaceLandmarker + EfficientDet proctoring integrity with 0 KB video upload.",
        },
        {
          id: "zentris-s6",
          surfaceId: "forge",
          tag: "Auth · Obsidian Glass",
          title: "Iridescent Dark-Glass Authentication Surface",
          image: "/assets/projects/zentris/auth-glass.webp",
          caption:
            "Supabase Auth gateway with strict Row-Level Security isolating every student's pgvector textbook chunks and exam transcripts across 20 tables.",
        },
      ],
      storyChapters: [
        {
          id: "zentris-c1",
          tag: "Voice ↔ Canvas Sync",
          title: "Drawing live diagrams in exact lockstep with spoken voice",
          body: "Rather than waiting for a full LLM response before rendering a chart, Forge Studio fires a non-blocking <35-token show_visual Director and pipes PCM16 transcripts through a 24-token StreamingCueMatcher to illuminate 9-grammar ELKjs + RoughJS scenes mid-sentence.",
          image: "/assets/projects/zentris/forge-whiteboard.webp",
        },
        {
          id: "zentris-c2",
          tag: "Edge Privacy · WASM",
          title: "Proctored oral defense with 0 KB of webcam data uploaded",
          body: "Viva Studio executes MediaPipe FaceLandmarker (10fps) and EfficientDet (2.5fps) entirely inside local browser WebAssembly with a debounced 2-strike policy, scoring spoken transcripts against structured rubrics at $0 server GPU cost.",
          image: "/assets/projects/zentris/viva-rubric-tall.webp",
          isTallScroll: true,
        },
        {
          id: "zentris-c3",
          tag: "Deterministic Modeling",
          title:
            "Grounding student career & budget trade-offs in math, not hype",
          body: "Career Guide combines a 0ms Shannon-entropy scenario selector, a <5ms 8-factor university risk matrix, and 5-year budget trajectories computed deterministically in TypeScript so students can stress-test real financial decisions.",
          image: "/assets/projects/zentris/career-risk.webp",
        },
      ],
      tradeOffs: [
        {
          title: "Decoupled Director + 24-Tok CueMatcher",
          decision:
            "Separated a non-blocking ==<35-token show_visual Director== from the **9-grammar ELKjs compiler** and synchronized reveals via a **24-token phonetic window**.",
          impact:
            "Diagrams *illuminate on-beat* mid-sentence with zero dead-air audio stalls and instant barge-in freeze.",
        },
        {
          title: "Local Browser WASM Proctoring",
          decision:
            "Bundled **MediaPipe FaceLandmarker + EfficientDet** directly in `/vision/wasm` (10 FPS face / 2.5 FPS object) instead of streaming WebRTC video to cloud GPUs.",
          impact:
            "==0 KB webcam upload==, zero CDN latency, and ==$0 GPU cost==.",
        },
        {
          title: "20-Table RLS + Deterministic Career Math",
          decision:
            "Enforced PostgreSQL **Row-Level Security** across all ==20 tables== (3 HNSW pgvector) and moved risk/ROI math out of LLM prompts into ==<5ms TypeScript engines==.",
          impact:
            "Tenant-isolated student RAG plus *hallucination-free* 8-factor risk & 5-year cashflow modeling.",
        },
      ],
      architectureNodes: [
        {
          id: "next",
          label: "Next.js 16.3 App",
          sublabel: "21 Pages · 21 API Routes",
          column: 0,
          row: 0,
        },
        {
          id: "wasm",
          label: "MediaPipe WASM",
          sublabel: "Face+Obj · 0 KB Video",
          column: 0,
          row: 1,
        },
        {
          id: "gemini",
          label: "Gemini Live PCM16",
          sublabel: "24-Tok Cue · 9-Gram ELK",
          column: 1,
          row: 0,
        },
        {
          id: "entropy",
          label: "Career Risk Engine",
          sublabel: "<5ms Entropy · 8 Factors",
          column: 1,
          row: 1,
        },
        {
          id: "supabase",
          label: "Supabase Postgres",
          sublabel: "20 RLS · 3 HNSW pgvector",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "next", to: "gemini", label: "16/24kHz PCM" },
        { from: "wasm", to: "next", label: "10fps CV" },
        { from: "gemini", to: "supabase", label: "Cache + RAG" },
        { from: "entropy", to: "supabase", label: "Persist Plans" },
      ],
      showcaseCards: [
        {
          title: "Forge Studio — Voice & ELKjs Whiteboard",
          caption:
            "Real-time voice tutoring synchronized with deterministic 9-grammar STEM diagrams.",
          image: "/assets/projects/zentris/forge-whiteboard.webp",
        },
        {
          title: "Career Guide — 8-Factor Risk Matrix",
          caption:
            "Deterministic university comparison and 5-year financial trajectory modeling.",
          image: "/assets/projects/zentris/career-risk.webp",
        },
      ],
    },
  },
  {
    id: "autonexa",
    slug: "autonexa",
    name: "AutoNexa — 24h Sealed-Bid Vehicle Exchange",
    shortName: "AutoNexa",
    tagline:
      "Bilingual (EN/FR) Canadian automotive marketplace: 57 API routes, 23 PostGIS/RLS tables & atomic sealed-bid RPCs",
    role: "Lead Frontend & Full-Stack Engineer (Nexar Solutions · Aug 2025 – Dec 2026)",
    year: "2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/autonexa/hero-valuation.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://camp-amber.vercel.app",
    githubUrl: "https://github.com/MuhammmadAwais/camp",
    stack: [
      "Next.js 16.3",
      "TypeScript",
      "Supabase + PostGIS",
      "57 API Routes",
      "Atomic FOR UPDATE RPC",
      "AAL2 TOTP MFA",
      "Law-25 Audit Chain",
      "EN / FR Bilingual",
    ],
    files: [
      {
        id: "autonexa-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "Canada's 24-hour sealed-bid wholesale vehicle exchange uniting a warm Autumn Editorial consumer VIN appraisal funnel with a dark 3-portal B2B platform (Seller Telemetry, Licensed Dealer Trading Floor, Compliance Moderation Admin).",
          "Engineered across 36 bilingual EN/FR pages, 57 Next.js API routes, 23 PostGIS + RLS Supabase tables, an atomic FOR UPDATE/FOR SHARE Postgres RPC (submit_dealer_bid in integer bigint CAD cents with Idempotency-Key guards), AAL2 TOTP MFA across OMVIC/AMVIC/VSA/OPC dealers, 159 Canadian PostGIS FSA centroids, Stripe webhooks, and a Quebec Law-25 erasure-safe SHA-256 chained audit log.",
        ],
      },
      {
        id: "autonexa-hero",
        name: "Twilight-VIN-Hero.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/autonexa/hero-valuation.webp",
      },
      {
        id: "autonexa-admin",
        name: "Compliance-Moderation.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/autonexa/admin-moderation.webp",
      },
      {
        id: "autonexa-url",
        name: "camp-amber.vercel.app",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://camp-amber.vercel.app",
      },
      {
        id: "autonexa-github",
        name: "GitHub-AutoNexa",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://github.com/MuhammmadAwais/camp",
      },
      {
        id: "autonexa-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      headlineLead: "24h sealed-bid",
      headlineItalic: "exchange",
      overviewLineOne: "Auto",
      overviewLineTwo: "Nexa",
      featureGroups: [
        {
          id: "consumer",
          label: "VIN Valuation Funnel",
          subtitle: "Bilingual appraisal & trust matrix",
          lineOne: "VIN",
          lineTwo: "Funnel",
          slides: [
            {
              id: "an-cn-1",
              image: "/assets/projects/autonexa/hero-valuation.webp",
              title: "Twilight Hero & 17-Char VIN Appraisal",
              calloutTag: "159 PostGIS FSAs",
              calloutNote:
                "Validates 17-char VINs & matches Canadian dealers across 159 PostGIS FSA centroids at $0 map cost.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "an-cn-2",
              image: "/assets/projects/autonexa/trust-matrix.webp",
              title: "Competitive Sealed-Bid Trust Matrix",
              calloutTag: "Conversion UX",
              calloutNote:
                "Warm Autumn Editorial proof contrasting 24h competitive bidding against dealer haggling.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "an-cn-3",
              image: "/assets/projects/autonexa/about-metrics.webp",
              title: "Dual-Hub Platform Overview",
              calloutTag: "36 EN/FR Pages",
              calloutNote:
                "Cleanly routes private sellers & OMVIC/AMVIC/VSA/OPC dealers across bilingual funnels.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "seller",
          label: "Seller & Dealer Floor",
          subtitle: "Atomic sealed bids in CAD cents",
          lineOne: "Sealed",
          lineTwo: "Bids",
          slides: [
            {
              id: "an-sl-1",
              image: "/assets/projects/autonexa/seller-dashboard.webp",
              title: "Seller Offer Telemetry (CAD Cents)",
              calloutTag: "FOR UPDATE RPC",
              calloutNote:
                "submit_dealer_bid locks auction & quota rows atomically in integer bigint CAD cents.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "an-sl-2",
              image: "/assets/projects/autonexa/auth-split.webp",
              title: "Role-Aware BID · WIN · DRIVE Gateway",
              calloutTag: "AAL2 TOTP MFA",
              calloutNote:
                "Enforces server-verified AAL2 MFA for verified dealer floors & moderation staff.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "an-sl-3",
              // Phase 7.2 swap: /assets/projects/autonexa/dealer-floor.webp
              image: "/assets/projects/autonexa/trust-matrix.webp",
              title: "Transparent Offer Comparison & Dealer Floor",
              calloutTag: "Dealer Floor",
              calloutNote:
                "PostGIS distance-sorted wholesale feed with live countdowns & idempotent SealedBidSlip.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "compliance",
          label: "Compliance & Admin",
          subtitle: "Moderation queue & Law-25 audit",
          lineOne: "Audit",
          lineTwo: "Core",
          slides: [
            {
              id: "an-cm-1",
              image: "/assets/projects/autonexa/admin-moderation.webp",
              title: "Listing Moderation & Dossier Queue",
              calloutTag: "Law-25 Audit",
              calloutNote:
                "Reviews VIN dossiers, OMVIC/AMVIC/VSA/OPC licenses & damage hotspots before auction release.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "an-cm-2",
              // Phase 7.2 swap: /assets/projects/autonexa/admin-audit-chain.webp
              image: "/assets/projects/autonexa/seller-dashboard.webp",
              title: "Erasure-Safe SHA-256 Audit Verification",
              calloutTag: "SHA-256 Chain",
              calloutNote:
                "Erasure-safe SHA-256 audit ledger verifiable on-demand via PASSED_SHA256_CHAIN RPC.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "an-cm-3",
              image: "/assets/projects/autonexa/auth-split.webp",
              title: "Privileged Access Enforcement",
              calloutTag: "23 RLS · 57 APIs",
              calloutNote:
                "Zero client trust — every privileged route enforces AAL2 claims & scoped rate limits.",
              desktopSlot: "mid-right",
              calloutSide: "left",
            },
          ],
        },
      ],
      narrative: {
        heroHeadline:
          "Engineering Canada's 24-hour sealed-bid vehicle exchange with",
        heroItalic: "atomic Postgres",
        tags: [
          "Full-Stack Marketplace",
          "PostGIS + RLS",
          "Atomic RPC",
          "Quebec Law-25",
        ],
        stats: [
          { value: "57", label: "Next.js API Routes" },
          { value: "36", label: "Bilingual EN/FR Pages" },
          { value: "23", label: "PostGIS + RLS Tables" },
          { value: "159", label: "Canadian Postal FSAs" },
          { value: "AAL2", label: "TOTP MFA & Law-25" },
        ],
        sidebarSummary:
          "**AutoNexa** is a bilingual (EN/FR) Canadian wholesale vehicle exchange connecting sellers with licensed dealerships via 24-hour sealed auctions, backed by ==57 API routes==, __159 PostGIS FSA centroids__, and *atomic FOR UPDATE RPCs*.",
        challenge: [
          "Private vehicle owners dread dealership haggling and opaque trade-in quotes, while licensed wholesale dealers need verified VIN dossiers and trustworthy 24-hour auction windows. Building a real financial exchange for ==$30,000+ transactions== introduces **far stricter engineering invariants** than a standard CRUD web app.",
          "Concurrent final-second bid revisions can corrupt auction state in naive read-modify-write handlers; floating-point dollars introduce rounding drift; and __Quebec's Law-25 right-to-erasure__ directly conflicts with *7-year immutable financial audit trails* unless PII is cleanly decoupled at the SQL layer.",
        ],
        goals: [
          "Pair a warm, high-trust bilingual (EN/FR) Autumn Editorial consumer VIN appraisal funnel with dense dark-mode **Seller, Dealer, and Admin portals** across ==36 pages==.",
          "Eliminate concurrent bid race conditions, duplicate submissions, and currency drift at the __PostgreSQL transaction layer__.",
          "Match licensed dealers across Canada (OMVIC, AMVIC, VSA, OPC) via native __PostGIS__ with zero per-request geocoding fees.",
          "Enforce ==AAL2 TOTP MFA== for privileged roles alongside a tamper-evident, erasure-safe __SHA-256 Law-25 audit ledger__.",
        ],
        approach: [
          "We moved sealed bidding entirely into an **atomic PostgreSQL RPC** (__submit_dealer_bid__) accepting Idempotency-Key headers and integer ==bigint CAD cents==. One serialized transaction locks the dealer's subscription quota (FOR UPDATE), holds the listing open (FOR SHARE), validates upward-only bid increments, rejects inspector seats, and logs the revision.",
          "Across ==57 Zod-validated API routes== and ==23 RLS tables==, we seeded **159 Canadian FSA centroids** directly in __PostGIS__ (ST_DWithin/ST_Distance), enforced requireAal2ForPrivilegedRoles TOTP MFA, and engineered an advisory-locked **SHA-256 audit chain** that excludes actor_id so Law-25 erasure requests *never break cryptographic verification*.",
        ],
        approachFigure: {
          image: "/assets/projects/autonexa/hero-valuation.webp",
          title: "Twilight Consumer Appraisal Funnel",
          tag: "Consumer Experience",
          caption:
            "Warm Autumn Editorial entry validating 17-character VINs and Canadian postal codes across 159 PostGIS FSA centroids.",
        },
        architectureIntro:
          "Three bilingual portals sit cleanly atop ==57 BFF routes==, __PostGIS spatial queries__, atomic SQL RPCs, Stripe webhooks, and *AAL2 multi-factor authentication*.",
        decisionsIntro:
          "Every backend choice prioritized **financial correctness**, zero variable map cost, and *Canadian regulatory compliance*.",
        decisionsFigure: {
          image: "/assets/projects/autonexa/admin-moderation.webp",
          title: "Compliance Administration & Dossier Moderation Queue",
          tag: "B2B Operations",
          caption:
            "Moderators inspect VIN histories, seller photography, and OMVIC/AMVIC/VSA/OPC credentials prior to releasing a listing to the 24-hour floor.",
        },
        resultsIntro:
          "**AutoNexa** stands as a full-system proof of bridging high-trust consumer UX with *strict transactional database engineering*:",
        results: [
          "Shipped ==36 bilingual EN/FR pages==, ==57 API routes==, and **23 PostGIS + RLS tables** serving Consumer, Seller, Dealer Floor, and Compliance Admin roles.",
          "Eliminated auction race conditions and currency drift via atomic __submit_dealer_bid FOR UPDATE RPCs__ with Idempotency-Key replay protection and **bigint CAD cents**.",
          "Replaced paid geocoding APIs with ==159 PostGIS Canadian FSA centroids== powering instant dealer radius filtering and regional auction fan-out at *$0 variable cost*.",
          "Delivered __Quebec Law-25 / PIPEDA__ privacy export & erasure alongside a live-verifiable **SHA-256 hash-chained audit ledger** (PASSED_SHA256_CHAIN) and ==AAL2 TOTP MFA==.",
        ],
      },
      specTable: [
        {
          layer: "Frontend & i18n",
          technology: "Next.js 16.3.5 · React 19 · TypeScript · next-intl",
          purpose:
            "==36 EN/FR pages== bridging warm Autumn consumer VIN appraisal & dark **Seller, Dealer & Admin** portals",
        },
        {
          layer: "BFF API & Security",
          technology: "57 API Routes · Zod · AAL2 TOTP MFA · Stripe",
          purpose:
            "Scoped rate limiting, __Idempotency-Key__ guards, provincial license gating & *Stripe webhook* idempotency",
        },
        {
          layer: "Auction Integrity",
          technology: "Postgres submit_dealer_bid RPC · FOR UPDATE · bigint",
          purpose:
            "Eliminates *final-second bid races*, quota bypasses & ==floating-point CAD drift==",
        },
        {
          layer: "PostGIS & Law-25",
          technology: "23 RLS Tables · 159 Canadian FSAs · SHA-256 Chain",
          purpose:
            "==Zero-fee PostGIS== distance matching & erasure-safe __immutable compliance audit ledger__",
        },
      ],
      summary:
        "Full-stack bilingual (EN/FR) Canadian wholesale vehicle exchange pairing a warm Autumn Editorial consumer valuation funnel with a high-integrity 3-portal B2B backend: 57 API routes, 23 PostGIS/RLS tables, 159 Canadian FSA centroids, atomic FOR UPDATE sealed-bid RPCs, and Law-25 compliance.",
      problem:
        "Sealed-bid automotive auctions suffer from concurrent bid race conditions, floating-point currency rounding bugs, weak multi-province dealer verification, and Quebec Law-25 erasure obligations that conflict with immutable 7-year financial audit logs.",
      solution:
        "Moved bid submission into an atomic PostgreSQL FOR UPDATE/FOR SHARE RPC (`submit_dealer_bid`) storing exact integer `bigint` CAD cents with Idempotency-Key guards, enforced AAL2 TOTP MFA + OMVIC/AMVIC/VSA/OPC gating across 23 PostGIS/RLS tables, seeded 159 Canadian FSA centroids, and built an erasure-safe SHA-256 audit chain excluding `actor_id`.",
      highlights: [
        "Eliminated concurrent sealed-bid race conditions and CAD rounding drift with an atomic PostgreSQL FOR UPDATE RPC storing exact bigint cents, paired with 159 PostGIS Canadian FSA centroids and a Quebec Law-25 erasure-safe SHA-256 audit chain",
        "Engineered 36 bilingual (EN/FR) pages, 57 Zod-validated API routes, and 23 PostGIS + Row-Level Security tables serving Seller, Licensed Dealer, and Compliance Admin portals",
        "Hardened governance with server-verified AAL2 TOTP MFA, OMVIC/AMVIC/VSA/OPC dealership verification, Stripe webhook idempotency, and on-demand verify_audit_log_chain RPCs",
      ],
      metrics: [
        { label: "Backend & Data", value: "57 APIs · 23 RLS Tables" },
        { label: "Auction Integrity", value: "FOR UPDATE · bigint CAD" },
        { label: "Geo & Compliance", value: "159 FSAs · Law-25 SHA-256" },
      ],
      surfaces: [
        {
          id: "consumer",
          label: "Consumer Valuation Funnel",
          summary:
            "Warm Autumn Editorial consumer experience (EN/FR) with 17-character VIN / postal lookup, 159-FSA PostGIS matching, and competitive trust comparisons.",
        },
        {
          id: "seller",
          label: "Seller & Dealer Floor",
          summary:
            "Real-time appraisal telemetry, PostGIS distance-filtered wholesale dealer feed, idempotent SealedBidSlip drawer, and 24-hour sealed auction countdowns.",
        },
        {
          id: "admin",
          label: "Compliance & Moderation Admin",
          summary:
            "Dark high-density operations queue for inspecting VIN dossiers, OMVIC/AMVIC/VSA/OPC dealer licenses, and live-verifiable SHA-256 compliance logs.",
        },
      ],
      gallerySlides: [
        {
          id: "autonexa-s1",
          surfaceId: "consumer",
          tag: "Consumer · VIN Funnel",
          title: "Twilight Hero & Instant 17-Char VIN Appraisal",
          image: "/assets/projects/autonexa/hero-valuation.webp",
          caption:
            "High-trust luxury automotive entry pairing instant VIN/Canadian postal-code validation with 159-FSA PostGIS coverage.",
        },
        {
          id: "autonexa-s2",
          surfaceId: "admin",
          tag: "Admin · Moderation Queue",
          title: "Compliance Dossier & Listing Moderation Queue",
          image: "/assets/projects/autonexa/admin-moderation.webp",
          caption:
            "B2B operations interface reviewing submitted vehicle dossiers, VIN histories, and OMVIC/AMVIC/VSA/OPC compliance flags prior to auction release.",
        },
        {
          id: "autonexa-s3",
          surfaceId: "seller",
          tag: "Seller · Telemetry",
          title: "Seller Dashboard & Sealed-Bid Offer Telemetry",
          image: "/assets/projects/autonexa/seller-dashboard.webp",
          caption:
            "Illustrative offer summaries in exact CAD currency, auction status pills, and regulatory verification indicators.",
        },
        {
          id: "autonexa-s4",
          surfaceId: "consumer",
          tag: "Consumer · Conversion",
          title: "Competitive Trust Matrix — Why Sealed Bids Win",
          image: "/assets/projects/autonexa/trust-matrix.webp",
          caption:
            "Warm Autumn Editorial comparison framing AutoNexa's 24h competitive wholesale exchange against traditional dealership haggling.",
        },
        {
          id: "autonexa-s5",
          surfaceId: "consumer",
          tag: "Consumer · Overview",
          title: "Dual-Hub Platform Overview",
          image: "/assets/projects/autonexa/about-metrics.webp",
          caption:
            "Clear separation between Seller and Verified Dealer journeys supported by 159 PostGIS Canadian FSA centroids.",
        },
        {
          id: "autonexa-s6",
          surfaceId: "admin",
          tag: "Security · AAL2 Auth",
          title: "Split-Screen BID · WIN · DRIVE Auth Gateway",
          image: "/assets/projects/autonexa/auth-split.webp",
          caption:
            "Role-aware Supabase authentication enforcing AAL2 TOTP MFA for privileged dealer trading floors and admin moderators.",
        },
      ],
      storyChapters: [
        {
          id: "autonexa-c1",
          tag: "Dual-Audience Craft",
          title: "Warm consumer luxury upfront, dark precision ops underneath",
          body: "Vehicle owners expect calm transparency when selling a $30,000+ asset, while wholesale dealers and moderators need dense scannable telemetry. AutoNexa bridges both worlds cleanly inside one bilingual Next.js 16.3 system.",
          image: "/assets/projects/autonexa/hero-valuation.webp",
        },
        {
          id: "autonexa-c2",
          tag: "Compliance & Moderation",
          title:
            "Auditable dossier review before any vehicle hits the bidding floor",
          body: "Moderators verify VIN disclosures, photos, and provincial licenses (OMVIC, AMVIC, VSA, OPC) in a dedicated dark queue backed by 23 Row-Level Security tables and an erasure-safe SHA-256 hash chain.",
          image: "/assets/projects/autonexa/admin-moderation.webp",
        },
        {
          id: "autonexa-c3",
          tag: "Atomic Sealed Bidding",
          title: "Zero race conditions & exact integer CAD cents",
          body: "Dealer bids execute through a serialized PostgreSQL FOR UPDATE/FOR SHARE RPC (`submit_dealer_bid`) storing amounts as `bigint` cents with Idempotency-Key deduplication — preventing double-spend races and floating-point drift during final-second spikes.",
          image: "/assets/projects/autonexa/seller-dashboard.webp",
        },
      ],
      tradeOffs: [
        {
          title: "PostgreSQL FOR UPDATE Sealed-Bid RPC",
          decision:
            "Executed idempotency, subscription quota locking (FOR UPDATE), auction share-locking (FOR SHARE), and upward-only checks inside **submit_dealer_bid** using exact ==bigint CAD cents==.",
          impact:
            "Guaranteed *race-free sealed bids* and zero quota/currency bugs under concurrent dealer load.",
        },
        {
          title: "Erasure-Safe SHA-256 Audit Chain",
          decision:
            "Excluded `actor_id` from the `pg_advisory_xact_lock`-serialized **sha256: chain** and allowed only `ON DELETE SET NULL` anonymization on user erasure.",
          impact:
            "Satisfied **Quebec Law-25** right-to-erasure without ever invalidating *7-year regulatory audit verification*.",
        },
        {
          title: "159 Canadian FSA Centroids in PostGIS",
          decision:
            "Indexed ==159 Canadian postal FSAs== across all 10 provinces & 3 territories natively in **PostGIS geography** rather than paying per-request geocoding APIs.",
          impact:
            "Fast radius filtering and dealer fan-out across Canada at ==$0 variable map cost==.",
        },
      ],
      architectureNodes: [
        {
          id: "portals",
          label: "3 Bilingual Portals",
          sublabel: "36 EN/FR · Next 16.3",
          column: 0,
          row: 0,
        },
        {
          id: "mfa",
          label: "AAL2 TOTP MFA",
          sublabel: "OMVIC·AMVIC·VSA·OPC",
          column: 0,
          row: 1,
        },
        {
          id: "apis",
          label: "57 BFF API Routes",
          sublabel: "Zod · Idempotency",
          column: 1,
          row: 0,
        },
        {
          id: "rpc",
          label: "Atomic Bid RPC",
          sublabel: "FOR UPDATE · bigint CAD",
          column: 1,
          row: 1,
        },
        {
          id: "pg",
          label: "PostGIS + RLS Core",
          sublabel: "23 RLS · 159 FSAs · SHA",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "portals", to: "apis", label: "EN / FR" },
        { from: "mfa", to: "apis", label: "AAL2 Claims" },
        { from: "apis", to: "pg", label: "159 FSAs" },
        { from: "rpc", to: "pg", label: "Row Lock" },
      ],
      showcaseCards: [
        {
          title: "Consumer VIN Valuation Funnel",
          caption:
            "Instant 17-character VIN & Canadian postal appraisal with warm Autumn Editorial art direction.",
          image: "/assets/projects/autonexa/hero-valuation.webp",
        },
        {
          title: "Compliance Moderation Queue",
          caption:
            "B2B listing verification backed by 23 RLS tables and Law-25 SHA-256 audit chaining.",
          image: "/assets/projects/autonexa/admin-moderation.webp",
        },
      ],
    },
  },
  {
    id: "conversion-motion-lab",
    slug: "conversion-motion-lab",
    name: "Conversion & Motion Lab — Five High-Converting Pages",
    shortName: "Motion Lab",
    tagline:
      "Five shipped conversion & editorial builds: DB10, Nexar Dispatch, Lotessa, Mr. Dentist & Saif's Video Portfolio",
    role: "Lead Frontend, Motion & Full-Stack Engineer",
    year: "2025–2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/conversion-motion-lab/db10-journey.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://saiflatif.me/",
    githubUrl: "",
    stack: [
      "Next.js 16",
      "React 18/19",
      "GSAP 3.15 + Lenis",
      "MotionPath & 3D",
      "Framer Motion",
      "React Three Fiber",
      "Supabase + Edge Blob",
      "Tailwind CSS v3/v4",
    ],
    files: [
      {
        id: "lab-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "A curated anthology of five shipped commercial and editorial web builds (311 core source modules, 39,176 LOC across 3 Next.js 16 apps and 2 Vite React SPAs) pairing single-ticker GSAP/Lenis motion craft and viewport-gated React Three Fiber 3D desks with lean serverless lead, video, and telemetry pipelines.",
          "Includes: DB10 (Dennis Bergkamp tribute with Lenis-in-GSAP-ticker + scrollerProxy, quadratic-Bézier Hero SVG cutout & live 4-locale i18next), Nexar Dispatch (3× 400vh GSAP MotionPath freight journey & on-demand /contact R3F Desk), Lotessa (UK GLP-1 healthtech with 10 Supabase tables, zero-cookie UUID telemetry & 11-tab Recharts CMS), Mr. Dentist (dual-theme Next.js 16 clinic with 8 split-word GSAP portals & pinned Before/After deck — live: https://novasmile-main.vercel.app · public code: https://github.com/MuhammmadAwais/novasmile-main), and Saif Latif (DaVinci Resolve video portfolio with Edge private Vercel Blob streaming, 7 JSON-LD schemas & bandwidth-gated R3F desk — live: https://saiflatif.me/ · public code: https://github.com/MuhammmadAwais/saif-portfolio).",
        ],
      },
      {
        id: "lab-db10",
        // Phase 7.2 swap: /assets/projects/conversion-motion-lab/db10-hero.webp
        name: "DB10-Editorial.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/conversion-motion-lab/db10-journey.webp",
      },
      {
        id: "lab-nexar",
        name: "Nexar-Dispatch.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
      },
      {
        id: "lab-lotessa",
        name: "Lotessa-Healthtech.webp",
        icon: "/assets/apps/image.png",
        fileType: "img",
        imageUrl: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
      },
      {
        id: "lab-saif-url",
        name: "saiflatif.me",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://saiflatif.me/",
      },
      {
        id: "lab-mrdentist-url",
        name: "novasmile-main.vercel.app",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://novasmile-main.vercel.app",
      },
      {
        id: "lab-saif-github",
        name: "GitHub-Saif-Portfolio",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://github.com/MuhammmadAwais/saif-portfolio",
      },
      {
        id: "lab-mrdentist-github",
        name: "GitHub-Mr-Dentist",
        icon: "/assets/apps/safari.png",
        fileType: "url",
        href: "https://github.com/MuhammmadAwais/novasmile-main",
      },
      {
        id: "lab-case-study",
        name: "Full case study",
        icon: "/assets/apps/folder.png",
        fileType: "casestudy",
      },
    ],
    caseStudy: {
      headlineLead: "Conversion &",
      headlineItalic: "motion lab",
      overviewLineOne: "Motion",
      overviewLineTwo: "Lab",
      featureGroups: [
        {
          id: "db10",
          label: "DB10 · Bergkamp",
          subtitle: "60fps archival editorial · 4-locale i18n",
          lineOne: "The",
          lineTwo: "Iceman",
          slides: [
            {
              id: "lb-db-1",
              // Phase 7.2: prepend db10-hero.webp (SVG Q-Mask cutout hero)
              image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
              title: "9-Chapter Sticky Career Split & PiP Reel",
              calloutTag: "Lenis + GSAP",
              calloutNote:
                "Driving Lenis 1.3 (autoRaf: false) inside gsap.ticker with scrollerProxy locks sticky splits & PiP video.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-db-2",
              image: "/assets/projects/conversion-motion-lab/db10-artist.webp",
              title: "The Artist Pitch Canvas & Contrast Chrome",
              calloutTag: "Editorial Pitch",
              calloutNote:
                "Diagonal useGSAP reveals over football-pitch line art paired with a scroll-reactive contrast-aware Navbar.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "lb-db-3",
              image: "/assets/projects/conversion-motion-lab/db10-nav.webp",
              title: "Full-Bleed Burgundy Nav & 4-Locale Runtime",
              calloutTag: "EN · NL · IT · FR",
              calloutNote:
                "Framer Motion curtain modal powered by live 4-locale i18next translation bundles (153 lines per locale).",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "nexar",
          label: "Nexar Dispatch",
          subtitle: "3× 400vh GSAP motion & R3F contact desk",
          lineOne: "Nexar",
          lineTwo: "Dispatch",
          slides: [
            {
              id: "lb-nx-1",
              image: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
              title: "Obsidian Freight Operations Hero",
              calloutTag: "B2B Authority",
              calloutNote:
                "Pitch-black + emerald #50C878 hero with cursor-masked headline spotlight and staggered GSAP reveal.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-nx-2",
              image:
                "/assets/projects/conversion-motion-lab/nexar-highway.webp",
              title: "400vh Highway MotionPath Counter-Pan",
              calloutTag: "GSAP MotionPath",
              calloutNote:
                "Scroll-scrubbed top-down semi tracks a rotated 2882×1440 SVG highway synced to emerald milestones.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "lb-nx-3",
              // Phase 7.2 swap: /assets/projects/conversion-motion-lab/nexar-contact-3d.webp
              image:
                "/assets/projects/conversion-motion-lab/nexar-workflow-tall.webp",
              title: "4-Step Carrier Onboarding Blueprint",
              calloutTag: "3× 400vh + R3F",
              calloutNote:
                "4-step onboarding timeline paired with a 5-card 3D Rolodex and viewport-gated /contact R3F 3D Desk.",
              desktopSlot: "mid-right",
              calloutSide: "left",
            },
          ],
        },
        {
          id: "lotessa",
          label: "Lotessa · UK Health",
          subtitle: "GLP-1 aftercare & zero-cookie telemetry",
          lineOne: "UK",
          lineTwo: "Health",
          slides: [
            {
              id: "lb-lt-1",
              image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
              title: "UK GLP-1 Clinical Aftercare Launch",
              calloutTag: "10 Supabase Tables",
              calloutNote:
                "94-module React 18 + Vite 8 clinical platform backed by hardened RLS migrations and resilient CMS fallbacks.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-lt-2",
              // Phase 7.2: add slide 3 with lotessa-admin-cms.webp (11-tab / 10-Recharts CMS)
              image:
                "/assets/projects/conversion-motion-lab/lotessa-bento.webp",
              title: "6-Card 3D Clinical Bento & GSAP Reader",
              calloutTag: "0-Cookie UUID",
              calloutNote:
                "Framer Motion useMotionValue spring tilt cards + Web Storage UUID telemetry feeding an 11-tab Recharts CMS.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
          ],
        },
        {
          id: "mrdentist",
          label: "Mr. Dentist",
          subtitle: "Hospitality dental UX & GSAP choreography",
          lineOne: "Mr.",
          lineTwo: "Dentist",
          slides: [
            {
              id: "lb-md-1",
              image:
                "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
              title: "Dual-Theme Hospitality Clinical Hero",
              calloutTag: "Tailwind v4 Theme",
              calloutNote:
                "Zero-runtime data-brand-theme palette & warm EB Garamond spacing replace sterile dental clichés.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-md-2",
              // Phase 7.2 rename/swap: mrdentist-procedures.webp + add slide 3 mrdentist-transformations.webp
              image:
                "/assets/projects/conversion-motion-lab/mrdentist-video.webp",
              title: "Split-Word GSAP Procedure Portals",
              calloutTag: "GSAP 3.15 + SVG",
              calloutNote:
                "8 dark-navy rows split serif titles around expanding 260px image portals, halo dots & diamond wireframes.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
          ],
        },
        // Phase 7.2: Add 5th featureGroup ("saif") once saif-hero.webp, saif-showreel.webp & saif-case-study.webp are captured (Zero-404 Asset Guardrail).
      ],
      narrative: {
        heroHeadline:
          "Crafting 60fps editorial motion and high-conversion funnels across",
        heroItalic: "five industries",
        tags: [
          "GSAP 3.15 + Lenis",
          "React Three Fiber",
          "Edge Video Proxy",
          "Zero-Cookie Telemetry",
        ],
        stats: [
          { value: "5", label: "Shipped Client Builds" },
          { value: "39.2k", label: "Verified Core LOC" },
          { value: "3× 400vh", label: "Pinned GSAP Scenes" },
          { value: "10", label: "Lotessa PG Tables" },
          { value: "0", label: "Analytics Cookies" },
        ],
        sidebarSummary:
          "A curated anthology of ==five shipped builds== — **DB10**, **Nexar Dispatch**, **Lotessa**, **Mr. Dentist**, and **Saif's Video Portfolio** — uniting *single-ticker motion craft*, on-demand 3D, and zero-bloat backend pipelines.",
        challenge: [
          "Creative marketing builds routinely polarize into two failure modes: agency showpieces that dazzle on high-end laptops while **dropping frames, leaking WebGL memory, and breaking mobile touch ergonomics**; or safe templates that ship quickly but fail to *differentiate the brand* or measure real funnel behavior without heavy third-party trackers.",
          "Across **five distinct sectors** — archival sports heritage, US freight dispatch, UK GLP-1 healthtech, luxury cosmetic dentistry, and DaVinci Resolve video post-production — each client demanded a completely distinct visual language backed by *production-grade frontend architecture*, clean lead pipelines, and zero-bloat media delivery.",
        ],
        goals: [
          "Synchronize __Lenis smooth scroll__ and **GSAP ScrollTrigger** inside one deterministic ticker loop while branching heavy pinned scenes cleanly for mobile touchscreens.",
          "Keep high-frequency hover physics (__Framer Motion useMotionValue__, RAF-lerped cursors, magnetic tilts) off React's render path for ==0 unnecessary hover re-renders==.",
          "Replace heavy third-party trackers on **Lotessa** with ==zero-cookie UUID== Supabase telemetry (10 tables, 11-tab Recharts CMS) and stream **Saif's** reels via a private __Vercel Edge Blob proxy__.",
          'Isolate interactive **React Three Fiber** 3D workstations behind IntersectionObserver, frameloop="demand", and bandwidth-aware Lite Mode fallbacks so landing routes stay fast.',
        ],
        approach: [
          "On **DB10** (65 src/ files, ==7,277 LOC==), we drove Lenis 1.3 (autoRaf: false) inside __gsap.ticker__ with scrollerProxy, pairing responsive quadratic-Bézier SVG video masks (Hero.tsx), a *9-chapter sticky career split* with floating PiP footage, and live ==4-locale i18next== (EN · NL · IT · FR). On **Nexar Dispatch** (67 files, ==6,830 LOC==), we choreographed ==3× 400vh== GSAP ScrollTrigger scenes — headlined by a top-down MotionPathPlugin highway counter-pan — plus a 3D rotateX Rolodex and an on-demand /contact **R3F 3D Desk**.",
          "On **Lotessa** (94 src/ files, ==11,063 LOC==), we modernized a __10-table Supabase__ platform with hardened RLS migrations, a companion Deno Resend Edge Function, zero-re-render useMotionValue 3D Bento cards, and ==0-cookie UUID telemetry== powering an **11-tab Recharts CMS**. On **Mr. Dentist** (61 app files, ==7,775 LOC==), we engineered a zero-runtime dual-theme (data-brand-theme) hospitality clinic with split-word GSAP procedure portals and a desktop-pinned *Before/After clip-path card deck*. On **Saif's Video Portfolio** (28 core modules, ==6,277 LOC==), we combined an Edge private **Vercel Blob** byte-range video proxy, GSAP clip-path choreography, 7 JSON-LD schemas, and a bandwidth-gated **R3F 3D Desk**.",
        ],
        approachFigure: {
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
          title: "DB10 — Dennis Bergkamp Archival Sticky Journey",
          tag: "Editorial Choreography",
          caption:
            "Asymmetric 9-chapter magazine split combining Lenis-in-GSAP-ticker + scrollerProxy sync with live 4-locale i18next.",
        },
        architectureIntro:
          "Shared __single-ticker motion discipline__, viewport-gated WebGL isolation, and lean Edge/Supabase pipelines ensured every creative build shipped with *production engineering rigor* underneath.",
        decisionsIntro:
          "Three recurring frontend standards carried across **all five builds** to keep frame times, bundle weights, and Core Web Vitals consistently disciplined.",
        decisionsFigure: {
          image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
          title: "Lotessa — UK GLP-1 Aftercare Platform & Telemetry",
          tag: "Healthtech UX",
          caption:
            "94-module React 18 clinical launch platform backed by 10 Supabase tables, zero-cookie UUID telemetry, and an 11-tab Recharts CMS.",
        },
        resultsIntro:
          "Treating *motion craft* and **conversion engineering** as one unified discipline delivered standout architecture across every sector:",
        results: [
          "Delivered ==5 production builds== across ==5 industries== totaling **311 core source modules (39,176 LOC)** with zero cross-project template recycling.",
          "Locked single-ticker scroll choreography across **DB10** (9-chapter pinned split + 4-locale i18next), **Nexar Dispatch** (==3× 400vh== MotionPath scenes), and **Mr. Dentist** (8 split-word GSAP portals + pinned Before/After deck).",
          "Shipped **Lotessa's** __10-table Supabase__ + ==0-cookie UUID telemetry== platform (11-tab, 10-chart Recharts CMS) and **Saif's** __Edge private-Blob__ byte-range video proxy with 0 local MP4 bundle weight.",
          'Enforced strict WebGL discipline on **Nexar Dispatch** and **Saif Portfolio** (0 Three.js bytes on /, 250px IntersectionObserver, frameloop="demand" / Lite Mode, and unmount GPU disposal).',
        ],
      },
      specTable: [
        {
          layer: "DB10 (Sports Editorial)",
          technology: "React 19 · Vite 7 · GSAP 3.14 · Lenis 1.3 · i18next",
          purpose:
            "==60fps archival tribute== with __Lenis-in-GSAP ticker__, **Bézier SVG hero cutout**, *9-chapter split* & ==4-locale i18n==",
        },
        {
          layer: "Nexar Dispatch (B2B)",
          technology: "Next.js 16.3 · GSAP 3.15 MotionPath · Lenis · R3F 9.7",
          purpose:
            "==3× 400vh scroll scenes==, __Lenis-in-GSAP ticker sync__, *3D Rolodex* & on-demand /contact **R3F Desk**",
        },
        {
          layer: "Lotessa (Healthtech)",
          technology:
            "React 18 · Vite 8 · Framer Motion · Supabase (10 Tables) · Recharts",
          purpose:
            "==Zero-cookie UUID== telemetry, __11-tab Recharts CMS__ & GPU-only *3D clinical Bento*",
        },
        {
          layer: "Mr. Dentist (Local UX)",
          technology:
            "Next.js 16.3 · React 19 · GSAP 3.15 · Lenis · Tailwind CSS v4",
          purpose:
            "==14-section== dual-theme clinic with __split-word GSAP portals__, *pinned card deck* & **3-step booking**",
        },
        {
          layer: "Saif Portfolio (Video UX)",
          technology:
            "Next.js 16 · GSAP 3.15 · Vercel Blob Edge Proxy · R3F 9.6",
          purpose:
            "==4 private-Blob cinema reels==, __Edge byte-range streaming__, *7× JSON-LD* & **bandwidth-gated 3D desk**",
        },
      ],
      summary:
        "Five shipped commercial & editorial builds (311 core modules, 39,176 LOC) uniting single-ticker GSAP/Lenis choreography, viewport-gated React Three Fiber 3D workstations, zero-cookie Supabase telemetry, and Edge private Vercel Blob video streaming across five industries.",
      problem:
        "High-motion marketing builds routinely drop frames, leak WebGL memory, or break mobile ergonomics — while safe templates fail to differentiate brands or measure funnel engagement without bloated third-party trackers.",
      solution:
        "Standardized single-ticker Lenis + GSAP ScrollTrigger synchronization, off-render-path hover physics (useMotionValue & RAF-lerp cursors), viewport-gated on-demand R3F 3D desks with Lite Mode fallbacks, a 10-table Supabase zero-cookie UUID telemetry CMS (Lotessa), and an Edge Runtime private Vercel Blob byte-range streaming proxy (Saif Portfolio).",
      highlights: [
        "Standardized single-ticker GSAP/Lenis choreography, zero-cookie Supabase telemetry, Edge private-Blob video streaming, and viewport-gated R3F 3D desks across five independent commercial builds totaling 311 core modules and 39,176 LOC",
        "DB10 & Nexar Dispatch: Single-ticker Lenis + GSAP choreography across 9-chapter career splits, live 4-locale i18next, 3× 400vh MotionPath sequences, and an on-demand /contact R3F 3D Desk",
        "Lotessa, Mr. Dentist & Saif Portfolio: 10-table Supabase + 11-tab Recharts zero-cookie telemetry CMS, dual-theme Next.js 16 clinic with 8 split-word GSAP portals & pinned Before/After deck, and an Edge private Vercel Blob video proxy (saiflatif.me)",
      ],
      metrics: [
        { label: "Shipped Builds", value: "5 Industries" },
        { label: "Verified Scope", value: "311 Mods · 39.2k LOC" },
        { label: "Backend & Edge", value: "10 PG Tables · 2 Edge Fns" },
      ],
      surfaces: [
        {
          id: "db10",
          label: "DB10 (Dennis Bergkamp)",
          summary:
            "Archival sports editorial SPA (65 src/ files, 7,277 LOC) with Lenis-in-gsap.ticker + scrollerProxy, quadratic-Bézier Hero SVG cutout, 9-chapter pinned career split, and live 4-locale i18next.",
        },
        {
          id: "nexar",
          label: "Nexar Dispatch",
          summary:
            "Obsidian + emerald Next.js 16.3 freight platform (67 files, 6,830 LOC) with 3× 400vh GSAP sequences, 5-card 3D Rolodex, dual desktop/mobile trees, and an on-demand /contact R3F 3D Desk.",
        },
        {
          id: "lotessa",
          label: "Lotessa (UK GLP-1)",
          summary:
            "React 18 + Vite 8 clinical launch platform (94 src/ files, 11,063 LOC) backed by 10 Supabase PostgreSQL tables, zero-cookie UUID telemetry, Framer Motion useMotionValue 3D Bento cards, and an 11-tab / 10-Recharts CMS.",
        },
        {
          id: "mrdentist",
          label: "Mr. Dentist (NovaSmile)",
          summary:
            "Next.js 16.3 dual-theme hospitality clinic (61 app files, 7,775 LOC) featuring 8 split-word GSAP procedure portals, a desktop-pinned BeforeAfterSlider deck, and a 3-step booking modal (live: novasmile-main.vercel.app · public GitHub: novasmile-main).",
        },
        {
          id: "saif",
          label: "Saif Latif (Video Portfolio)",
          summary:
            "Next.js 16.2 video editor portfolio (28 core files, 6,277 LOC) combining an Edge private Vercel Blob byte-range video proxy, GSAP clip-path choreography, 7 JSON-LD schemas, and a bandwidth-gated R3F 3D desk (live: saiflatif.me · public GitHub: saif-portfolio).",
        },
      ],
      gallerySlides: [
        {
          id: "lab-s1",
          surfaceId: "db10",
          tag: "DB10 · Editorial Split",
          title: "Dennis Bergkamp — 9-Chapter Sticky Journey & PiP",
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
          caption:
            "Asymmetric magazine split driving Lenis 1.3 (autoRaf: false) inside gsap.ticker + scrollerProxy with sticky portrait crossfades and floating PiP footage.",
        },
        {
          id: "lab-s2",
          surfaceId: "db10",
          tag: "DB10 · Pitch Art",
          title: "The Artist Pitch Line-Art Canvas & Contrast Chrome",
          image: "/assets/projects/conversion-motion-lab/db10-artist.webp",
          caption:
            "Diagonal useGSAP reveals over football-pitch SVG line art paired with a scroll-reactive contrast-aware Navbar.",
        },
        {
          id: "lab-s3",
          surfaceId: "db10",
          tag: "DB10 · 4-Locale Nav",
          title: "Full-Bleed Burgundy Nav & Live EN/NL/IT/FR i18next",
          image: "/assets/projects/conversion-motion-lab/db10-nav.webp",
          caption:
            "Full-screen Framer Motion overlay menu powered by live 4-locale i18next translation bundles (153 lines per locale).",
        },
        {
          id: "lab-s4",
          surfaceId: "nexar",
          tag: "Nexar Dispatch · Hero",
          title: "Obsidian Freight Operations Hero & Cursor Spotlight",
          image: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
          caption:
            "Authority-first obsidian + emerald (#50C878) B2B hero with cursor-masked headline spotlight and staggered GSAP reveal.",
        },
        {
          id: "lab-s5",
          surfaceId: "nexar",
          tag: "Nexar Dispatch · MotionPath",
          title: "400vh Top-Down Highway MotionPath Counter-Pan",
          image: "/assets/projects/conversion-motion-lab/nexar-highway.webp",
          caption:
            "Scroll-scrubbed GSAP MotionPathPlugin sequence counter-panning a rotated 2882×1440 highway SVG synced to emerald carrier milestones.",
        },
        {
          id: "lab-s6",
          surfaceId: "nexar",
          tag: "Nexar Dispatch · Onboarding",
          title: "4-Step Carrier Onboarding Timeline",
          image:
            "/assets/projects/conversion-motion-lab/nexar-workflow-tall.webp",
          caption:
            "Vertical 4-step onboarding blueprint (paperwork, first 2 free loads, VIP dispatch, lane-rate tracking) alongside 3× 400vh GSAP scenes and a /contact R3F 3D Desk.",
        },
        {
          id: "lab-s7",
          surfaceId: "lotessa",
          tag: "Lotessa · UK Healthtech",
          title: "GLP-1 Clinical Aftercare Launch Hero",
          image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
          caption:
            "React 18 + Vite 8 clinical platform backed by 10 Supabase PostgreSQL tables, hardened RLS migrations, and resilient local CMS fallbacks.",
        },
        {
          id: "lab-s8",
          surfaceId: "lotessa",
          tag: "Lotessa · Bento & Telemetry",
          title: "6-Card Clinical Bento & Zero-Cookie UUID Analytics",
          image: "/assets/projects/conversion-motion-lab/lotessa-bento.webp",
          caption:
            "Framer Motion useMotionValue ±3° 3D cards + GSAP ArticleDialog paired with first-party Web Storage UUID telemetry feeding an 11-tab / 10-Recharts CMS.",
        },
        {
          id: "lab-s9",
          surfaceId: "mrdentist",
          tag: "Mr. Dentist · Hero",
          title: "Dual-Theme Luxury Cosmetic & Implant Dentistry Hero",
          image: "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
          caption:
            "Zero-runtime Tailwind v4 data-brand-theme hospitality clinic pairing EB Garamond typography with an anxiety-aware 3-step BookingModal.",
        },
        {
          id: "lab-s10",
          surfaceId: "mrdentist",
          tag: "Mr. Dentist · GSAP Portals",
          title: "Split-Word GSAP Procedure Portals & Pinned Deck",
          image: "/assets/projects/conversion-motion-lab/mrdentist-video.webp",
          caption:
            "8 dark-navy ServicesRowAccordion rows splitting serif titles around expanding 260px image portals, paired with a desktop-pinned BeforeAfterSlider card deck.",
        },
      ],
      storyChapters: [
        {
          id: "lab-c1",
          tag: "DB10 · Editorial Motion",
          title:
            "Single-ticker Lenis + GSAP sync & live 4-locale sports editorial",
          body: "On DB10 (65 src/ files, 7,277 LOC), driving Lenis 1.3 (autoRaf: false) inside gsap.ticker with scrollerProxy locks 9-chapter sticky career splits, floating PiP footage, responsive quadratic-Bézier SVG Hero masks, and live EN/NL/IT/FR i18next bundles.",
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
        },
        {
          id: "lab-c2",
          tag: "Nexar Dispatch · Scroll Story",
          title: "Three 400vh GSAP scenes & an on-demand /contact R3F 3D Desk",
          body: 'Nexar Dispatch pairs a 4-step carrier onboarding timeline (paperwork, first 2 free loads, VIP dispatch, lane-rate tracking) with 3× 400vh pinned GSAP sequences, a 5-card 3D Rolodex, and a viewport-gated frameloop="demand" R3F 3D Desk on /contact.',
          image:
            "/assets/projects/conversion-motion-lab/nexar-workflow-tall.webp",
          isTallScroll: true,
        },
        {
          id: "lab-c3",
          tag: "Lotessa · Telemetry + UX",
          title: "Zero-cookie UUID telemetry across 10 Supabase tables",
          body: "Built across 94 src/ files (11,063 LOC) and 10 Supabase tables, Lotessa captures first-party Web Storage UUID interaction events (0 analytics cookies) powering 10 Recharts visualizations inside an 11-tab HashRouter admin CMS.",
          image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
        },
        {
          id: "lab-c4",
          tag: "Mr. Dentist & Saif · Craft & Edge",
          title:
            "Dual-theme GSAP clinical portals & Edge private-Blob video streaming",
          body: "Mr. Dentist pairs zero-runtime dual Tailwind v4 theming with 8 split-word GSAP portals and a desktop-pinned BeforeAfterSlider deck, while Saif's Portfolio (saiflatif.me) streams private Vercel Blob MP4 masters via an Edge byte-range proxy alongside 7 JSON-LD schemas and a bandwidth-gated R3F 3D desk.",
          image: "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
        },
      ],
      tradeOffs: [
        {
          title: "Single-Ticker Smooth Scroll (Lenis + GSAP)",
          decision:
            "Disabled independent Lenis RAF loops and drove __Lenis__ inside **gsap.ticker** (`ScrollTrigger.update`, plus `lagSmoothing(0)` on Nexar Dispatch & Mr. Dentist and `scrollerProxy` on DB10).",
          impact:
            "Eliminated *pin-jump artifacts* across 9 × 100vh career splits, ==3× 400vh== highway sequences, and desktop card decks.",
        },
        {
          title: "Viewport-Gated WebGL & Edge Media Isolation",
          decision:
            'Isolated R3F 3D workstations strictly to `/contact` via __next/dynamic (ssr: false)__, 250px IntersectionObserver, `frameloop="demand"`, and Lite Mode while streaming Saif\'s MP4 masters through a **Vercel Edge Blob proxy**.',
          impact:
            "==0 Three.js bytes== on landing routes, ==0 local MP4 repo bloat==, and deterministic GPU disposal on unmount.",
        },
        {
          title: "Zero-Cookie First-Party Telemetry & Fallbacks",
          decision:
            "Replaced third-party analytics/heatmap bloat on **Lotessa** with Web Storage __UUID session telemetry__ writing to Supabase PostgreSQL alongside instant local CMS fallback state.",
          impact:
            "==0 analytics cookies==, zero blank-screen CMS waits, and ==10 live Recharts views== inside an 11-tab admin console.",
        },
      ],
      architectureNodes: [
        {
          id: "gsap-lenis",
          label: "GSAP 3.15 + Lenis",
          sublabel: "Single Ticker · 400vh",
          column: 0,
          row: 0,
        },
        {
          id: "motion-r3f",
          label: "Framer + R3F WebGL",
          sublabel: "3D Tilt · /contact Desk",
          column: 0,
          row: 1,
        },
        {
          id: "media-i18n",
          label: "Edge Blob & 4x i18n",
          sublabel: "Byte-Range MP4 · Dual",
          column: 1,
          row: 0,
        },
        {
          id: "telemetry-leads",
          label: "UUID Telemetry",
          sublabel: "0-Cookie · EmailJS",
          column: 1,
          row: 1,
        },
        {
          id: "supabase-cms",
          label: "Supabase + Recharts",
          sublabel: "10 Tables · 11-Tab CMS",
          column: 2,
          row: 0,
        },
        {
          id: "seo-edge",
          label: "SSG + 7x JSON-LD",
          sublabel: "Vercel Edge · AI Robots",
          column: 2,
          row: 1,
        },
      ],
      architectureEdges: [
        { from: "gsap-lenis", to: "media-i18n", label: "60fps Scroll" },
        { from: "motion-r3f", to: "telemetry-leads", label: "CTAs & Forms" },
        { from: "telemetry-leads", to: "supabase-cms", label: "UUID & Leads" },
        { from: "media-i18n", to: "seo-edge", label: "Edge Stream" },
      ],
      showcaseCards: [
        {
          title: "DB10 — Dennis Bergkamp Tribute",
          caption:
            "Lenis-in-GSAP-ticker + scrollerProxy editorial choreography with 9-chapter splits & 4-locale i18next.",
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
        },
        {
          title: "Nexar Dispatch — 3× 400vh MotionPath",
          caption:
            "Dark logistics conversion site with scroll-scrubbed highway storytelling & /contact R3F Desk.",
          image: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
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
    category: "Frontend & UI/UX",
    items: [
      "React 19",
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS v4",
      "Design Systems",
    ],
  },
  {
    category: "Motion, 3D & Perf",
    items: [
      "GSAP 3.15",
      "Lenis",
      "Framer Motion",
      "React Three Fiber",
      "95+ Core Web Vitals",
    ],
  },
  {
    category: "AI & System Design",
    items: [
      "Gemini Live PCM16",
      "Vercel AI SDK",
      "WebSockets / Socket.IO",
      "Web Workers",
      "MediaPipe WASM",
    ],
  },
  {
    category: "Data, Auth & Billing",
    items: [
      "Supabase (RLS · PostGIS · pgvector)",
      "PostgreSQL RPCs",
      "Firebase Auth",
      "Stripe Connect",
    ],
  },
  {
    category: "State & Tooling",
    items: ["Redux Toolkit", "RTK Query", "TanStack Virtual", "Figma", "Git"],
  },
] as const satisfies readonly TechStackGroup[];

export const BLOG_POSTS = [
  {
    id: "blog-1",
    date: "Dec 2026",
    title:
      "Streaming 6 Concurrent LLM Lanes & Offloading Repo Packing to Web Workers",
    excerpt:
      "How Integri AI keeps multi-model token streaming, 16kHz PCM voice, 1M-token GitHub ZIP ingestion, and a 34k-LOC virtualized admin locked at 60fps across 29 locales.",
    readTime: "6 min read",
    image: "/assets/projects/integri-ai/app-multichat.webp",
    link: "/projects/integri-ai",
  },
  {
    id: "blog-2",
    date: "Nov 2026",
    title:
      "Atomic FOR UPDATE Sealed-Bid Auctions & Law-25 Audit Chains in Postgres",
    excerpt:
      "Inside AutoNexa's 57 API routes, bigint CAD cent accounting, 159 PostGIS Canadian FSA centroids, and AAL2 TOTP MFA architecture.",
    readTime: "7 min read",
    image: "/assets/projects/autonexa/admin-moderation.webp",
    link: "/projects/autonexa",
  },
  {
    id: "blog-3",
    date: "Oct 2026",
    title:
      "Syncing Gemini Live PCM16 Voice with 9-Grammar ELKjs Diagrams & 0 KB WASM Proctoring",
    excerpt:
      "Designing Zentris's 24-token StreamingCueMatcher and local MediaPipe FaceLandmarker + EfficientDet proctoring over 20 RLS Supabase tables (3 HNSW pgvector).",
    readTime: "5 min read",
    image: "/assets/projects/zentris/forge-whiteboard.webp",
    link: "/projects/zentris",
  },
] as const satisfies readonly BlogPostItem[];

export const PHOTOS_SIDEBAR_LINKS = [
  { id: "library", title: "Library", icon: "/assets/icons/gicon1.svg" },
  { id: "memories", title: "Highlights", icon: "/assets/icons/gicon2.svg" },
  { id: "places", title: "Systems", icon: "/assets/icons/file.svg" },
  { id: "favorites", title: "Favorites", icon: "/assets/icons/gicon5.svg" },
] as const satisfies readonly PhotoSidebarLink[];

export const GALLERY_PHOTOS = [
  {
    id: "gal-1",
    category: "library",
    title: "Integri AI — 4-Column Concurrent Multi-Chat",
    img: "/assets/projects/integri-ai/app-multichat.webp",
  },
  {
    id: "gal-2",
    category: "favorites",
    title: "Zentris — Forge Studio Voice + ELKjs Whiteboard",
    img: "/assets/projects/zentris/forge-whiteboard.webp",
  },
  {
    id: "gal-3",
    category: "places",
    title: "Ride With Pals — Clustered Regional Club Map",
    img: "/assets/projects/ride-with-pals/map-clubs.webp",
  },
  {
    id: "gal-4",
    category: "memories",
    title: "AutoNexa — Twilight VIN Appraisal Funnel",
    img: "/assets/projects/autonexa/hero-valuation.webp",
  },
  {
    id: "gal-5",
    category: "favorites",
    title: "DB10 — Dennis Bergkamp Archival Editorial",
    img: "/assets/projects/conversion-motion-lab/db10-journey.webp",
  },
  {
    id: "gal-6",
    category: "places",
    title: "AutoNexa — Compliance & Moderation Queue",
    img: "/assets/projects/autonexa/admin-moderation.webp",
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
    href: "mailto:contact@awais-latif.dev",
  },
] as const satisfies readonly SocialLinkItem[];

export const ABOUT_PROFILE = {
  name: "Awais Latif",
  role: "Lead Frontend Engineer & AI-Assisted Full-Stack Developer",
  headline:
    "Uniting UI/UX design craft, scalable system design, and 95+ performance.",
  location: "Islamabad / Rawalpindi, Pakistan (Remote Worldwide)",
  timezone: "PKT (UTC+5)",
  avatarImage: "/assets/icons/logo.svg",
  bio: [
    "I'm a Lead Frontend Engineer & AI-Assisted Full-Stack Developer with 3 years of experience and 15+ shipped websites and web apps — blending editorial UI/UX design craft, fluid 60fps GSAP/Three.js motion, and scalable system design built for 95+ Core Web Vitals.",
    "Previously, I directed frontend architecture and delivery pipelines at Nexar Solutions (Aug 2025 – Dec 2026), cutting production regression bugs by 35% through standardized code review while mentoring junior engineers across multi-surface React 19 and Next.js 16 ecosystems.",
    "Today I work independently as a Full-Stack AI & Frontend Architect (available worldwide), building end-to-end systems spanning multi-lane WebSockets, Transferable ArrayBuffer Web Workers, browser WASM computer vision, and Supabase PostgreSQL / PostGIS / pgvector backends.",
  ],
  highlights: [
    "Former Lead Frontend Engineer at Nexar Solutions (Aug 2025 – Dec 2026) — 35% fewer regressions & 15+ shipped websites",
    "UI/UX design principles & 60fps GSAP / Three.js motion engineered for 95+ Core Web Vitals",
    "System design & AI-assisted full-stack: Supabase RLS / PostGIS / pgvector, atomic SQL RPCs, Gemini Live PCM16 & Stripe Connect",
  ],
} as const satisfies AboutProfile;

export const RESUME_DATA = {
  name: "Awais Latif",
  title: "Lead Frontend Engineer & AI-Assisted Full-Stack Developer",
  location: "Islamabad / Rawalpindi · Remote Worldwide · PKT (UTC+5)",
  email: "contact@awais-latif.dev",
  website: "https://awais-latif.dev",
  summary:
    "Lead Frontend Engineer & AI-Assisted Full-Stack Developer (3 years, 15+ shipped websites) uniting editorial UI/UX design principles, scalable system design, 95+ Core Web Vitals performance engineering, React 19 / Next.js 16, 60fps GSAP/Three.js motion, and Supabase PostgreSQL / PostGIS / pgvector backends.",
  pdfUrl: "/assets/resume.pdf",
  skills: [
    "TypeScript",
    "React 19",
    "Next.js 16",
    "UI/UX Design Systems",
    "System Design & APIs",
    "GSAP / Three.js (60fps)",
    "Supabase · PostGIS · pgvector",
    "Core Web Vitals (95+)",
    "Gemini Live · WebSockets",
  ],
  experience: [
    {
      role: "Lead Frontend Engineer",
      company: "Nexar Solutions",
      period: "Aug 2025 – Dec 2026",
      highlights: [
        "Directed frontend architecture and delivery pipelines across multi-app client ecosystems (Integri AI, Ride With Pals, AutoNexa, and B2B launches).",
        "Cut production regression bugs by 35% through standardized PR code-review protocols and strict TypeScript contracts.",
        "Mentored junior engineers on React 19, Next.js 16, RTK Query, system design, and 60fps motion engineering.",
      ],
    },
    {
      role: "Web Developer (Freelance)",
      company: "Independent B2B Clients · Fiverr & Direct",
      period: "Feb 2024 – Present",
      highlights: [
        "Shipped 15+ production websites and AI-assisted full-stack web applications consistently ahead of deadline.",
        "Engineered Zentris solo (21 pages, 20 RLS/pgvector tables, Gemini Live PCM16, 0 KB WASM proctoring) and Saif's Edge-streamed video portfolio.",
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
    title: "Safari — Case Studies",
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
    position: { x: 260, y: 66 },
    size: { width: 720, height: 620 },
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
