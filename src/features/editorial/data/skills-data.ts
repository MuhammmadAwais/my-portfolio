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
    id: "gemini",
    name: "Gemini & AI SDK",
    icon: "/assets/tech/gemini.svg",
    domainId: "back-end-tools",
    category: "AI-Assisted Full-Stack",
    summary:
      "Gemini Live PCM16 voice pipelines, Vercel AI SDK v7, multi-LLM streaming, and AI-assisted architecture.",
  },
  {
    id: "stripe",
    name: "Stripe & Billing",
    icon: "/assets/tech/stripe.svg",
    domainId: "back-end-tools",
    category: "Commerce & Payouts",
    summary:
      "Stripe Connect commercial payouts, idempotent webhooks, HTTP 402 billing recovery, and RevenueCat sync.",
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
      "Architectural ownership, UI/UX product thinking, and engineering leadership — cutting production regressions by 35% through standardized reviews while aligning design, backend, and founders across time zones.",
    imageUrl: "/assets/skills/card-soft.jpg",
    imageAlt: "Collaboration and technical leadership",
    tools: [
      "Technical RFCs",
      "Figma Design Systems",
      "PR Code Reviews (-35% Bugs)",
      "Cross-Timezone Delivery",
      "Stakeholder Demos",
      "Engineer Mentorship",
    ],
    principles: [
      "Write crisp architecture specs and data boundaries before scaling features across multi-app ecosystems.",
      "Bridge UI/UX design craft and backend system design so visual polish never compromises latency or deadlines.",
      "Communicate engineering trade-offs early and transparently across UK, EU, and North American remote teams.",
    ],
    caseStudyHref: "/projects/integri-ai/case-study",
    caseStudyLabel: "See cross-surface leadership in Integri AI",
  },
  {
    id: "front-end",
    index: "02",
    title: "Front-End Skills",
    description:
      "React 19, Next.js 16, strict TypeScript, and UI/UX design principles — translating editorial hierarchy and tactile polish into high-concurrency interfaces engineered for zero-jank scale.",
    imageUrl: "/assets/skills/card-frontend.jpg",
    imageAlt: "Frontend engineering workspace",
    tools: [
      "React 19",
      "Next.js 16 App Router",
      "Strict TypeScript",
      "UI/UX Design Principles",
      "Redux Toolkit & RTK Query",
      "TanStack Virtual & Query",
      "Transferable Web Workers",
    ],
    principles: [
      "Apply editorial typography, conversion hierarchy, and tactile micro-feedback without sacrificing clarity.",
      "Enforce feature-sliced boundaries and isolated state slices so 6-lane real-time streams never thrash the UI.",
      "Offload 1M-token ZIP packing, GPX parsing, and WASM vision off the main thread to preserve 60fps interaction.",
    ],
    caseStudyHref: "/projects/integri-ai/case-study",
    caseStudyLabel: "Explore 6-lane concurrent UI in Integri AI",
  },
  {
    id: "back-end-tools",
    index: "03",
    title: "Back-End & Tools",
    description:
      "System design, PostgreSQL/Supabase architecture, and AI-assisted full-stack engineering — wiring RLS policies, atomic SQL RPCs, real-time sockets, and multimodal AI pipelines that stay predictable under load.",
    imageUrl: "/assets/skills/card-backend.jpg",
    imageAlt: "Backend servers and cloud infrastructure",
    tools: [
      "System Design & BFF APIs",
      "Supabase (Postgres · RLS · PostGIS · pgvector)",
      "Atomic FOR UPDATE SQL RPCs",
      "Gemini Live & Vercel AI SDK",
      "WebSockets & Socket.IO",
      "Firebase Auth & Stripe Connect",
      "Vercel Edge & Deno Functions",
    ],
    principles: [
      "Enforce zero-trust database invariants with Supabase RLS, atomic FOR UPDATE RPCs, and single-flight JWT auth.",
      "Pair AI-assisted full-stack velocity with strict Zod contracts, idempotency keys, and erasure-safe audit chains.",
      "Optimize unit economics with lean $0–low-ops stacks: browser WASM CV, PostGIS FSAs, and Edge video proxies.",
    ],
    caseStudyHref: "/projects/autonexa/case-study",
    caseStudyLabel: "Inspect atomic Postgres & PostGIS in AutoNexa",
  },
  {
    id: "other-skills",
    index: "04",
    title: "Other Skills",
    description:
      "Web performance engineering (95+ Core Web Vitals), 60fps single-ticker GSAP/Lenis motion, viewport-gated React Three Fiber, and AI-friendly GEO/SEO architecture that converts visitors into customers.",
    imageUrl: "/assets/skills/card-other.jpg",
    imageAlt: "Design systems and visual craft",
    tools: [
      "Core Web Vitals (95+ Lighthouse)",
      "Tailwind CSS v4 Design Tokens",
      "GSAP 3.15 & Lenis Single-Ticker",
      "React Three Fiber (On-Demand)",
      "Framer Motion (useMotionValue)",
      "JSON-LD, GEO & /llms.txt",
      "Accessibility & Dual Themes",
    ],
    principles: [
      "Keep heavy WebGL and motion bundles lazy-loaded with single-canvas budgets and clean GPU disposal for 95+ LCP/INP.",
      "Slave Lenis inside gsap.ticker and bind hover physics to useMotionValue for 0 hover re-renders and near-zero CLS.",
      "Maintain semantic token parity across Obsidian Dark and Warm Alabaster Light themes plus structured GEO metadata.",
    ],
    caseStudyHref: "/projects/conversion-motion-lab/case-study",
    caseStudyLabel: "Review 60fps motion & conversion systems",
  },
] as const;
