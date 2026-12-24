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
    { label: "UI Systems", timestampSeconds: 8 },
    { label: "AI Workflows", timestampSeconds: 20 },
    { label: "Architecture", timestampSeconds: 30 },
  ],
} as const satisfies ShowreelConfig;

export const DEMO_PROJECTS = [
  {
    id: "integri-ai",
    slug: "integri-ai",
    name: "Integri AI — 3-App Multi-LLM SaaS Ecosystem",
    shortName: "Integri AI",
    tagline:
      "Multi-model AI web client, 3D/GSAP marketing funnel & 31k-LOC virtualized admin console",
    role: "Lead Frontend Engineer (Nexar Solutions)",
    year: "2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/integri-ai/app-multichat.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://www.integri.app",
    githubUrl: "https://github.com/MuhammmadAwais",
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
          "Three-application AI productivity ecosystem uniting the main web client (www.integri.app), the WebGL/GSAP B2B marketing platform (enterprise.integri.app), and the 31,842-LOC operations admin console.",
          "Supports 28 frontier models across 9 providers with 6 concurrent WebSocket streaming lanes, 16kHz PCM bidirectional voice with VAD, a 1M-token Web Worker GitHub Repo Packer, dual-token Firebase + JWT auth, and 29 locales.",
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
                "Grok 4, Claude Haiku 4.5, Gemini 3 & GPT-5.2 stream side by side via one singleton socket.",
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
              calloutTag: "Dual Theme",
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
              calloutTag: "B2B Funnel",
              calloutNote:
                "Communicates 28-model breadth & dark/light parity in under 5 seconds above the fold.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "ig-ld-2",
              image: "/assets/projects/integri-ai/landing-highlights.webp",
              title: "Isometric Multi-Modal Bento",
              calloutTag: "Visual Proof",
              calloutNote:
                "Translates 16kHz PCM voice, agents & Slack/Discord sync into scannable buyer cards.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "ig-ld-3",
              image: "/assets/projects/integri-ai/landing-memory.webp",
              title: "Zero-Friction Memory Architecture",
              calloutTag: "Brevo Lead API",
              calloutNote:
                "Backed by direct Brevo REST capture with zero heavy third-party form SDK bloat.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "admin",
          label: "Ops & Publishing",
          subtitle: "Virtualized admin & global content",
          lineOne: "Ops",
          lineTwo: "Admin",
          slides: [
            {
              id: "ig-ad-1",
              image: "/assets/projects/integri-ai/app-agents.webp",
              title: "Agent Calibration & Directive Control",
              calloutTag: "31,842 LOC Admin",
              calloutNote:
                "27-route admin console with TanStack Virtual tables & 5-page Memory Calibration.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "ig-ad-2",
              image: "/assets/projects/integri-ai/app-blogs.webp",
              title: "29-Locale Content & Knowledge Hub",
              calloutTag: "i18n Publishing",
              calloutNote:
                "Synchronized editorial hub maintaining near-zero CLS across 29 localized editions.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "ig-ad-3",
              image: "/assets/projects/integri-ai/app-imagegen.webp",
              title: "Moderation & Media Synthesis Surface",
              calloutTag: "Dual-Token Auth",
              calloutNote:
                "Firebase ID + Backend JWT verification plus RevenueCat/Stripe subscription sync.",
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
          { value: "3 Apps", label: "Web, Funnel & Admin" },
          { value: "6 Lanes", label: "Concurrent WS Streams" },
          { value: "28", label: "Models · 9 Providers" },
          { value: "29", label: "Localized Languages" },
          { value: "31.8k", label: "Admin Lines of Code" },
        ],
        sidebarSummary:
          "**Integri AI** is a cross-platform multi-model AI workspace uniting a daily web client, 3D enterprise funnel, and internal operations admin. Led frontend architecture at Nexar Solutions across ==58 combined routes==, real-time token streaming, and *29-locale publishing*.",
        challenge: [
          "Power users rarely rely on a single AI model — they draft with Claude, cross-check reasoning with GPT or Grok, and generate visuals elsewhere. Juggling subscriptions meant **constant context loss and tab fatigue**, while early prototypes froze the browser whenever users streamed multiple columns at once or uploaded full GitHub repositories.",
          "At the same time, the business needed **three tightly aligned surfaces** sharing *one authentication and monetization truth*: a high-concurrency daily web client, an enterprise marketing site communicating multi-model breadth in seconds, and an internal admin console inspecting high-volume user datasets and calibrating __Global Memory__ without choking.",
        ],
        goals: [
          "Stream up to ==six frontier LLMs== side-by-side over a single resilient socket without cross-lane React re-render cascades.",
          "Eliminate main-thread freezes during ==1M-token ZIP== repository ingestion and __16kHz PCM bidirectional voice__ sessions.",
          "Unify **Firebase ID authentication**, backend JWT authorization, and __RevenueCat / Stripe__ subscription gating across every surface.",
          "Ship full Light/Dark theme parity and RTL/LTR localization across ==29 languages== with virtualized operations tooling.",
        ],
        approach: [
          "Instead of wiring ad-hoc fetch streams inside components, we engineered a __singleton WebSocket multiplexer__ with an **imperative pre-connection message queue**. Users can submit a prompt the millisecond the workspace opens; queued frames flush cleanly once the handshake completes, while *optimistic quota updates* keep the UI feeling instantaneous.",
          "State was partitioned into ==seven strict Redux slices== so rapid token chunks arriving in lane two never trigger layout or memoization work in lane four, the sidebar, or the billing badge. Heavy GitHub ZIP extraction and AST filtering were moved completely off the UI thread into a __dedicated Web Worker__ transferring structured *ArrayBuffers*.",
        ],
        approachFigure: {
          image: "/assets/projects/integri-ai/app-multichat.webp",
          title: "4-Column Concurrent Multi-LLM Workspace",
          tag: "Multi-Chat Engine",
          caption:
            "One prompt fans out across Grok 4, Claude Haiku 4.5, Gemini 3, and GPT-5.2 simultaneously while sharing a single persistent Global Memory context.",
        },
        architectureIntro:
          "Across the web client, __Web Worker pipeline__, enterprise marketing funnel, and ==31,842-LOC admin console==, every boundary was drawn to keep interactive frame times *predictable under heavy streaming load*.",
        decisionsIntro:
          "Three architectural trade-offs defined the **responsiveness** and long-term maintainability of the ecosystem.",
        decisionsFigure: {
          image: "/assets/projects/integri-ai/landing-hero.webp",
          title: "Enterprise Marketing Platform & Dual-Theme Preview",
          tag: "Growth Funnel",
          caption:
            "Eight Three.js/GSAP scenes paired with a live dark/light workspace preview and zero-SDK Brevo REST lead capture.",
        },
        resultsIntro:
          "Consolidating three separate surfaces around **one disciplined frontend architecture** gave both end users and internal operators a noticeably *faster, more reliable product*:",
        results: [
          "Delivered ==58 production routes== across the web client (31 routes) and operations admin portal (27 routes) on a shared __dual-token Firebase + JWT__ auth contract.",
          "Sustained smooth typing and scrolling during concurrent ==6-lane LLM streaming== and **1M-token GitHub ZIP ingestion** by offloading extraction to Web Workers.",
          "Virtualized high-density operational tables with __TanStack Virtual__ inside the ==31,842-LOC admin console==, enabling smooth 60fps browsing and 5-page *Global Memory* calibration.",
          "Launched full Light/Dark parity and ==29-locale publishing== alongside an **8-scene WebGL/GSAP** enterprise acquisition funnel.",
        ],
      },
      specTable: [
        {
          layer: "Web Client",
          technology: "React 19 · TypeScript · Redux Toolkit (7 slices)",
          purpose:
            "==31 routes==, 4–6 column __Multi-Chat streaming__, Custom Agents, Image Studio & ==29 locales==",
        },
        {
          layer: "Realtime & Worker",
          technology: "Native WebSockets · Web Worker · 16kHz PCM VAD",
          purpose:
            "__Pre-connection message queue__, ==1M-token ZIP== packing & *bidirectional voice*",
        },
        {
          layer: "Marketing Funnel",
          technology: "Three.js / R3F · GSAP ScrollTrigger · Brevo API",
          purpose:
            "==8 WebGL scenes==, 23-card 3D ring, ==6,000px choreography== & direct lead capture",
        },
        {
          layer: "Ops Admin Portal",
          technology: "React · TanStack Virtual · Dual-Token (Firebase + JWT)",
          purpose:
            "==31,842 LOC== across 27 routes for __virtualized user ops__ & *Memory Calibration*",
        },
      ],
      summary:
        "Architected a 3-surface AI SaaS ecosystem — the 31-route multi-model web client, an 8-scene WebGL/GSAP enterprise landing platform, and a 27-route virtualized admin console — sharing dual-token auth, global memory, and strict state boundaries.",
      problem:
        "Running side-by-side streaming across 4–6 LLMs while ingesting large GitHub repositories, processing 16kHz PCM voice streams, and serving 29 locales easily freezes the browser main thread and creates race conditions across auth, quotas, and state slices.",
      solution:
        "Engineered a singleton WebSocket client with imperative pre-connection message queues and 6 concurrent streaming lanes, offloaded ZIP/AST repository packing to a dedicated Web Worker with ArrayBuffer transfers, separated 7 Redux Toolkit slices, and virtualized admin tables via TanStack Virtual.",
      highlights: [
        "Streamed up to 6 concurrent LLM lanes (28 models across 9 providers) over a singleton WebSocket service with pre-connection queuing and optimistic quota updates",
        "Offloaded 1M-token GitHub repository ZIP ingestion into a dedicated Web Worker with zero main-thread UI freeze during extraction and filtering",
        "Unified dual-token authentication (Firebase ID + Backend JWT), RevenueCat/Stripe subscription sync, 16kHz PCM voice over WebSockets, and a 31,842-LOC virtualized admin console",
      ],
      metrics: [
        { label: "Ecosystem Scale", value: "3 Apps · 58 Routes" },
        { label: "Parallel AI Lanes", value: "6 WS · 28 Models" },
        { label: "Localization & Admin", value: "29 Locales · 31k LOC" },
      ],
      surfaces: [
        {
          id: "webapp",
          label: "AI Web Client",
          summary:
            "31-route React 19 + TypeScript workspace featuring 4–6 column Multi-Chat streaming, Custom Agent Builder, Image Studio, 16kHz PCM voice, and Global Memory.",
        },
        {
          id: "landing",
          label: "3D Marketing Site",
          summary:
            "Enterprise conversion funnel combining 8 WebGL/Three.js scenes, a 23-card 3D ring, 6,000px GSAP ScrollTrigger choreography, and direct Brevo lead capture.",
        },
        {
          id: "admin",
          label: "Ops Admin Console",
          summary:
            "31,842-LOC internal operations portal (27 routes) with TanStack Virtual high-density user tables, 5-page Global Memory Calibration, and usage/monetization controls.",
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
            "Side-by-side token streaming across Grok 4, Claude Haiku 4.5, Gemini 3, and GPT-5.2 backed by a singleton WebSocket multiplexer and shared Global Memory context.",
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
            "2×2 visual architecture bento translating voice, cross-platform sync, custom agents, and workspace integrations into scannable buyer proof.",
        },
        {
          id: "integri-s4",
          surfaceId: "landing",
          tag: "Landing · Global Memory",
          title: "Cross-Model Persistent Memory Narrative",
          image: "/assets/projects/integri-ai/landing-memory.webp",
          caption:
            "Visual explanation of how Integri preserves structured user preferences across OpenAI, Anthropic, Google, and xAI sessions without re-prompting.",
        },
        {
          id: "integri-s5",
          surfaceId: "webapp",
          tag: "Web App · Light Theme",
          title: "AI Image Generation Studio & Prompt Gallery",
          image: "/assets/projects/integri-ai/app-imagegen.webp",
          caption:
            "Full Light/Dark theme parity for visual synthesis workflows, paired with 4-step S3 OCR document ingestion and instant gallery inspection.",
        },
        {
          id: "integri-s6",
          surfaceId: "admin",
          tag: "Web App & Admin · Agents",
          title: "Custom Agent Directives & Calibration Controls",
          image: "/assets/projects/integri-ai/app-agents.webp",
          caption:
            "Modular system-directive configuration backed by the 7-slice Redux store and governed from the 27-route virtualized Operations Admin Console.",
        },
        {
          id: "integri-s7",
          surfaceId: "admin",
          tag: "Ecosystem · Content Hub",
          title: "Multi-Locale Knowledge & Publishing Surface",
          image: "/assets/projects/integri-ai/app-blogs.webp",
          caption:
            "CMS-backed editorial publishing surface synchronized across 29 locales with zero layout shift.",
        },
      ],
      storyChapters: [
        {
          id: "integri-c1",
          tag: "Concurrent UX",
          title: "Comparing 4+ frontier models without tab-switching friction",
          body: "Power users previously copy-pasted prompts across separate AI subscriptions. The Multi-Chat workspace dispatches one prompt across up to 6 concurrent WebSocket lanes, streaming tokens independently per column while keeping quota reconciliation optimistic and jank-free.",
          image: "/assets/projects/integri-ai/app-multichat.webp",
        },
        {
          id: "integri-c2",
          tag: "Conversion Funnel",
          title: "Bridging 3D WebGL spectacle with B2B conversion speed",
          body: "The enterprise marketing surface pairs 8 interactive Three.js / GSAP ScrollTrigger scenes with a clean split dark/light product preview and direct Brevo REST lead capture — communicating multi-model breadth in under 5 seconds.",
          image: "/assets/projects/integri-ai/landing-hero.webp",
        },
        {
          id: "integri-c3",
          tag: "Theme & Modality Parity",
          title: "Unified design tokens across text, image, voice & 29 locales",
          body: "Every modal, image generation studio, and custom agent directive honors full Light/Dark parity and RTL/LTR localization across 29 languages, governed centrally through the 31,842-LOC virtualized Operations Admin portal.",
          image: "/assets/projects/integri-ai/app-imagegen.webp",
        },
      ],
      tradeOffs: [
        {
          title: "Dedicated Web Worker for Repo Packing",
          decision:
            "Offloaded GitHub ZIP archive extraction and ==1M-token filtering== to a __Web Worker__ using transferable *ArrayBuffers* instead of parsing on the UI thread.",
          impact:
            "Kept typing, scrolling, and concurrent WebSocket rendering **fluid at 60fps** during heavy repository ingestion.",
        },
        {
          title: "Native WebSocket + 16kHz PCM Voice",
          decision:
            "Built a custom __singleton WebSocket layer__ with pre-connection queueing and client-side VAD instead of a heavy wrapper SDK.",
          impact:
            "Predictable reconnect recovery across ==6 simultaneous lanes== and bidirectional audio streams.",
        },
        {
          title: "TanStack Virtual in 31k-LOC Admin",
          decision:
            "Virtualized high-volume user and telemetry tables and isolated ==7 Redux Toolkit slices== across strict feature boundaries.",
          impact:
            "Smooth *60fps scrolling* over large operational datasets without cross-slice re-render cascades.",
        },
      ],
      architectureNodes: [
        {
          id: "client",
          label: "React 19 Web Client",
          sublabel: "7 Redux Slices · 29 Locales",
          column: 0,
          row: 0,
        },
        {
          id: "worker",
          label: "Web Worker + Voice",
          sublabel: "1M-Tok Packer · 16kHz PCM",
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
          label: "31k-LOC Ops Admin",
          sublabel: "TanStack Virtual · Memory",
          column: 1,
          row: 1,
        },
        {
          id: "auth",
          label: "Firebase + JWT + S3",
          sublabel: "Dual-Token · RevenueCat",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "client", to: "ws", label: "6 Lanes" },
        { from: "worker", to: "ws", label: "ArrayBuffer" },
        { from: "ws", to: "auth", label: "JWT + OCR" },
        { from: "admin", to: "auth", label: "Calibrate" },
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
            "WebGL + GSAP conversion funnel driving cross-platform installs and B2B trials.",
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
    role: "Lead Frontend Engineer (Nexar Solutions)",
    year: "2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/ride-with-pals/map-clubs.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://ride-with-pals.vercel.app",
    githubUrl: "https://github.com/MuhammmadAwais",
    stack: [
      "React 19",
      "TypeScript (302 Modules)",
      "RTK Query (158 Endpoints)",
      "Socket.IO Chat",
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
          "Dual-application endurance sports platform combining the public landing & athlete web application (Ride-WP) with a dedicated club & platform operations portal (Ride-WP-Admin).",
          "Built across 302 TypeScript modules, 156 routes, 158 RTK Query endpoints, 17 Lingui locales, a zero-dependency DOMParser GPX 1.1 elevation/slope engine, 7-stage geocoder, Socket.IO 8s ACK chat, Strava OAuth, and Stripe Connect commercial payouts.",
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
                "Clusters 69+ cycling & running clubs with floating dark-glass sport filters.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "rwp-ds-2",
              image: "/assets/projects/ride-with-pals/explore-grid.webp",
              title: "Explore Clubs Discipline Grid",
              calloutTag: "158 RTK Endpoints",
              calloutNote:
                "Tag-invalidated RTK Query cache prefetches road, gravel & trail club pages.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "rwp-ds-3",
              image: "/assets/projects/ride-with-pals/onboarding-split.webp",
              title: "Editorial Split-Screen Club Onboarding",
              calloutTag: "17 Lingui Locales",
              calloutNote:
                "Phase-guided club registration pairing misty endurance visuals with strict validation.",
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
                "Parses GPX 1.1 XML locally with DOMParser + Haversine slope math — zero GIS bloat.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "rwp-tl-2",
              image: "/assets/projects/ride-with-pals/schedule.webp",
              title: "Monthly Ride Agenda & RSVP Sync",
              calloutTag: "Strava OAuth",
              calloutNote:
                "Synchronizes recurring departures, pace targets & Strava activity history cleanly.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "rwp-tl-3",
              image: "/assets/projects/ride-with-pals/map-clubs.webp",
              title: "Viewport-Bounded Geospatial Filtering",
              calloutTag: "Socket.IO 8s ACK",
              calloutNote:
                "Paired with real-time club ride chat featuring 8s ACK retries on cellular networks.",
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
                "Deterministic subscription recovery & PCI-DSS payout ledgers for club treasurers.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "rwp-ad-2",
              image: "/assets/projects/ride-with-pals/club-admin.webp",
              title: "Dark Bento Club Governance Console",
              calloutTag: "5-Flag RBAC",
              calloutNote:
                "Granular role separation across athletes, captains, treasurers & platform admins.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "rwp-ad-3",
              image: "/assets/projects/ride-with-pals/onboarding-split.webp",
              title: "Multi-Phase Club Verification Pipeline",
              calloutTag: "302 TS Modules",
              calloutNote:
                "Shared strict TypeScript contracts spanning 156 routes across Web App & Admin.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
      ],
      narrative: {
        heroHeadline:
          "Scaling a 302-module endurance club platform across maps, GPX &",
        heroItalic: "Stripe Connect",
        tags: [
          "Geospatial SaaS",
          "RTK Query",
          "GPX Telemetry",
          "Stripe Connect",
        ],
        stats: [
          { value: "302", label: "TypeScript Modules" },
          { value: "158", label: "RTK Query Endpoints" },
          { value: "156", label: "App & Admin Routes" },
          { value: "17", label: "Lingui Locales" },
          { value: "0ms", label: "Client GPX Parse" },
        ],
        sidebarSummary:
          "**Ride With Pals** unifies cycling, trail running, and triathlon clubs in one dual-app platform (athlete web app + club admin) with regional maps, __browser GPX telemetry__, Socket.IO ride chat, and *Stripe Connect payouts*.",
        challenge: [
          "Endurance clubs historically glue together **five disconnected tools**: Strava for GPX routes, WhatsApp for group ride updates, spreadsheets for RSVPs, bank transfers for membership fees, and manual posts to attract visiting riders. Every handoff creates *friction, stale schedules, and silent payment failures*.",
          "From a frontend engineering standpoint, unifying ==156 distinct routes== across both an athlete-facing web app and a multi-role club administration portal while supporting ==17 languages== risked massive cache duplication, slow map renders, and subtle __permission leaks__.",
        ],
        goals: [
          "Normalize ==158 REST endpoints== into a single typed cache layer with predictable invalidation and deterministic __HTTP 402 billing recovery__.",
          "Render **GPX 1.1 elevation profiles**, Haversine distance, and climb grades directly in the browser without heavy GIS bundle bloat.",
          "Guarantee reliable real-time group ride chat over flaky mountain and rural cellular connections.",
          "Separate athlete, ride-leader, club-treasurer, and platform-admin capabilities cleanly via ==5-flag RBAC== across Web App and Admin.",
        ],
        approach: [
          "We anchored both applications on strict TypeScript contracts (==302 modules==) and a __158-endpoint RTK Query__ API layer. **Tag-based cache invalidation** ensures that approving a club route or updating a membership tier in Admin reflects *immediately* in athlete schedules without manual refetch waterfalls.",
          "For route intelligence, we wrote a **zero-dependency browser GPX 1.1 engine** using native __DOMParser__ and *Haversine geometry*. Uploading a Mallorca climb track computes distance, elevation gain, and grade segments in ==0ms client-side==, while a __7-stage fallback geocoder__ powers the 69-club clustered discovery map.",
        ],
        approachFigure: {
          image: "/assets/projects/ride-with-pals/map-clubs.webp",
          title: "Regional Clustered Club Discovery Map",
          tag: "Geospatial Discovery",
          caption:
            "Viewport-bounded club clustering with floating dark-glass discipline filters and a 7-stage geocoder fallback.",
        },
        architectureIntro:
          "Separating client-side __GPX computation__, RTK Query state caching, Socket.IO messaging, and Stripe/Strava integrations kept both applications fast and *maintainable at 156-route scale*.",
        decisionsIntro:
          "Key engineering choices focused on removing **third-party bloat** and hardening real-world mobile rider reliability.",
        decisionsFigure: {
          image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
          title: "Stripe Connect Commercial Payouts & Billing Recovery",
          tag: "Club Governance",
          caption:
            "Dedicated club treasurer console handling PCI-DSS payouts, membership tiers, and HTTP 402 recovery states.",
        },
        resultsIntro:
          "Shipping a unified dual-app architecture gave endurance communities **one operational home** across ==17 markets==:",
        results: [
          "Maintained strict type safety and clean tag invalidation across ==302 TypeScript modules==, 156 routes, and __158 RTK Query endpoints__.",
          "Eliminated backend round-trips for GPX track previews via a *zero-dependency* __DOMParser + Haversine__ browser engine.",
          "Prevented silent message loss on weak cellular connections using an ==8-second Socket.IO ACK== timeout and retry queue.",
          "Unified **5-flag RBAC**, Strava OAuth sync, ==17 Lingui locales==, and *Stripe Connect commercial payouts* across athlete and admin apps.",
        ],
      },
      specTable: [
        {
          layer: "Core Architecture",
          technology: "React 19 · TypeScript (302 modules) · 156 Routes",
          purpose:
            "Dual-app endurance platform uniting public landing, athlete web app & **club admin**",
        },
        {
          layer: "State & API",
          technology: "RTK Query (158 endpoints) · 5-Flag RBAC",
          purpose:
            "__Normalized cache invalidation__, role gating & deterministic ==HTTP 402 recovery==",
        },
        {
          layer: "Geospatial & GPX",
          technology: "Native DOMParser GPX 1.1 · Haversine · 7-Stage Geocoder",
          purpose:
            "==0ms browser elevation== parsing & clustered ==69+ club== regional discovery maps",
        },
        {
          layer: "Realtime & Payments",
          technology:
            "Socket.IO (8s ACK) · Stripe Connect · Strava OAuth · Lingui",
          purpose:
            "Resilient group ride chat, *commercial payouts*, activity sync & ==17 locales==",
        },
      ],
      summary:
        "Engineered a large-scale dual-app geospatial endurance platform (302 TypeScript modules, 156 routes, 158 RTK Query endpoints) uniting club discovery, GPX route telemetry, real-time rider chat, Strava sync, and Stripe Connect administration.",
      problem:
        "Endurance clubs juggle disconnected tools for route GPX files, regional discovery maps, ride RSVPs, member chat, and commercial membership payouts — creating brittle caches, slow map renders, and inconsistent role permissions across 17 languages.",
      solution:
        "Structured a 158-endpoint RTK Query normalized cache with 5-flag RBAC and HTTP 402 subscription recovery, built a zero-dependency client-side DOMParser GPX 1.1 & Haversine slope calculator, wired a 7-stage fallback geocoder, and separated club finance & moderation into a dedicated Admin portal.",
      highlights: [
        "Scaled 302 strict TypeScript modules, 156 routes, and 158 RTK Query endpoints with tag-based invalidation and 5-flag RBAC across Web App and Admin Panel",
        "Built a zero-dependency browser GPX 1.1 parser & Haversine distance/grade engine powering interactive route elevation maps and athlete pace telemetry",
        "Shipped Socket.IO real-time club chat with 8-second ACK reliability, Strava OAuth activity sync, 17 Lingui locales, and Stripe Connect commercial payouts",
      ],
      metrics: [
        { label: "Codebase Scale", value: "302 Modules · 156 Routes" },
        { label: "API Surface", value: "158 RTK Endpoints" },
        { label: "Global Reach", value: "17 Locales · GPX 1.1" },
      ],
      surfaces: [
        {
          id: "webapp",
          label: "Athlete Web App & Landing",
          summary:
            "Public discovery landing, clustered regional club map (69+ pins), GPX route telemetry, monthly ride agendas, Strava sync, and Socket.IO club chat.",
        },
        {
          id: "admin",
          label: "Club & Platform Admin",
          summary:
            "Dark bento club governance console, 5-flag RBAC permissions, onboarding phases, HTTP 402 billing recovery, and PCI-DSS Stripe Connect payout dashboards.",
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
            "Interactive map clustering 69+ cycling and running clubs with instant sport-discipline filtering and viewport-bounded queries.",
        },
        {
          id: "rwp-s2",
          surfaceId: "webapp",
          tag: "Web App · GPX Telemetry",
          title: "Cornisas Ride — GPX Route, Slope & Athlete Roster",
          image: "/assets/projects/ride-with-pals/cornisas-tall.webp",
          caption:
            "Zero-dependency browser DOMParser GPX 1.1 parser rendering Mallorca route geometry, Haversine climb grades, pace targets, and live RSVPs.",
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
            "High-contrast card architecture across road cycling, gravel, trail running, and triathlon communities with RTK Query prefetching.",
        },
        {
          id: "rwp-s5",
          surfaceId: "webapp",
          tag: "Web App · Calendar",
          title: "Monthly Ride Schedule & Agenda Export",
          image: "/assets/projects/ride-with-pals/schedule.webp",
          caption:
            "Synchronized club calendar with recurring group departures, weather-aware ride windows, and instant attendance tracking.",
        },
        {
          id: "rwp-s6",
          surfaceId: "admin",
          tag: "Admin · Club Governance",
          title: "Dark Bento Club Management & 5-Flag RBAC",
          image: "/assets/projects/ride-with-pals/club-admin.webp",
          caption:
            "Centralized club captain & platform admin controls managing roles, member tiers, and route approvals without state drift.",
        },
        {
          id: "rwp-s7",
          surfaceId: "admin",
          tag: "Admin · Stripe Connect",
          title: "Commercial Payouts & Billing Recovery Flow",
          image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
          caption:
            "Stripe Connect onboarding, payout ledger visibility, and deterministic HTTP 402 payment-required recovery states.",
        },
      ],
      storyChapters: [
        {
          id: "rwp-c1",
          tag: "Geospatial Discovery",
          title: "Mapping 69+ endurance clubs with zero map-pan stutter",
          body: "Athletes discover nearby clubs through a clustered regional map paired with floating dark-glass sport filters and a 7-stage geocoder fallback — keeping viewport interactions fluid even with dense marker sets.",
          image: "/assets/projects/ride-with-pals/map-clubs.webp",
        },
        {
          id: "rwp-c2",
          tag: "Client-Side Telemetry",
          title: "Parsing GPX 1.1 routes & slope profiles right in the browser",
          body: "Instead of blocking on a backend geometry service for every uploaded track, a zero-dependency DOMParser + Haversine engine extracts elevation gain, grade segments, and route polylines instantly for full ride telemetry pages.",
          image: "/assets/projects/ride-with-pals/cornisas-tall.webp",
          isTallScroll: true,
        },
        {
          id: "rwp-c3",
          tag: "Commercial Ops & RBAC",
          title: "Club governance & Stripe Connect payouts in one admin plane",
          body: "Five granular RBAC flags separate athletes, ride leaders, club treasurers, and platform admins across 158 RTK Query endpoints, backed by PCI-DSS Stripe Connect payout dashboards and Socket.IO 8s ACK chat.",
          image: "/assets/projects/ride-with-pals/stripe-payouts.webp",
        },
      ],
      tradeOffs: [
        {
          title: "Zero-Dep Browser GPX 1.1 Engine",
          decision:
            "Parsed GPX XML tracks with native __DOMParser + Haversine math__ in TypeScript instead of importing heavy GIS libraries.",
          impact:
            "**Instant route preview** on upload with minimal bundle footprint across mobile and desktop.",
        },
        {
          title: "158-Endpoint RTK Query Architecture",
          decision:
            "Standardized all REST interactions, __tag invalidation__, and **HTTP 402 billing recovery** inside typed RTK Query slices.",
          impact:
            "Eliminated duplicate fetches and kept Web App + Admin views consistent across ==156 routes==.",
        },
        {
          title: "Socket.IO 8-Second ACK Chat Queue",
          decision:
            "Added explicit ==8s server ACK timeouts== and retry states for group ride messaging.",
          impact:
            "Prevented *silent message drops* for riders checking route updates on flaky cellular connections.",
        },
      ],
      architectureNodes: [
        {
          id: "webapp",
          label: "Ride-WP Web App",
          sublabel: "302 Modules · 17 Locales",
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
          sublabel: "8s ACK Ride Chat",
          column: 1,
          row: 1,
        },
        {
          id: "integrations",
          label: "Stripe & Strava APIs",
          sublabel: "Connect Payouts · OAuth",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "webapp", to: "rtk", label: "Typed Cache" },
        { from: "gpx", to: "webapp", label: "0ms Parse" },
        { from: "rtk", to: "integrations", label: "402 Recovery" },
        { from: "socket", to: "integrations", label: "Live Sync" },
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
    githubUrl: "https://github.com/MuhammmadAwais",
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
          "Personal competition flagship engineered solo end-to-end with Next.js 16.3.6, React 19, TypeScript, and 13 pgvector + Row-Level Security Supabase PostgreSQL tables across 21 pages.",
          "Combines Forge Studio (non-blocking Gemini Live PCM16 voice Director synchronized to a 9-grammar ELKjs live whiteboard via a 24-token StreamingCueMatcher), Viva Studio (100% browser WASM MediaPipe gaze-proctored oral exams with 0 KB webcam video upload), and Career Guide (0ms Shannon-entropy financial & university risk simulator).",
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
                "StreamingCueMatcher triggers 9-grammar ELKjs layouts mid-sentence while voice streams.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "zn-fg-2",
              image: "/assets/projects/zentris/dashboard.webp",
              title: "Student Mastery & Study Books Hub",
              calloutTag: "13 pgvector Tables",
              calloutNote:
                "Tracks topic mastery (88% ring) & pgvector-indexed textbooks feeding live tutoring.",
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
                "MediaPipe runs 100% in browser WASM — webcam frames never leave the student's device.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "zn-vv-2",
              image: "/assets/projects/zentris/dashboard.webp",
              title: "Targeted Mastery Remediation Loop",
              calloutTag: "Spaced Review",
              calloutNote:
                "Surfaces weak rubric concepts back to the dashboard for 3-minute focused refreshers.",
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
              calloutTag: "0ms Entropy Math",
              calloutNote:
                "Deterministic Shannon-entropy scoring compares VU vs NUST SEECS without LLM guesses.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "zn-cr-2",
              image: "/assets/projects/zentris/career-budget.webp",
              title: "5-Year Financial Trajectory Chart",
              calloutTag: "Instant Recalc",
              calloutNote:
                "Models cumulative tuition, living costs & ROI with zero server round-trip latency.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "zn-cr-3",
              image: "/assets/projects/zentris/auth-glass.webp",
              title: "Persisted Decision Profiles",
              calloutTag: "Next.js 16.3",
              calloutNote:
                "Saves scenario snapshots per authenticated student across 21 App Router pages.",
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
          { value: "21", label: "Next.js 16 Pages" },
          { value: "13", label: "pgvector + RLS Tables" },
          { value: "0 KB", label: "Webcam Data Uploaded" },
          { value: "9", label: "ELKjs Diagram Grammars" },
          { value: "0ms", label: "Entropy Risk Engine" },
        ],
        sidebarSummary:
          "**Zentris** is my solo full-stack flagship built with Next.js 16, React 19, __Gemini Live PCM16__, ELKjs, MediaPipe WASM, and Supabase pgvector — unifying visual STEM tutoring, *privacy-first proctored exams*, and deterministic career modeling.",
        challenge: [
          "Text-only AI chatbots break down on real STEM studying. Ask a chat model to explain star network topologies or ATP synthase and you receive a **wall of prose** rather than a *live teacher sketching on a board*. Conversely, automated oral exam tools typically stream webcam video to cloud GPUs — raising privacy concerns and prohibitive hosting bills.",
          "Meanwhile, students making major university and financial decisions get vague, hallucinated advice from generic AI prompts rather than **grounded, transparent risk models** they can stress-test.",
        ],
        goals: [
          "Draw structured technical diagrams on a live canvas in exact lockstep with spoken __Gemini Live PCM16 voice__ — without blocking speech latency.",
          "Run real-time oral exam gaze and integrity proctoring ==100% locally in WASM== so zero bytes of student video ever touch a server.",
          "Ground degree and 5-year budget comparisons in **deterministic math** rather than LLM guesswork.",
          "Isolate every student's textbooks, __pgvector embeddings__, and transcripts behind ==13 RLS tables==.",
        ],
        approach: [
          "In **Forge Studio**, we decoupled voice generation from diagram rendering via a lightweight ==<35-token Director== and a custom __24-token StreamingCueMatcher__. As Dr. Aris explains a concept aloud, deterministic cue tokens trigger a **9-grammar ELKjs layout compiler** so nodes, ports, and edges *appear on beat mid-sentence*.",
          "In **Viva Studio**, __MediaPipe computer-vision__ runs entirely inside client WebAssembly, emitting lightweight integrity timestamps alongside spoken transcripts scored against structured rubrics. Finally, **Career Guide** computes an 8-factor *Shannon-entropy risk matrix* and 5-year tuition trajectory in ==0ms client-side==.",
        ],
        approachFigure: {
          image: "/assets/projects/zentris/forge-whiteboard.webp",
          title: "Forge Studio — Synchronized Voice & ELKjs Star Topology",
          tag: "Voice ↔ Canvas Sync",
          caption:
            "Gemini Live PCM16 audio streams alongside a live ELKjs whiteboard compiled mid-sentence via a 24-token cue matcher.",
        },
        architectureIntro:
          "Every subsystem was designed to keep inference latency *imperceptible* and recurring infrastructure costs near ==$0 GPU cost== while preserving strict database isolation.",
        decisionsIntro:
          "Three core engineering decisions kept **Zentris** fast, private, and economically viable to operate solo.",
        decisionsFigure: {
          image: "/assets/projects/zentris/career-risk.webp",
          title: "Career Guide — 8-Factor University Risk Comparison",
          tag: "Deterministic Modeling",
          caption:
            "Shannon-entropy risk scoring comparing VU and NUST SEECS across tuition, curriculum depth, and employability in 0ms.",
        },
        resultsIntro:
          "Building **Zentris** end-to-end proved how multimodal AI UX, __edge WASM privacy__, and *PostgreSQL discipline* fit together cleanly:",
        results: [
          "Achieved synchronized voice-to-diagram tutoring across ==9 ELKjs grammars== without delaying __Gemini Live PCM16__ audio playback.",
          "Reduced oral exam video bandwidth and server GPU proctoring costs to ==0 KB / $0== by executing **MediaPipe in browser WASM**.",
          "Secured ==21 Next.js 16 pages== and ==13 pgvector tables== under strict per-student __Row-Level Security__ policies.",
          "Delivered instant ==0ms risk modeling== and 5-year financial trajectory comparisons free of *LLM numerical hallucinations*.",
        ],
      },
      specTable: [
        {
          layer: "Application Core",
          technology: "Next.js 16.3.6 · React 19 · TypeScript · Tailwind v4",
          purpose:
            "==21 App Router pages== engineered solo end-to-end as *personal flagship*",
        },
        {
          layer: "Voice ↔ Whiteboard",
          technology:
            "Gemini Live PCM16 · 24-Tok CueMatcher · ELKjs (9 grammars)",
          purpose:
            "Non-blocking ==<35-token Director== synchronized to live __automated STEM diagrams__",
        },
        {
          layer: "Edge Integrity CV",
          technology: "MediaPipe Face/Gaze Tracking (100% Browser WASM)",
          purpose:
            "Proctored oral defense scoring with ==0 KB uploaded== & ==$0 GPU cost==",
        },
        {
          layer: "Database & Modeling",
          technology:
            "Supabase PostgreSQL · 13 pgvector + RLS Tables · Entropy Engine",
          purpose:
            "__Tenant-isolated RAG__ study books, rubric persistence & ==0ms risk simulation==",
        },
      ],
      summary:
        "Solo-architected multimodal AI learning platform uniting a live Gemini PCM16 voice tutor synchronized with an ELKjs whiteboard compiler, privacy-first browser WASM proctored oral exams, and a deterministic career risk engine backed by 13 pgvector/RLS Supabase tables.",
      problem:
        "Standard chat-box AI tutors fail for visual STEM concepts and academic integrity: text walls don't draw diagrams in sync with voice explanations, server-side webcam proctoring destroys privacy and bandwidth, and career guidance tools hallucinate ungrounded numbers.",
      solution:
        "Designed a non-blocking <35-token voice Director piped through a 24-token StreamingCueMatcher that triggers deterministic ELKjs 9-grammar whiteboard layouts as the tutor speaks, ran MediaPipe gaze/face tracking 100% client-side in WASM (0 KB video uploaded), and built a deterministic 0ms Shannon-entropy career & budget simulator.",
      highlights: [
        "Synchronized Gemini Live PCM16 bidirectional voice with a 9-grammar ELKjs whiteboard compiler via a custom 24-token StreamingCueMatcher (<35-token non-blocking Director)",
        "Ran real-time oral exam gaze & integrity proctoring 100% in browser WASM (MediaPipe) — 0 KB of student webcam video ever leaves the device",
        "Engineered 13 Supabase PostgreSQL + pgvector tables with strict Row-Level Security alongside a deterministic 0ms Shannon-entropy university & 5-year budget simulator",
      ],
      metrics: [
        { label: "Full-Stack Core", value: "21 Pages · 13 pgvector" },
        { label: "WASM Privacy", value: "0 KB Video Upload" },
        { label: "Voice ↔ Diagram", value: "24-Tok Cue Sync" },
      ],
      surfaces: [
        {
          id: "forge",
          label: "Forge Studio (Voice + Board)",
          summary:
            "Real-time Dr. Aris PCM16 voice tutor drawing synchronized network topologies, flowcharts, and STEM diagrams on an ELKjs canvas.",
        },
        {
          id: "viva",
          label: "Viva Studio (WASM Exam)",
          summary:
            "Socratic oral defense suite with 100% client-side MediaPipe proctoring and full spoken-transcript rubric diagnostics.",
        },
        {
          id: "career",
          label: "Career Guide (Risk Engine)",
          summary:
            "Deterministic 0ms Shannon-entropy university risk matrix (VU vs NUST SEECS) and 5-year financial trajectory modeling.",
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
            "Gemini Live PCM16 voice streaming synchronized via a 24-token StreamingCueMatcher to compile and animate ELKjs technical diagrams mid-sentence.",
        },
        {
          id: "zentris-s2",
          surfaceId: "career",
          tag: "Career Guide · Risk Matrix",
          title: "8-Factor University & Career Risk Comparison",
          image: "/assets/projects/zentris/career-risk.webp",
          caption:
            "Deterministic 0ms Shannon-entropy risk modeling comparing degree pathways across tuition burden, employability, and curriculum depth.",
        },
        {
          id: "zentris-s3",
          surfaceId: "forge",
          tag: "Core · Learning Hub",
          title: "Student Mastery Dashboard & Book Ingestion",
          image: "/assets/projects/zentris/dashboard.webp",
          caption:
            "Tracks topic mastery (88% ring), study streaks, and pgvector-indexed study books feeding both Forge Studio and Viva exams.",
        },
        {
          id: "zentris-s4",
          surfaceId: "career",
          tag: "Career Guide · Financials",
          title: "5-Year Financial & Budget Trajectory Chart",
          image: "/assets/projects/zentris/career-budget.webp",
          caption:
            "Interactive area chart modeling cumulative tuition, living costs, and projected ROI with instant zero-latency recalculation.",
        },
        {
          id: "zentris-s5",
          surfaceId: "viva",
          tag: "Viva Studio · Rubric Report",
          title: "Spoken-Transcript Oral Defense Diagnostic Report",
          image: "/assets/projects/zentris/viva-rubric-tall.webp",
          caption:
            "Full post-exam rubric scoring conceptual accuracy, spoken clarity, and browser-WASM proctoring integrity without uploading webcam streams.",
        },
        {
          id: "zentris-s6",
          surfaceId: "forge",
          tag: "Auth · Obsidian Glass",
          title: "Iridescent Dark-Glass Authentication Surface",
          image: "/assets/projects/zentris/auth-glass.webp",
          caption:
            "Supabase Auth gateway with strict Row-Level Security isolating every student's pgvector book chunks and exam transcripts.",
        },
      ],
      storyChapters: [
        {
          id: "zentris-c1",
          tag: "Voice ↔ Canvas Sync",
          title: "Drawing live diagrams in exact lockstep with spoken voice",
          body: "Rather than waiting for a full LLM response before rendering a chart, Forge Studio pipes Gemini Live PCM16 transcripts through a 24-token StreamingCueMatcher that triggers deterministic ELKjs layouts mid-explanation.",
          image: "/assets/projects/zentris/forge-whiteboard.webp",
        },
        {
          id: "zentris-c2",
          tag: "Edge Privacy · WASM",
          title: "Proctored oral defense with 0 KB of webcam data uploaded",
          body: "Viva Studio executes MediaPipe computer-vision gaze tracking entirely inside browser WebAssembly, scoring spoken transcripts against structured rubrics and generating full diagnostic breakdowns with zero video bandwidth cost.",
          image: "/assets/projects/zentris/viva-rubric-tall.webp",
          isTallScroll: true,
        },
        {
          id: "zentris-c3",
          tag: "Deterministic Modeling",
          title:
            "Grounding student career & budget trade-offs in math, not hype",
          body: "Career Guide combines an 8-factor university risk matrix with 5-year budget trajectories calculated deterministically in 0ms on the client so students can stress-test real financial decisions.",
          image: "/assets/projects/zentris/career-risk.webp",
        },
      ],
      tradeOffs: [
        {
          title: "24-Token StreamingCueMatcher",
          decision:
            "Decoupled a lightweight ==<35-token Director== from the **9-grammar ELKjs compiler** using deterministic __cue tokens__.",
          impact:
            "Diagrams *appear on-beat* while the tutor speaks without blocking audio synthesis latency.",
        },
        {
          title: "100% Browser WASM Proctoring",
          decision:
            "Ran __MediaPipe face/gaze inference__ in client WebAssembly instead of streaming WebRTC/HLS video to a backend GPU.",
          impact:
            "==0 KB webcam upload==, instant privacy compliance, and ==$0 GPU cost==.",
        },
        {
          title: "pgvector + RLS Multi-Table Isolation",
          decision:
            "Enforced PostgreSQL __Row-Level Security__ across all ==13 Supabase tables== (books, embeddings, rubrics, sessions).",
          impact:
            "Student study material and exam evaluations remain strictly *tenant-isolated* at the database layer.",
        },
      ],
      architectureNodes: [
        {
          id: "next",
          label: "Next.js 16 App",
          sublabel: "21 Pages · React 19",
          column: 0,
          row: 0,
        },
        {
          id: "wasm",
          label: "MediaPipe WASM",
          sublabel: "0 KB Video · Local CV",
          column: 0,
          row: 1,
        },
        {
          id: "gemini",
          label: "Gemini Live PCM16",
          sublabel: "CueMatcher + ELKjs",
          column: 1,
          row: 0,
        },
        {
          id: "entropy",
          label: "Career Risk Engine",
          sublabel: "0ms Shannon Entropy",
          column: 1,
          row: 1,
        },
        {
          id: "supabase",
          label: "Supabase Postgres",
          sublabel: "13 pgvector + RLS Tables",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "next", to: "gemini", label: "PCM16 Stream" },
        { from: "wasm", to: "next", label: "Integrity Events" },
        { from: "gemini", to: "supabase", label: "RAG + Rubrics" },
        { from: "entropy", to: "supabase", label: "Persist Plans" },
      ],
      showcaseCards: [
        {
          title: "Forge Studio — Voice & ELKjs Whiteboard",
          caption:
            "Real-time voice tutoring synchronized with deterministic network & STEM diagrams.",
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
    role: "Lead Frontend & Full-Stack Engineer",
    year: "2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/autonexa/hero-valuation.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://camp-amber.vercel.app",
    githubUrl: "https://github.com/MuhammmadAwais",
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
          "Canada's 24-hour sealed-bid wholesale vehicle exchange uniting a luxury editorial consumer VIN appraisal experience with a 3-portal B2B platform (Seller Telemetry, OMVIC Dealer Floor, Compliance Moderation Admin).",
          "Engineered across 36 bilingual EN/FR pages, 57 Next.js API routes, 23 PostGIS + RLS Supabase tables, atomic FOR UPDATE Postgres RPCs (submit_dealer_bid in bigint CAD cents), AAL2 TOTP MFA, 115 Canadian postal centroids, and a Quebec Law-25 erasure-safe SHA-256 chained audit log.",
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
              calloutTag: "115 Postal FSAs",
              calloutNote:
                "Validates 17-char VINs & matches Canadian dealers in <20ms via PostGIS centroids.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "an-cn-2",
              image: "/assets/projects/autonexa/trust-matrix.webp",
              title: "Competitive Sealed-Bid Trust Matrix",
              calloutTag: "Conversion UX",
              calloutNote:
                "Warm editorial proof contrasting 24h competitive bidding against dealer haggling.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "an-cn-3",
              image: "/assets/projects/autonexa/about-metrics.webp",
              title: "Dual-Hub Platform Volume Proof",
              calloutTag: "36 EN/FR Pages",
              calloutNote:
                "Clearly routes private sellers & OMVIC wholesale dealers across bilingual funnels.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "seller",
          label: "Seller Telemetry",
          subtitle: "Atomic sealed bids in CAD cents",
          lineOne: "Sealed",
          lineTwo: "Bids",
          slides: [
            {
              id: "an-sl-1",
              image: "/assets/projects/autonexa/seller-dashboard.webp",
              title: "Seller Offer Telemetry ($36,500 CAD)",
              calloutTag: "FOR UPDATE RPC",
              calloutNote:
                "submit_dealer_bid locks auction rows atomically & stores exact integer bigint CAD cents.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "an-sl-2",
              image: "/assets/projects/autonexa/auth-split.webp",
              title: "Role-Aware BID · WIN · DRIVE Gateway",
              calloutTag: "AAL2 TOTP MFA",
              calloutNote:
                "Enforces multi-factor auth for verified OMVIC dealer floors & moderation staff.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "an-sl-3",
              image: "/assets/projects/autonexa/trust-matrix.webp",
              title: "Transparent Offer Comparison",
              calloutTag: "Zero Haggling",
              calloutNote:
                "Surfaces verified competing dealer offers clearly before the 24-hour window closes.",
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
                "Erasure-safe SHA-256 hash chain preserves compliance integrity even after PII deletion.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "an-cm-2",
              image: "/assets/projects/autonexa/seller-dashboard.webp",
              title: "OMVIC Verified Telemetry Pipeline",
              calloutTag: "57 API Routes",
              calloutNote:
                "Zod-validated Next.js BFF routes enforce strict role isolation across 23 RLS tables.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "an-cm-3",
              image: "/assets/projects/autonexa/auth-split.webp",
              title: "Privileged Access Enforcement",
              calloutTag: "23 RLS Tables",
              calloutNote:
                "Zero client trust — every dealer bid & admin action verifies AAL2 claims server-side.",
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
          { value: "115", label: "Canadian Postal FSAs" },
          { value: "AAL2", label: "TOTP MFA Security" },
        ],
        sidebarSummary:
          "**AutoNexa** is a bilingual (EN/FR) Canadian wholesale vehicle exchange connecting sellers with OMVIC-verified dealerships via 24-hour sealed auctions, backed by ==57 API routes==, __PostGIS matching__, and *atomic FOR UPDATE RPCs*.",
        challenge: [
          "Private vehicle owners dread dealership haggling and opaque trade-in quotes, while wholesale dealers need verified VIN dossiers and trustworthy auction windows. Building a real financial marketplace for ==$30,000+ transactions== introduces **far harder engineering constraints** than a typical web app.",
          "Concurrent final-second bids can corrupt auction state in naive read-modify-write handlers; floating-point dollars introduce rounding drift; and __Quebec's Law-25 right-to-erasure__ directly conflicts with *immutable financial audit logs* unless PII is cleanly decoupled.",
        ],
        goals: [
          "Pair a calm, luxury bilingual (EN/FR) consumer VIN appraisal flow with dense dark-mode **Seller, Dealer, and Admin portals**.",
          "Eliminate concurrent bid race conditions and currency drift at the __database transaction layer__.",
          "Match regional Canadian dealers cleanly without recurring third-party geocoding fees.",
          "Enforce ==AAL2 TOTP MFA== for privileged roles alongside a tamper-evident, erasure-safe __Law-25 audit trail__.",
        ],
        approach: [
          "We moved auction bid submission entirely into an **atomic PostgreSQL RPC** (__submit_dealer_bid__) using **FOR UPDATE row locking** and integer ==bigint CAD cents==. Every bid validates auction status, dealer verification, and lock ownership inside *one serialized transaction*.",
          "Across ==57 Zod-validated API routes== and ==23 RLS tables==, we indexed **115 Canadian FSA centroids** directly in __PostGIS__ for ==sub-20ms matching==, and decoupled personal identifiers from a **SHA-256 hash-chained audit table** so erasure requests *never break cryptographic verification*.",
        ],
        approachFigure: {
          image: "/assets/projects/autonexa/hero-valuation.webp",
          title: "Twilight Consumer Appraisal Funnel",
          tag: "Consumer Experience",
          caption:
            "Warm luxury editorial entry validating 17-character VINs and Canadian postal codes against PostGIS dealer coverage.",
        },
        architectureIntro:
          "Three bilingual portals sit cleanly atop ==57 BFF routes==, __PostGIS spatial queries__, atomic SQL RPCs, and *AAL2 multi-factor authentication*.",
        decisionsIntro:
          "Every backend choice prioritized **financial correctness**, zero variable map cost, and *Canadian regulatory compliance*.",
        decisionsFigure: {
          image: "/assets/projects/autonexa/admin-moderation.webp",
          title: "Compliance Administration & Dossier Moderation Queue",
          tag: "B2B Operations",
          caption:
            "Moderators inspect VIN histories, seller photography, and OMVIC credentials prior to releasing a listing to the 24-hour floor.",
        },
        resultsIntro:
          "**AutoNexa** stands as a full-system proof of bridging high-trust consumer UX with *strict transactional database engineering*:",
        results: [
          "Shipped ==36 bilingual pages==, ==57 API routes==, and **23 PostGIS + RLS tables** serving Seller, Dealer, and Admin roles.",
          "Eliminated auction race conditions and currency drift with atomic __FOR UPDATE sealed-bid RPCs__ storing exact **bigint CAD cents**.",
          "Replaced per-request geocoding APIs with ==115 PostGIS centroids== achieving ==sub-20ms matching== at *$0 variable cost*.",
          "Achieved __Quebec Law-25 erasure__ compatibility alongside tamper-evident **SHA-256 hash-chained audit logs** and ==AAL2 TOTP MFA==.",
        ],
      },
      specTable: [
        {
          layer: "Frontend & i18n",
          technology: "Next.js 16.3.5 · TypeScript · 36 EN/FR Pages",
          purpose:
            "Warm consumer VIN appraisal paired with dark **Seller, Dealer & Compliance** portals",
        },
        {
          layer: "BFF API Surface",
          technology: "57 Next.js API Routes · Zod · AAL2 TOTP MFA",
          purpose:
            "Role-gated dealer onboarding, dossier moderation & __auction lifecycle guards__",
        },
        {
          layer: "Auction Integrity",
          technology:
            "Postgres FOR UPDATE RPC (submit_dealer_bid) · bigint CAD",
          purpose:
            "Eliminates *final-second bid race conditions* & ==floating-point drift==",
        },
        {
          layer: "Geo & Regulatory",
          technology: "23 PostGIS/RLS Tables · 115 FSAs · Law-25 SHA-256 Chain",
          purpose:
            "==Sub-20ms dealer matching== & erasure-safe __immutable audit trail__",
        },
      ],
      summary:
        "Full-stack bilingual (EN/FR) Canadian wholesale vehicle exchange pairing a warm luxury consumer valuation funnel with a high-integrity 3-portal B2B backend: 57 API routes, 23 PostGIS/RLS tables, atomic FOR UPDATE sealed-bid RPCs, and Law-25 compliance.",
      problem:
        "Sealed-bid automotive auctions suffer from concurrent bid race conditions, floating-point currency rounding bugs, weak dealer verification, and Quebec Law-25 privacy obligations that conflict with immutable financial audit logs.",
      solution:
        "Moved bid submission into an atomic PostgreSQL FOR UPDATE RPC (`submit_dealer_bid`) storing all currency in integer `bigint` CAD cents, enforced AAL2 TOTP MFA + OMVIC dealer gating across 23 PostGIS/RLS tables, mapped 115 Canadian postal centroids, and built an erasure-safe SHA-256 hash-chained audit trail.",
      highlights: [
        "Eliminated concurrent auction race conditions and currency drift via an atomic PostgreSQL FOR UPDATE RPC (`submit_dealer_bid`) storing prices in integer `bigint` CAD cents",
        "Engineered 36 bilingual (EN/FR) pages, 57 API routes, and 23 PostGIS + Row-Level Security tables serving Seller, OMVIC Dealer, and Compliance Admin portals",
        "Hardened governance with AAL2 TOTP MFA, 115 Canadian postal centroid lookups, and a Quebec Law-25 erasure-safe SHA-256 chained audit log",
      ],
      metrics: [
        { label: "Backend & Data", value: "57 APIs · 23 Tables" },
        { label: "Auction Integrity", value: "FOR UPDATE · bigint" },
        { label: "Compliance", value: "AAL2 MFA · Law-25" },
      ],
      surfaces: [
        {
          id: "consumer",
          label: "Consumer Valuation Funnel",
          summary:
            "Warm editorial consumer experience (EN/FR) with 17-character VIN / postal lookup, body-type filtering, and competitive trust comparisons.",
        },
        {
          id: "seller",
          label: "Seller Telemetry Portal",
          summary:
            "Real-time appraisal tracking ($36,500 CAD offers), OMVIC/Law-25 verification badges, and 24-hour sealed auction countdowns.",
        },
        {
          id: "admin",
          label: "Compliance & Moderation Admin",
          summary:
            "Dark high-density operations queue for inspecting vehicle dossiers, dealer credentials, and SHA-256 chained compliance logs.",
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
            "High-trust luxury automotive entry pairing instant VIN/Canadian postal-code validation with body-type quick selectors.",
        },
        {
          id: "autonexa-s2",
          surfaceId: "admin",
          tag: "Admin · Moderation Queue",
          title: "Compliance Dossier & Listing Moderation Queue",
          image: "/assets/projects/autonexa/admin-moderation.webp",
          caption:
            "B2B operations interface reviewing submitted vehicle dossiers, VIN histories, and OMVIC compliance flags prior to auction floor release.",
        },
        {
          id: "autonexa-s3",
          surfaceId: "seller",
          tag: "Seller · Telemetry",
          title: "Seller Dashboard & Sealed-Bid Offer Telemetry",
          image: "/assets/projects/autonexa/seller-dashboard.webp",
          caption:
            "Live offer summaries in exact CAD currency, auction status pills, and OMVIC/Law-25 verification indicators.",
        },
        {
          id: "autonexa-s4",
          surfaceId: "consumer",
          tag: "Consumer · Conversion",
          title: "Competitive Trust Matrix — Why Sealed Bids Win",
          image: "/assets/projects/autonexa/trust-matrix.webp",
          caption:
            "Warm editorial comparison framing AutoNexa's 24h competitive wholesale exchange against traditional dealership haggling.",
        },
        {
          id: "autonexa-s5",
          surfaceId: "consumer",
          tag: "Consumer · Metrics",
          title: "Dual-Hub Overview & Platform Volume Proof",
          image: "/assets/projects/autonexa/about-metrics.webp",
          caption:
            "Clear separation between Seller and Verified Dealer journeys supported by PostGIS regional coverage across Canada.",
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
          body: "Vehicle owners expect calm transparency when selling a $35,000+ asset, while wholesale dealers and moderators need dense scannable telemetry. AutoNexa bridges both worlds cleanly inside one bilingual Next.js 16 system.",
          image: "/assets/projects/autonexa/hero-valuation.webp",
        },
        {
          id: "autonexa-c2",
          tag: "Compliance & Moderation",
          title:
            "Auditable dossier review before any vehicle hits the bidding floor",
          body: "Moderators verify VIN disclosures, photos, and regional postal centroids in a dedicated dark queue backed by 23 Row-Level Security tables and a Law-25 erasure-safe SHA-256 hash chain.",
          image: "/assets/projects/autonexa/admin-moderation.webp",
        },
        {
          id: "autonexa-c3",
          tag: "Atomic Sealed Bidding",
          title: "Zero race conditions & exact integer CAD cents",
          body: "Dealer bids execute through a serialized PostgreSQL FOR UPDATE RPC (`submit_dealer_bid`) storing amounts as `bigint` cents — preventing double-spend races and floating-point drift during final-second auction spikes.",
          image: "/assets/projects/autonexa/seller-dashboard.webp",
        },
      ],
      tradeOffs: [
        {
          title: "PostgreSQL FOR UPDATE Sealed-Bid RPC",
          decision:
            "Executed bid validation, window checks, and lock acquisition inside an __atomic SQL RPC__ instead of read-modify-write API code.",
          impact:
            "Guaranteed *race-free sealed bids* and exact ==bigint CAD cents== under concurrent dealer load.",
        },
        {
          title: "Erasure-Safe SHA-256 Audit Chain",
          decision:
            "Separated PII from __hash-chained operational records__ so user deletion satisfies **Quebec Law-25** without breaking verification.",
          impact:
            "*Tamper-evident regulatory compliance* paired with clean right-to-erasure support.",
        },
        {
          title: "115 Postal Centroids + PostGIS",
          decision:
            "Indexed ==115 Canadian FSA centroids== directly in __PostGIS__ rather than paying per-request geocoding API fees.",
          impact:
            "==Sub-20ms matching== across Canada with ==$0 variable cost==.",
        },
      ],
      architectureNodes: [
        {
          id: "portals",
          label: "3 Bilingual Portals",
          sublabel: "36 EN/FR Pages · Next 16",
          column: 0,
          row: 0,
        },
        {
          id: "mfa",
          label: "AAL2 TOTP MFA",
          sublabel: "OMVIC Role Gating",
          column: 0,
          row: 1,
        },
        {
          id: "apis",
          label: "57 BFF API Routes",
          sublabel: "Zod · Compliance Guards",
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
          sublabel: "23 Tables · SHA-256 Chain",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "portals", to: "apis", label: "EN / FR" },
        { from: "mfa", to: "apis", label: "AAL2 Token" },
        { from: "apis", to: "pg", label: "PostGIS Geo" },
        { from: "rpc", to: "pg", label: "Row Lock" },
      ],
      showcaseCards: [
        {
          title: "Consumer VIN Valuation Funnel",
          caption:
            "Instant 17-character VIN & Canadian postal appraisal with warm editorial art direction.",
          image: "/assets/projects/autonexa/hero-valuation.webp",
        },
        {
          title: "Compliance Moderation Queue",
          caption:
            "B2B listing verification backed by 23 RLS tables and Law-25 audit chaining.",
          image: "/assets/projects/autonexa/admin-moderation.webp",
        },
      ],
    },
  },
  {
    id: "conversion-motion-lab",
    slug: "conversion-motion-lab",
    name: "Conversion & Motion Lab — Selected Client Builds",
    shortName: "Motion Lab",
    tagline:
      "Curated anthology of editorial & B2B conversion builds: DB10 (Dennis Bergkamp), Nexar Dispatch, Lotessa & Mr. Dentist",
    role: "Lead Frontend & Motion Engineer",
    year: "2025–2026",
    icon: "/assets/apps/folder.png",
    posterImage: "/assets/projects/conversion-motion-lab/db10-journey.webp",
    microLoopUrl: null,
    walkthroughUrl: null,
    walkthroughCaptionsUrl: null,
    liveUrl: "https://www.nexardispatch.com",
    githubUrl: "https://github.com/MuhammmadAwais",
    stack: [
      "React 19",
      "Next.js",
      "GSAP ScrollTrigger",
      "GSAP MotionPath",
      "Lenis Ticker Sync",
      "Framer Motion",
      "Supabase Telemetry",
      "Tailwind CSS v4",
    ],
    files: [
      {
        id: "lab-tldr",
        name: "TLDR.txt",
        icon: "/assets/apps/txt.png",
        fileType: "txt",
        paragraphs: [
          "A curated anthology of four shipped commercial & editorial web experiences proving UI/UX conversion psychology, 60fps GSAP/Lenis choreography, and lightweight backend pipelines.",
          "Includes: DB10 (Dennis Bergkamp interactive tribute with Lenis-in-GSAP-ticker sync), Nexar Dispatch (400vh GSAP MotionPath freight showcase + R3F Contact Desk), Lotessa (UK GLP-1 healthtech with zero-cookie Supabase UUID telemetry + Recharts CMS), and Mr. Dentist (luxury dental conversion funnel).",
        ],
      },
      {
        id: "lab-db10",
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
          subtitle: "60fps archival sports editorial",
          lineOne: "The",
          lineTwo: "Iceman",
          slides: [
            {
              id: "lb-db-1",
              image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
              title: "Sticky Career Journey Split",
              calloutTag: "Lenis + GSAP",
              calloutNote:
                "Slaving Lenis inside gsap.ticker (lagSmoothing 0) eliminated RAF scroll jitter.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-db-2",
              image: "/assets/projects/conversion-motion-lab/db10-artist.webp",
              title: "Minimalist Pitch Line-Art Canvas",
              calloutTag: "SVG Geometry",
              calloutNote:
                "Precision SVG Bézier masks respond cleanly without JS resize overhead or CLS.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "lb-db-3",
              image: "/assets/projects/conversion-motion-lab/db10-nav.webp",
              title: "Full-Bleed Arsenal Burgundy Nav",
              calloutTag: "EN · IT · FR UI",
              calloutNote:
                "Full-screen navigation modal with interactive hover art & language switcher UI.",
              desktopSlot: "bottom-left",
              calloutSide: "right",
            },
          ],
        },
        {
          id: "nexar",
          label: "Nexar Dispatch",
          subtitle: "400vh highway scroll storytelling",
          lineOne: "Nexar",
          lineTwo: "Freight",
          slides: [
            {
              id: "lb-nx-1",
              image: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
              title: "Obsidian Freight Operations Hero",
              calloutTag: "B2B Authority",
              calloutNote:
                "High-contrast obsidian + emerald positioning engineered for US carrier conversion.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-nx-2",
              image:
                "/assets/projects/conversion-motion-lab/nexar-highway.webp",
              title: "400vh Highway MotionPath Sequence",
              calloutTag: "GSAP MotionPath",
              calloutNote:
                "Scroll-scrubbed highway rail turns dry logistics copy into an interactive journey.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
            {
              id: "lb-nx-3",
              image:
                "/assets/projects/conversion-motion-lab/nexar-workflow-tall.webp",
              title: "4-Step Dispatch Lifecycle Blueprint",
              calloutTag: "R3F Contact Desk",
              calloutNote:
                "Guides owner-operators from onboarding to detention recovery, ending at a 3D desk.",
              desktopSlot: "mid-right",
              calloutSide: "left",
            },
          ],
        },
        {
          id: "lotessa",
          label: "Lotessa · UK Health",
          subtitle: "Clinical launch & zero-cookie telemetry",
          lineOne: "UK",
          lineTwo: "Health",
          slides: [
            {
              id: "lb-lt-1",
              image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
              title: "UK GLP-1 Clinical Aftercare Launch",
              calloutTag: "10 Supabase Tables",
              calloutNote:
                "94-file React + Supabase platform with Deno Resend Edge Function lead delivery.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-lt-2",
              image:
                "/assets/projects/conversion-motion-lab/lotessa-bento.webp",
              title: "6-Card Clinical Bento & Telemetry",
              calloutTag: "0-Cookie Analytics",
              calloutNote:
                "Custom UUID session events power an 11-tab Recharts CMS with zero third-party scripts.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
          ],
        },
        {
          id: "mrdentist",
          label: "Mr. Dentist",
          subtitle: "Hospitality-grade dental conversion",
          lineOne: "Nova",
          lineTwo: "Smile",
          slides: [
            {
              id: "lb-md-1",
              image:
                "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
              title: "Hospitality-Grade Clinical Hero",
              calloutTag: "Trust Hierarchy",
              calloutNote:
                "Replaces sterile dental clichés with warm editorial spacing & immediate booking CTAs.",
              desktopSlot: "center-left",
              calloutSide: "right",
            },
            {
              id: "lb-md-2",
              image:
                "/assets/projects/conversion-motion-lab/mrdentist-video.webp",
              title: "Inline Arch Video Storytelling",
              calloutTag: "GPU-Only Motion",
              calloutNote:
                "Masked editorial video framing maintains green Core Web Vitals on local search traffic.",
              desktopSlot: "top-right",
              calloutSide: "left",
            },
          ],
        },
      ],
      narrative: {
        heroHeadline:
          "Crafting 60fps editorial motion and high-conversion funnels across",
        heroItalic: "four industries",
        tags: [
          "GSAP ScrollTrigger",
          "Lenis Ticker",
          "Conversion UX",
          "Zero-Cookie Telemetry",
        ],
        stats: [
          { value: "4", label: "Shipped Client Builds" },
          { value: "60fps", label: "GPU-Only Motion" },
          { value: "400vh", label: "MotionPath Narrative" },
          { value: "10", label: "Lotessa PG Tables" },
          { value: "0", label: "Analytics Cookies" },
        ],
        sidebarSummary:
          "A curated anthology of ==four shipped builds== — **DB10**, **Nexar Dispatch**, **Lotessa**, and **Mr. Dentist** — built to pair *award-caliber motion craft* with measurable conversion.",
        challenge: [
          "Creative marketing sites frequently fail on one of two extremes: agency showcases that dazzle on a MacBook Pro while **dropping frames and hurting Core Web Vitals**; or safe SaaS templates that load fast but fail to *differentiate the brand* or measure real funnel engagement without heavy third-party trackers.",
          "Across **four distinct industries** — sports heritage, freight dispatch, regulated UK healthcare, and luxury cosmetic dentistry — each client needed an unmistakable visual voice without sacrificing speed, maintainability, or lead capture.",
        ],
        goals: [
          "Eliminate scroll-pin jitter by running __Lenis smooth scroll__ and **GSAP ScrollTrigger** inside one deterministic ticker loop.",
          "Keep every animation strictly on GPU-composited properties (__transform & opacity__) for near-zero CLS.",
          "Replace heavy third-party analytics bloat on **Lotessa** with a clean, ==zero-cookie UUID== Supabase telemetry pipeline.",
          "Tailor typography, pacing, and visual hierarchy to each buyer's *decision psychology* across four sectors.",
        ],
        approach: [
          "On **DB10** (the official Dennis Bergkamp archival tribute), we slaved Lenis directly inside __gsap.ticker__ with lagSmoothing(0), powering asymmetric sticky career splits, **SVG Bézier masks**, and skewed marquees at a ==locked 60fps==. On **Nexar Dispatch**, we replaced walls of freight copy with a scroll-scrubbed ==400vh MotionPath== highway culminating in an *R3F Contact Desk*.",
          "On **Lotessa** (94 files, ==11,063 LOC==), we engineered a __10-table Supabase backend__ with a Deno Resend Edge Function and lightweight UUID telemetry feeding an **11-tab Recharts CMS** — giving product owners live funnel insight with ==0 analytics cookies==. On **Mr. Dentist**, warm hospitality typography and *masked arch video framing* lifted trust from the very first viewport.",
        ],
        approachFigure: {
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
          title: "DB10 — Dennis Bergkamp Archival Sticky Journey",
          tag: "Editorial Choreography",
          caption:
            "Asymmetric magazine split combining Lenis-in-GSAP-ticker sync with precision SVG masking and near-zero CLS.",
        },
        architectureIntro:
          "Shared __GPU-only motion discipline__ and thin serverless lead/telemetry pipelines ensured every creative build shipped with *production engineering rigor* underneath.",
        decisionsIntro:
          "Three recurring frontend standards carried across **all four builds** to keep frame times and Core Web Vitals consistently green.",
        decisionsFigure: {
          image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
          title: "Lotessa — UK GLP-1 Aftercare Platform & Telemetry",
          tag: "Healthtech UX",
          caption:
            "Clinical launch platform backed by 10 Supabase tables, a Deno Resend Edge Function, and zero-cookie UUID funnel tracking.",
        },
        resultsIntro:
          "Treating *motion craft* and **conversion engineering** as one unified discipline delivered standout results across every sector:",
        results: [
          "Locked ==60fps scroll choreography== across DB10's sticky career splits and Nexar Dispatch's ==400vh MotionPath== highway with zero RAF conflict.",
          "Shipped a __10-table Supabase + Deno Resend__ platform and custom ==zero-cookie telemetry== CMS for Lotessa with zero third-party heatmap bloat.",
          "Kept hover tilts (__useMotionValue__) and scroll reveals strictly GPU-composited with ==0 unnecessary re-renders==.",
          "Demonstrated adaptable *visual art direction* across sports heritage, industrial logistics, clinical healthtech, and luxury local services.",
        ],
      },
      specTable: [
        {
          layer: "DB10 (Sports Editorial)",
          technology: "React 19 · GSAP 3.14 · Lenis Ticker Sync · SVG Masks",
          purpose:
            "==60fps archival tribute== with sticky career splits, __skew marquees__ & zero RAF conflict",
        },
        {
          layer: "Nexar Dispatch (B2B)",
          technology:
            "Next.js · GSAP MotionPathPlugin (400vh) · React Three Fiber",
          purpose:
            "Interactive freight storytelling, ==400vh highway== & *3D Contact Desk*",
        },
        {
          layer: "Lotessa (Healthtech)",
          technology:
            "React (11k LOC) · Supabase (10 tables) · Deno Resend · Recharts",
          purpose:
            "==Zero-cookie telemetry== & __11-tab analytics CMS__ replacing paid SaaS tools",
        },
        {
          layer: "Mr. Dentist (Local UX)",
          technology:
            "React · Tailwind CSS · Masked Arch Video · Framer Motion",
          purpose:
            "Warm *luxury clinical trust* hierarchy engineered to lift **cosmetic bookings**",
        },
      ],
      summary:
        "Four shipped commercial & editorial builds demonstrating UI/UX conversion psychology, hardware-accelerated 60fps GSAP/Lenis choreography, and zero-bloat Supabase telemetry across sports editorial, US freight logistics, UK healthtech, and luxury healthcare.",
      problem:
        "High-motion agency sites routinely sacrifice Core Web Vitals, layout stability, and conversion clarity — while standard marketing templates fail to build brand authority or measure real funnel drop-off without expensive third-party trackers.",
      solution:
        "Standardized strict GPU-only transform animations, slaved Lenis smooth scroll directly into `gsap.ticker` (`lagSmoothing(0)`) to eliminate RAF conflicts, engineered `400vh` SVG `MotionPath` storytelling, and built a zero-cookie Supabase UUID telemetry pipeline with a Deno Resend Edge Function for Lotessa.",
      highlights: [
        "DB10 (Dennis Bergkamp): Slaved Lenis to GSAP's ticker with ScrollTrigger sticky splits, SVG Bézier clip masks, and horizontal wheel-glide showcase modals",
        "Nexar Dispatch: Choreographed a 400vh GSAP MotionPathPlugin truck highway narrative, interactive sticky steps, and an R3F 3D Contact Desk",
        "Lotessa & Mr. Dentist: Built a 10-table Supabase + Deno Resend Edge Function platform with zero-cookie UUID interaction telemetry (11-tab Recharts CMS) and luxury clinical video funnels",
      ],
      metrics: [
        { label: "Shipped Builds", value: "4 Industries" },
        { label: "Motion Pipeline", value: "60fps GPU-Only" },
        { label: "Lotessa Stack", value: "10 Tables · 0 Cookies" },
      ],
      surfaces: [
        {
          id: "db10",
          label: "DB10 (Dennis Bergkamp)",
          summary:
            "Archival sports editorial tribute featuring Lenis-in-GSAP-ticker sync, sticky career splits, pitch line-art sections, and a full-bleed burgundy navigation modal.",
        },
        {
          id: "nexar",
          label: "Nexar Dispatch",
          summary:
            "Dark obsidian + emerald US freight dispatch platform with a 400vh GSAP MotionPath highway journey and high-conversion carrier onboarding.",
        },
        {
          id: "lotessa",
          label: "Lotessa (UK GLP-1)",
          summary:
            "94-file React + Supabase pre-launch healthcare platform with zero-cookie UUID telemetry, Deno Resend Edge Function, and 11-tab Recharts CMS.",
        },
        {
          id: "mrdentist",
          label: "Mr. Dentist (NovaSmile)",
          summary:
            "Luxury cosmetic & implant dentistry conversion experience in San Antonio featuring warm editorial restraint and inline arch video storytelling.",
        },
      ],
      gallerySlides: [
        {
          id: "lab-s1",
          surfaceId: "db10",
          tag: "DB10 · Editorial Split",
          title: "Dennis Bergkamp — Sticky Journey Choreography",
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
          caption:
            "Asymmetric magazine split pairing Lenis smooth scrolling slaved to GSAP's ticker with archival photography and zero layout shift.",
        },
        {
          id: "lab-s2",
          surfaceId: "db10",
          tag: "DB10 · Pitch Art",
          title: "Minimalist Football Pitch Line-Art Canvas",
          image: "/assets/projects/conversion-motion-lab/db10-artist.webp",
          caption:
            "Precision geometric pitch SVG overlays and restrained typography celebrating Bergkamp's craft without visual noise.",
        },
        {
          id: "lab-s3",
          surfaceId: "db10",
          tag: "DB10 · Navigation",
          title: "Full-Bleed Arsenal Burgundy Navigation Modal",
          image: "/assets/projects/conversion-motion-lab/db10-nav.webp",
          caption:
            "Dramatic full-screen overlay menu with interactive hover imagery and EN/IT/FR language-switcher UI.",
        },
        {
          id: "lab-s4",
          surfaceId: "nexar",
          tag: "Nexar Dispatch · Hero",
          title: "Obsidian Freight Operations Hero & Carrier CTA",
          image: "/assets/projects/conversion-motion-lab/nexar-hero.webp",
          caption:
            "Authority-first B2B positioning designed to convert owner-operators into long-term dispatch contracts.",
        },
        {
          id: "lab-s5",
          surfaceId: "nexar",
          tag: "Nexar Dispatch · MotionPath",
          title: "400vh Top-Down Highway MotionPath Narrative",
          image: "/assets/projects/conversion-motion-lab/nexar-highway.webp",
          caption:
            "Scroll-scrubbed GSAP MotionPathPlugin sequence guiding carriers visually along the dispatch-to-payout highway.",
        },
        {
          id: "lab-s6",
          surfaceId: "nexar",
          tag: "Nexar Dispatch · Full Flow",
          title: "4-Step Dispatch Lifecycle Scroll Section",
          image:
            "/assets/projects/conversion-motion-lab/nexar-workflow-tall.webp",
          caption:
            "Tall vertical process blueprint translating load negotiation, compliance paperwork, and detention recovery into clear steps.",
        },
        {
          id: "lab-s7",
          surfaceId: "lotessa",
          tag: "Lotessa · UK Healthtech",
          title: "GLP-1 Clinical Aftercare Launch Hero",
          image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
          caption:
            "Calm clinical trust paired with dual iPhone dosage titration & weight progress mockups backed by 10 Supabase tables.",
        },
        {
          id: "lab-s8",
          surfaceId: "lotessa",
          tag: "Lotessa · Bento & Telemetry",
          title: "6-Card Clinical Library Bento & Zero-Cookie Analytics",
          image: "/assets/projects/conversion-motion-lab/lotessa-bento.webp",
          caption:
            "Framer Motion useMotionValue 3D card interactions paired with custom UUID session telemetry replacing third-party heatmap scripts.",
        },
        {
          id: "lab-s9",
          surfaceId: "mrdentist",
          tag: "Mr. Dentist · Hero",
          title: "Luxury Cosmetic & Implant Dentistry Hero",
          image: "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
          caption:
            "Hospitality-inspired clinical typography and immediate appointment booking hierarchy reducing patient anxiety.",
        },
        {
          id: "lab-s10",
          surfaceId: "mrdentist",
          tag: "Mr. Dentist · Storytelling",
          title: "Inline Arch Video & Trust Architecture",
          image: "/assets/projects/conversion-motion-lab/mrdentist-video.webp",
          caption:
            "Masked editorial video framing and clean service architecture engineered for local search conversion.",
        },
      ],
      storyChapters: [
        {
          id: "lab-c1",
          tag: "DB10 · Editorial Motion",
          title:
            "Slaving Lenis to GSAP's ticker for 60fps magazine choreography",
          body: "Running Lenis and GSAP ScrollTrigger on separate RAF loops causes visible scroll jitter. On DB10, driving Lenis directly inside `gsap.ticker` with `lagSmoothing(0)` locked sticky splits, SVG Bézier masks, and skewed marquees to a silky 60fps.",
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
        },
        {
          id: "lab-c2",
          tag: "Nexar Dispatch · Scroll Story",
          title:
            "Turning dry freight logistics into a 400vh interactive journey",
          body: "B2B trucking websites usually drown visitors in bullet points. Nexar Dispatch uses a scroll-scrubbed GSAP MotionPath highway and a 4-step visual timeline so owner-operators grasp the full value proposition in one scroll.",
          image:
            "/assets/projects/conversion-motion-lab/nexar-workflow-tall.webp",
          isTallScroll: true,
        },
        {
          id: "lab-c3",
          tag: "Lotessa · Telemetry + UX",
          title: "Zero-cookie interaction telemetry with zero performance tax",
          body: "Built across 94 files (11,063 LOC) and 10 Supabase tables, Lotessa captures real button and section engagement via lightweight UUID session telemetry and a Deno Resend Edge Function — powering an 11-tab Recharts CMS without heavy third-party trackers.",
          image: "/assets/projects/conversion-motion-lab/lotessa-hero.webp",
        },
        {
          id: "lab-c4",
          tag: "Mr. Dentist · Conversion",
          title:
            "Hospitality-grade clinical UX that builds instant patient trust",
          body: "Replacing sterile medical clichés with warm editorial spacing, masked arch video framing, and crisp booking hierarchy lifted perceived practice authority from the first screen.",
          image: "/assets/projects/conversion-motion-lab/mrdentist-hero.webp",
        },
      ],
      tradeOffs: [
        {
          title: "Single RAF Loop (Lenis + gsap.ticker)",
          decision:
            "Removed independent requestAnimationFrame loops and synchronized Lenis inside __gsap.ticker__ with **ScrollTrigger.update()**.",
          impact:
            "Eliminated *pin-jump artifacts* across desktop trackpads and high-refresh monitors.",
        },
        {
          title: "Zero-Cookie UUID Telemetry (Lotessa)",
          decision:
            "Streamed batched interaction events directly to __Supabase PostgreSQL__ instead of embedding heavy third-party session-replay scripts.",
          impact:
            "Kept **Core Web Vitals green** while giving product owners live funnel charts in Recharts.",
        },
        {
          title: "GPU-Only Transform Animations",
          decision:
            "Restricted scroll reveals, card tilts (__useMotionValue__), and MotionPath scenes strictly to **transform and opacity**.",
          impact:
            "==Near-zero CLS== and ==0 React re-renders== during pointer hover tilts.",
        },
      ],
      architectureNodes: [
        {
          id: "gsap",
          label: "GSAP + Lenis Core",
          sublabel: "Single Ticker · GPU Only",
          column: 0,
          row: 0,
        },
        {
          id: "motion",
          label: "Motion & R3F Scenes",
          sublabel: "useMotionValue · 0 Re-Render",
          column: 0,
          row: 1,
        },
        {
          id: "telemetry",
          label: "UUID Telemetry Pipe",
          sublabel: "Zero-Cookie Funnel Events",
          column: 1,
          row: 0,
        },
        {
          id: "edge",
          label: "Deno Edge & Brevo",
          sublabel: "Lead Capture & Resend",
          column: 1,
          row: 1,
        },
        {
          id: "cms",
          label: "Supabase + Recharts",
          sublabel: "10 Tables · 11-Tab CMS",
          column: 2,
          row: 0,
        },
      ],
      architectureEdges: [
        { from: "gsap", to: "telemetry", label: "Scroll Depth" },
        { from: "motion", to: "edge", label: "Form Leads" },
        { from: "telemetry", to: "cms", label: "Batch Insert" },
        { from: "edge", to: "cms", label: "Audit & Mail" },
      ],
      showcaseCards: [
        {
          title: "DB10 — Dennis Bergkamp Tribute",
          caption:
            "Lenis-in-GSAP-ticker editorial choreography with sticky splits and pitch line-art.",
          image: "/assets/projects/conversion-motion-lab/db10-journey.webp",
        },
        {
          title: "Nexar Dispatch — 400vh MotionPath",
          caption:
            "Dark logistics conversion site with scroll-scrubbed highway storytelling.",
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
    category: "Frontend",
    items: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS v4"],
  },
  {
    category: "Motion & 3D",
    items: ["Motion", "GSAP ScrollTrigger", "Lenis", "React Three Fiber"],
  },
  {
    category: "AI & Full-Stack",
    items: ["Vercel AI SDK", "Gemini Live", "Node.js", "Zod", "WebSockets"],
  },
  {
    category: "Data & Cloud",
    items: ["Supabase", "PostgreSQL / PostGIS", "Firebase", "Vercel"],
  },
  {
    category: "Craft & Tooling",
    items: ["Redux Toolkit", "RTK Query", "Figma", "Git"],
  },
] as const satisfies readonly TechStackGroup[];

export const BLOG_POSTS = [
  {
    id: "blog-1",
    date: "Dec 2026",
    title:
      "Streaming 6 Concurrent LLM Lanes & Offloading Repo Packing to Web Workers",
    excerpt:
      "How Integri AI keeps multi-model token streaming, 16kHz PCM voice, and 1M-token GitHub ZIP ingestion locked at 60fps across 29 locales.",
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
      "Inside AutoNexa's 57 API routes, bigint CAD cent accounting, PostGIS postal centroids, and AAL2 TOTP MFA architecture.",
    readTime: "7 min read",
    image: "/assets/projects/autonexa/admin-moderation.webp",
    link: "/projects/autonexa",
  },
  {
    id: "blog-3",
    date: "Oct 2026",
    title:
      "Syncing Gemini Live PCM16 Voice with ELKjs Diagrams & 0 KB WASM Proctoring",
    excerpt:
      "Designing Zentris's 24-token StreamingCueMatcher and 100% browser-side MediaPipe CV proctoring over 13 pgvector Supabase tables.",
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
    title: "Ride With Pals — 69-Club Geospatial Map",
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
  email: "contact@awais-latif.dev",
  website: "https://awais-latif.dev",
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
