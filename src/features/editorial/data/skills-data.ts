export type SkillDomainId =
  "soft-skills" | "front-end" | "back-end-tools" | "other-skills";

export interface SkillOrbItem {
  id: string;
  name: string;
  icon: string;
  domainId: SkillDomainId;
  category: string;
  summary: string;
}

export interface SkillDomainCard {
  id: SkillDomainId;
  index: string;
  title: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
  tools: readonly string[];
  principles: readonly string[];
  caseStudyHref: string;
  caseStudyLabel: string;
}

export const SKILL_ORBS: readonly SkillOrbItem[] = [
  {
    id: "react",
    name: "React 19",
    icon: "/assets/skills/reactjs.png",
    domainId: "front-end",
    category: "UI Architecture",
    summary:
      "Concurrent rendering, Server Components, custom hooks, and zero-jank state isolation.",
  },
  {
    id: "nextjs",
    name: "Next.js",
    icon: "/assets/skills/nextjs.svg",
    domainId: "front-end",
    category: "Full-Stack Framework",
    summary:
      "App Router, Partial Prerendering, Edge API routes, and 95+ Lighthouse performance budgets.",
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "/assets/skills/typescript.png",
    domainId: "front-end",
    category: "Type Systems",
    summary:
      "Strict end-to-end contracts across UI state, API schemas, and multi-app repositories.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: "/assets/skills/tailwind.png",
    domainId: "other-skills",
    category: "Design Tokens",
    summary:
      "CSS-first v4 semantic token architecture powering dual Light/Dark editorial surfaces.",
  },
  {
    id: "gsap",
    name: "GSAP",
    icon: "/assets/skills/gsap.svg",
    domainId: "other-skills",
    category: "Motion Engineering",
    summary:
      "60fps ScrollTrigger choreography, Lenis ticker synchronization, and hardware-accelerated timelines.",
  },
  {
    id: "threejs",
    name: "Three.js",
    icon: "/assets/skills/threejs.svg",
    domainId: "other-skills",
    category: "3D & WebGL",
    summary:
      "React Three Fiber scenes, single-canvas WebGL budgets, procedural lighting, and interactive physics.",
  },
  {
    id: "redux",
    name: "Redux Toolkit",
    icon: "/assets/skills/redux.png",
    domainId: "front-end",
    category: "State Architecture",
    summary:
      "Decoupled multi-slice stores and 158-endpoint RTK Query caches sustaining concurrent real-time workloads.",
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: "/assets/skills/nodejs.png",
    domainId: "back-end-tools",
    category: "Backend Runtime",
    summary:
      "REST pipelines, WebSocket multiplexers, rate-limited APIs, and serverless route handlers.",
  },
  {
    id: "supabase",
    name: "Supabase",
    icon: "/assets/skills/supabase.svg",
    domainId: "back-end-tools",
    category: "Postgres, PostGIS & pgvector",
    summary:
      "Row-Level Security, PostGIS geospatial RPCs, HNSW pgvector RAG, atomic SQL locks, and zero-cookie telemetry.",
  },
  {
    id: "firebase",
    name: "Firebase",
    icon: "/assets/skills/firebase.svg",
    domainId: "back-end-tools",
    category: "Auth & Realtime",
    summary:
      "Dual-token ID + JWT authentication flows, Firestore sync, and cross-platform session state.",
  },
  {
    id: "mongodb",
    name: "MongoDB",
    icon: "/assets/skills/mongodb.png",
    domainId: "back-end-tools",
    category: "Document Data",
    summary:
      "Flexible document modeling, aggregation pipelines, and indexed search for full-stack apps.",
  },
  {
    id: "docker",
    name: "Docker",
    icon: "/assets/skills/docker.png",
    domainId: "back-end-tools",
    category: "Deployment & Infra",
    summary:
      "Reproducible multi-stage container builds and parity across local, staging, and production.",
  },
  {
    id: "git",
    name: "Git",
    icon: "/assets/skills/git.png",
    domainId: "soft-skills",
    category: "Engineering Workflow",
    summary:
      "Clean branching models, surgical code reviews, CI release discipline, and cross-team velocity.",
  },
  {
    id: "figma",
    name: "Figma",
    icon: "/assets/skills/figma.png",
    domainId: "soft-skills",
    category: "Design-to-Code",
    summary:
      "Translating variable tokens, grids, and interactive prototypes directly into pixel-exact code.",
  },
] as const;

