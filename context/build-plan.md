# Master Build Plan — `my-portfolio` (5 Phases / 10 `Orchestrator` Sub-Phases)

## Core Delivery & Token-Efficiency Principles

1. **Balanced Vertical Consolidation (`10` Runs, Not `23`):** Grouped into 10 high-cohesion vertical sub-phases (`1.1` → `5.2`) so cold-start context and `next build` overhead drop by >55% without overloading any single session.
2. **Sharded Micro-Prompts (`context/prompts/<id>.md`):** Detailed execution instructions, Figma visual targets, `design-specs.md` line ranges, and `Orchestrator` Architect-vs-Executor splits live inside isolated ~40-line shards so the AI never reads unused prompts.
3. **Complete App First, Real Videos Last:** Sub-Phases `1.1`–`5.1` ship a 100% functional, `95+` Lighthouse portfolio using typed demo placeholders and poster fallbacks; Sub-Phase `5.2` hot-swaps real case studies, custom domain DNS, and Saif's Cloudinary videos once ready.

---

## Phase 1 — Pixel-Faithful Figma macOS & iOS Replica (`1.1` – `1.3`)

- **`1.1` (`context/prompts/1.1.md`):** Apple Liquid Glass `@theme` tokens (`globals.css`), Dark-First `ThemeProvider` + `Instrument Serif`, typed demo `portfolio-data.ts`, `zustand` Window Manager + `WindowFrame`, and Dynamic/Static Wallpaper.
- **`1.2` (`context/prompts/1.2.md`):** `MenuBar` + `ControlCenter`, spring-magnified `Dock`, Desktop shortcuts, `Finder` (`02–04` screens + Quick-Look Screenshot/Notes windows), and `Resume` viewer (`02`).
- **`1.3` (`context/prompts/1.3.md`):** `Photos` (`05`), `About Me` (`06`), `Contact` (`07`), `Safari` Blog (`08`), baseline `Terminal` (`09`), and `<768px` **Mobile iOS Home Screen & Spring Sheets**.

---

## Phase 2 — Video Containers, Dual-Route Case Studies & Scroll Motion (`2.1` – `2.2`)

- **`2.1` (`context/prompts/2.1.md`):** Cloudinary media helper (with graceful poster fallback), Sonoma Desktop `ShowreelWidget` → `layoutId` `QuickTimePlayer`, and Finder Split Preview pane (`5–8s` silent Micro-Loop slot).
- **`2.2` (`context/prompts/2.2.md`):** `/projects/[slug]` static/cached route + shared `CaseStudyReader` (dynamically imported `Lenis` + `GSAP ScrollTrigger` + sticky PiP walkthrough slot) + 1-click Menu Bar `EditorialView`.

---

## Phase 3 — Senior Signature Upgrades: Lazy 3D & Interactive CLI/AI (`3.1` – `3.2`)

- **`3.1` (`context/prompts/3.1.md`):** Dynamic `React Three Fiber` single-WebGL boundary (`ssr: false`), upgraded split `Contact.app` (message composer UI + interactive **3D Location/Timezone Globe**), and `.glb` Quick Look / 3D badge viewer.
- **`3.2` (`context/prompts/3.2.md`):** Interactive `@awais %` `Terminal.app` + cached `GET /api/github` telemetry, and `Cmd+K` Spotlight command palette with streaming **"Ask Awais AI"** (`Vercel AI SDK` + Gemini Flash Free Tier).

---

## Phase 4 — Full-Stack Supabase Backend & Custom-Domain Email (`4.1`)

- **`4.1` (`context/prompts/4.1.md`):** Restore & migrate Supabase (`srkeqfibxaalkruubwlq`: `contact_messages`, `project_metrics`, `rate_limit_buckets` + `check_rate_limit` RPC + RLS), 3-day `/api/cron/keep-alive`, unified `Resend`/SMTP email adapter + `POST /api/contact` + auto-reply, and Case Study view/appreciation counters.

---

## Phase 5 — Production Hardening, SEO/AIO, `95+` Lighthouse & Content Swap (`5.1` – `5.2`)

- **`5.1` (`context/prompts/5.1.md`):** `/privacy` & `/terms` (+ macOS `About This Portfolio`), CSP/security headers, Vercel Analytics + Speed Insights + lazy cookieless PostHog, Dynamic OG images, `sitemap.ts`, `robots.ts`, JSON-LD, `/llms.txt` + `/llms-full.txt`, and final `95–100` Lighthouse & a11y audit.
- **`5.2` (`context/prompts/5.2.md`):** Final swap of demo placeholders for real project case studies, `resume.pdf`, Name.com / `.tech` custom domain DNS (`MX`/`SPF`/`DKIM`/`DMARC`), and Saif's Cloudinary videos.
