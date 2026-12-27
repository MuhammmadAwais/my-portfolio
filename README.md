> **Live Production Flagship at [awais-latif.dev](https://awais-latif.dev)** · [Launch Awais OS (`/os`)](https://awais-latif.dev/os) · [Explore Skills & Stack (`/skills`)](https://awais-latif.dev/skills) · [Contact (`/contact`)](https://awais-latif.dev/contact)

# Awais Latif — Dual-Surface Flagship Portfolio & Awais OS (`awais-latif.dev`)

Production dual-surface portfolio engineered with **Next.js 16.5**, **React 19.3**, **TypeScript**, **Tailwind CSS v4**, and **Supabase PostgreSQL**. Pairs a high-velocity **Editorial Showcase (`/`)** and crawlable deep-dive case studies (`/projects/[slug]/case-study`) with a full interactive **macOS Sequoia / iOS Adaptive Desktop OS (`/os`)** — engineered around a strict **95+ Core Web Vitals** budget, streaming **Gemini Flash** AI Spotlight search, and full **SEO / AIO** (`/llms.txt`) discoverability.

![Next.js](https://img.shields.io/badge/Next.js-16.5.3-000000?style=flat-square&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19.3.0-149ECA?style=flat-square&logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.3-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Motion](https://img.shields.io/badge/Motion_%2B_GSAP-14.1_%2F_3.15-88CE02?style=flat-square)
![Three.js](https://img.shields.io/badge/Three.js_%2F_R3F-0.187_%2F_9.8-000000?style=flat-square&logo=threedotjs&logoColor=white)
![Supabase](https://img.shields.io/badge/Supabase-PostgreSQL_%2B_RLS-3ECF8E?style=flat-square&logo=supabase&logoColor=white)
![Vercel AI SDK](https://img.shields.io/badge/Vercel_AI_SDK-7.1_%2B_Gemini-4285F4?style=flat-square&logo=google&logoColor=white)

![Awais Latif — Lead Frontend Engineer & Full Stack Developer Portfolio](https://awais-latif.dev/og/home.png)

---

## Key Features & Product Surfaces

- **Dual-Surface Flagship Architecture (`/` + `/os`):**
  - **Editorial Showcase (`/`):** Instant-loading luxury dark/light editorial experience featuring kinetic scroll-scrubbed typography, monochrome studio portrait framing, interactive 3D night-earth globe (`next/dynamic`), selected case studies, and engineering stack matrix.
  - **Awais OS (`/os`):** Pixel-faithful Liquid-Glass **macOS Sequoia Desktop** (`>= 768px`) and touch-native **iOS Adaptive Shell** (`< 768px`) spanning `11` feature-sliced modules (`window-manager`, `desktop`, `mobile-shell`, `finder`, `safari`, `terminal`, `photos`, `resume`, `about`, `contact`, `editorial`).
- **Deep-Dive Architecture Showcases (`/projects/[slug]` & `/projects/[slug]/case-study`):** Five verified multi-surface case studies (**Zentris**, **Integri AI Ecosystem**, **AutoNexa**, **Ride With Pals**, **Conversion & Motion Lab**) featuring interactive feature tabs, custom 3×2 architecture diagrams, code-backed trade-offs, and live metrics APIs (`/api/projects/[slug]/metrics`).
- **Streaming "Ask Awais AI" Spotlight (`POST /api/ai/ask`):** `Cmd+K` Spotlight command palette backed by **Vercel AI SDK v7** + **Google Gemini Flash** answering technical questions grounded directly in Awais's verified project dossiers and stack.
- **95+ Core Web Vitals Guardrail:** Keeps `three` / `@react-three/*`, `gsap` / `lenis`, and `posthog-js` completely out of the initial `/` critical path via `next/dynamic` (`ssr: false`), viewport `InViewMount` gating, and `requestIdleCallback`, enforcing at most **1 active WebGL `<Canvas>`** (`frameloop="demand"` when idle).
- **Full SEO & AI Search Optimization (AIO):** Dynamic `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`, `/llms.txt` & `/llms-full.txt` LLM-readable knowledge routes, dedicated `1200×630` Open Graph cards (`/og/*.png`), structured JSON-LD identity graphs, and IndexNow automation (`npm run seo:indexnow`).
- **Zero-Cost Production Backend Stack:** Supabase PostgreSQL with Row-Level Security & rate-limiting RPCs, automated 3-day Vercel keep-alive cron (`/api/cron/keep-alive`), and a unified **Resend / SMTP** transactional contact adapter (`/api/contact`).

---

## System Architecture

```mermaid
flowchart LR
    subgraph Surfaces["Dual App Router Surfaces (Next.js 16.5 · React 19.3)"]
        ED["Editorial Flagship (/)<br/>SSR Critical Path · 95+ CWV"]
        OS["Awais OS (/os)<br/>macOS Sequoia + iOS Adaptive Shell"]
        CS["Case Studies (/projects/[slug])<br/>Interactive Showcases & Spec Readers"]
        SEO["SEO & AIO Endpoints<br/>/llms.txt · /llms-full.txt · Sitemap · OG"]
    end

    subgraph Features["11 Feature-Sliced Modules (Strict Barrel Exports)"]
        WM["Window Manager & Dock<br/>Zustand + Motion Springs"]
        LAZY["Lazy Media & 3D Islands<br/>InViewMount · R3F (1 Canvas Max) · GSAP/Lenis"]
    end

    subgraph APIs["App Router Backend (Zod + Rate Limits)"]
        AI["/api/ai/ask<br/>Vercel AI SDK v7 + Gemini Flash"]
        MAIL["/api/contact<br/>Unified Resend / SMTP Adapter"]
        TELEM["/api/github & /api/projects/[slug]/metrics<br/>+ /api/cron/keep-alive"]
    end

    subgraph Infra["$0 Production Infrastructure"]
        PG["Supabase PostgreSQL<br/>RLS + Rate-Limit RPCs"]
        CDN["Cloudinary Video CDN (f_auto,q_auto)<br/>+ Cookieless PostHog"]
    end

    ED --> LAZY
    OS --> WM
    CS --> LAZY
    OS --> AI
    ED --> MAIL
    CS --> TELEM
    AI --> PG
    MAIL --> PG
    TELEM --> PG
    LAZY --> CDN
```

---

## Hard Engineering Challenges & Solutions

- **Maintaining 95+ Lighthouse While Shipping Interactive 3D, GSAP & an OS Shell:** Split heavy runtime islands (`@react-three/fiber`, `three`, `gsap`, `lenis`, `posthog-js`) behind `next/dynamic` (`ssr: false`), `InViewMount` intersection observers, and idle hydration hooks so `/` paints immediately with zero blocking WebGL or animation payloads while `/os` boots smoothly on demand.
- **Strict Feature-Sliced & Design-Token Architecture:** Enforced one-way imports (`src/app/` → `src/features/<slice>/index.ts` → `src/components/ui/`, `src/config/`, `src/lib/`) and Tailwind CSS v4 `@theme` semantic design tokens across dark and light modes (`next-themes` + single-fetch `<picture>` `getImageProps` theme-aware portraits and illustrations).
- **Resilient $0 Production Infrastructure:** Combined Supabase RLS + database rate-limiting RPCs, an authenticated 3-day keep-alive cron (`/api/cron/keep-alive`) preventing free-tier pauses, and a pluggable `EMAIL_PROVIDER` (`resend` | `smtp`) email delivery layer with Zod request validation.
- **First-Class Search & LLM Discoverability:** Published canonical entity JSON-LD, bespoke Open Graph artwork per route, IndexNow ping automation, and dedicated `/llms.txt` + `/llms-full.txt` routes so both search crawlers and AI assistants retrieve accurate, up-to-date engineering facts.

---

## Tech Stack

| Layer                       | Technology                                                                             | Purpose                                                                                    |
| :-------------------------- | :------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------- |
| **Framework & Runtime**     | Next.js `16.5.3` (App Router, Turbopack), React `19.3.0`, TypeScript `5`               | Dual-surface routing, SSR/SSG case studies, API handlers, and AIO routes                   |
| **Styling & Design System** | Tailwind CSS `4.3.3`, `@tailwindcss/typography`, `next-themes`, `geist`                | Token-first Liquid Glass & Editorial dark/light themes with zero hardcoded hexes           |
| **Motion & 3D**             | `motion` `14.14`, GSAP `3.15`, Lenis `1.3`, Three.js `0.187`, R3F `9.8`, Drei `10.7`   | Critically-damped OS window springs, scroll choreography, and lazy 3D WebGL islands        |
| **State, AI & Validation**  | Zustand `5.1`, Zod `4.6`, Vercel AI SDK `7.1`, `@ai-sdk/google` `4.0`                  | OS window state orchestration, strict API validation, and Gemini Flash streaming Spotlight |
| **Data, Email & Analytics** | Supabase (`@supabase/ssr`), Resend `6.4`, Nodemailer `10.6`, PostHog, Vercel Analytics | RLS persistence, rate limiting, dual email transport, and cookieless telemetry             |

---

## Local Development Setup

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (copy template and fill values)
cp .env.example .env.local

# 3. Start Next.js Turbopack dev server (http://localhost:3000)
npm run dev

# Verification & quality checks
npm run format:check
npm run typecheck
npm run lint
npm run build
```

### Required Environment Variable Names (see `.env.example`)

- **Site & Supabase:** `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_SERVICE_ROLE_KEY`
- **Email Delivery:** `EMAIL_PROVIDER` (`resend` | `smtp`), `RESEND_API_KEY` (or `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`), `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`
- **AI Spotlight & Integrations:** `GOOGLE_GENERATIVE_AI_API_KEY`, `GITHUB_TOKEN`, `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`, `CRON_SECRET`
- **Cookieless Telemetry (Optional):** `NEXT_PUBLIC_POSTHOG_KEY`, `NEXT_PUBLIC_POSTHOG_HOST`

---

## Documentation & License

- **Architecture & Governance:** [`AGENTS.md`](./AGENTS.md) · [`DESIGN.md`](./DESIGN.md) · [`docs/architecture/MASTER-ARCHITECTURE.md`](./docs/architecture/MASTER-ARCHITECTURE.md)
- **License:** Copyright (c) 2026 Muhammad Awais Latif. All Rights Reserved — see [`LICENSE`](./LICENSE).

---

## Author

Engineered by **Awais Latif (Muhammad Awais Latif)** — Lead Frontend Engineer & AI-Assisted Full-Stack Developer.  
[Portfolio (`awais-latif.dev`)](https://awais-latif.dev) · [Awais OS (`/os`)](https://awais-latif.dev/os) · [LinkedIn](https://www.linkedin.com/in/awais-latif-05893b381)