export const SKILL_DOMAIN_CARDS: readonly SkillDomainCard[] = [
  {
    id: "soft-skills",
    index: "01",
    title: "Soft Skills",
    description:
      "Clear technical communication, architectural ownership, and cross-functional alignment—translating complex system trade-offs into outcomes teams and clients can trust.",
    imageUrl: "/assets/skills/card-soft.jpg",
    imageAlt: "Collaboration and technical leadership",
    tools: [
      "Technical RFCs",
      "Figma Handoff",
      "Code Reviews",
      "Agile Delivery",
      "Stakeholder Demos",
      "Mentorship",
    ],
    principles: [
      "Write crisp specs and architecture decisions before scaling features across multiple surfaces.",
      "Bridge product design and backend engineering so visual polish never compromises latency or deadlines.",
      "Communicate trade-offs early and transparently across remote teams and international timezones.",
    ],
    caseStudyHref: "/projects/integri-ai/case-study",
    caseStudyLabel: "See cross-surface leadership in Integri AI",
  },
  {
    id: "front-end",
    index: "02",
    title: "Front-End Skills",
    description:
      "React 19, Next.js, TypeScript, and resilient UI architecture—building fast, accessible interfaces engineered for high concurrency, clean state boundaries, and long-term scale.",
    imageUrl: "/assets/skills/card-frontend.jpg",
    imageAlt: "Frontend engineering workspace",
    tools: [
      "React 19",
      "Next.js App Router",
      "TypeScript",
      "Redux Toolkit",
      "Zustand",
      "TanStack Virtual",
      "Web Workers",
    ],
    principles: [
      "Enforce strict feature-sliced boundaries and isolated state slices so real-time streams never thrash the UI.",
      "Offload heavy parsing, ZIP extraction, and media work off the main thread to preserve 60fps interaction.",
      "Build semantic, keyboard-navigable, WCAG-conscious components from day one rather than retrofitting.",
    ],
    caseStudyHref: "/projects/integri-ai/case-study",
    caseStudyLabel: "Explore 6-lane concurrent UI in Integri AI",
  },
  {
    id: "back-end-tools",
    index: "03",
    title: "Back-End & Tools",
    description:
      "Full-stack APIs, Postgres/RLS, real-time WebSockets, and cloud pipelines—wiring authentication, billing, and data layers that stay predictable in production.",
    imageUrl: "/assets/skills/card-backend.jpg",
    imageAlt: "Backend servers and cloud infrastructure",
    tools: [
      "Node.js",
      "Supabase (Postgres · PostGIS · pgvector)",
      "Firebase Auth & Firestore",
      "MongoDB",
      "WebSockets & Socket.IO",
      "Stripe Connect & RevenueCat",
      "Docker & Vercel Edge",
    ],
    principles: [
      "Design zero-trust database policies with Supabase RLS, atomic FOR UPDATE RPCs, and single-flight JWT auth.",
      "Favor isolated per-lane WebSocket queues, idempotent mutations, and strict Zod server-side validation.",
      "Optimize unit economics with lean $0–low-ops cloud stacks, browser WASM, edge proxies, and automated health checks.",
    ],
    caseStudyHref: "/projects/ride-with-pals/case-study",
    caseStudyLabel: "Inspect full-stack architecture in Ride With Pals",
  },
  {
    id: "other-skills",
    index: "04",
    title: "Other Skills",
    description:
      "Design systems, 60fps motion craft, WebGL/3D scenes, and Core Web Vitals—combining editorial restraint with tactile physics to build memorable products that convert.",
    imageUrl: "/assets/skills/card-other.jpg",
    imageAlt: "Design systems and visual craft",
    tools: [
      "Tailwind CSS v4",
      "GSAP ScrollTrigger",
      "Motion (Framer)",
      "Three.js / R3F",
      "Lenis Smooth Scroll",
      "Core Web Vitals",
      "SEO & Structured Data",
    ],
    principles: [
      "Keep heavy WebGL and motion bundles lazy-loaded with strict single-canvas budgets for 95+ Lighthouse.",
      "Use spring physics, magnetic micro-interactions, and editorial typography as clarity—never visual clutter.",
      "Maintain strict semantic design-token parity across both Obsidian Dark and Warm Alabaster Light themes.",
    ],
    caseStudyHref: "/projects/conversion-motion-lab/case-study",
    caseStudyLabel: "Review motion & conversion systems",
  },
] as const;
