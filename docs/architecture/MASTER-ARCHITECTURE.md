# Master Reference Architecture — `my-portfolio`

## 1. System Topology

```mermaid
flowchart TB
  subgraph Client["Browser — Adaptive Apple Ecosystem"]
    DESK["macOS Sequoia Desktop (>=768px)\nMenu Bar · Dock · Draggable Windows · Sonoma Showreel Widget"]
    IOS["iOS Mobile Shell (<768px)\nStatus Bar · App Grid · Spring Bottom Sheets"]
    EDIT["Editorial Scroll & Case Study Reader\nScoped Lenis + GSAP ScrollTrigger + Sticky PiP Video"]
    CMDK["Cmd+K Spotlight + Ask Awais AI"]
    R3F["Lazy R3F 3D Canvas (next/dynamic)\nContact 3D Globe · 3D Quick Look"]
  end

  subgraph NextApp["Next.js 16.4 App Router (Vercel — prj_ofejdIHjnYY6wJEP31VvKwlFkrJ6)"]
    RSC["Cached Server Routes (cacheComponents)\n/ · /projects/[slug] · /privacy · /terms · /llms.txt"]
    API_CONTACT["POST /api/contact\nZod + Honeypot + Rate Limit"]
    API_AI["POST /api/ai/ask\nVercel AI SDK Stream + Rate Limit"]
    API_GH["GET /api/github\nCached GitHub Profile/Repo Telemetry"]
    API_CRON["GET /api/cron/keep-alive\nEvery 3 Days"]
  end

  subgraph External["$0 Free-Tier Managed Infrastructure"]
    SUPA[("Supabase Postgres 17\n(srkeqfibxaalkruubwlq)\ncontact_messages · project_metrics · rate_limits")]
    EMAIL["Email Adapter\nResend Free / Custom Domain SMTP"]
    GEMINI["Google Gemini Flash\n(@ai-sdk/google Free Tier)"]
    CLOUD["Cloudinary Free CDN\nf_auto,q_auto Videos & Posters"]
    TELEM["Vercel Analytics + Speed Insights\n+ Lazy Cookieless PostHog"]
  end

  DESK & IOS --> RSC
  EDIT --> RSC
  DESK & IOS -. "stream f_auto,q_auto" .-> CLOUD
  DESK & IOS --> API_CONTACT
  CMDK --> API_AI
  DESK --> API_GH
  API_CONTACT --> SUPA
  API_CONTACT --> EMAIL
  API_AI --> GEMINI
  API_AI --> SUPA
  API_CRON --> SUPA
  Client -. "idle beacon" .-> TELEM
```

---

## 2. Route & View Matrix

| URL Path                      | Desktop (`>=768px`)                                                                                                                                                                  | Mobile (`<768px`)                                                       | SEO / AI Crawlers                                                                      |
| :---------------------------- | :----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :---------------------------------------------------------------------- | :------------------------------------------------------------------------------------- |
| `/`                           | Interactive `100dvh` macOS Desktop (or 1-click Editorial Scroll toggle)                                                                                                              | Interactive iOS Home Screen + Spring Sheets (or 1-tap Editorial toggle) | Full semantic HTML summary + JSON-LD `Person` & `ProfilePage`                          |
| `/projects/[slug]`            | Full-bleed Apple-style Scrollable Case Study (`Lenis` + `GSAP` + Walkthrough PiP) with `"← Return to macOS"` bar (also mountable inside macOS Window via intercepting/shared reader) | Native scrollable Case Study                                            | Static/cached RSC with `VideoObject` & `SoftwareSourceCode` JSON-LD + dynamic OG image |
| `/privacy`, `/terms`          | Clean Apple Legal Reader (+ viewable inside macOS `About This Portfolio`)                                                                                                            | Clean Legal Reader                                                      | Indexed static legal & proprietary copyright notice                                    |
| `/llms.txt`, `/llms-full.txt` | Plain Markdown                                                                                                                                                                       | Plain Markdown                                                          | Structured AI-agent dossier for ChatGPT, Perplexity, Claude & recruiter bots           |
| `/sitemap.xml`, `/robots.txt` | Generated via Next.js Metadata API                                                                                                                                                   | Generated                                                               | Full canonical discovery                                                               |

---

## 3. Performance & Bundle Guardrails (`95–100` Lighthouse Target)

1. **Critical Path (`/` initial JS `< 95 KB` gzipped):**
   - Self-hosted `GeistSans` & `GeistMono` (`next/font/local` via `geist` — zero external font round-trips).
   - `motion/react` for critically-damped Apple springs (`bounce: 0` windows/menus, `bounce: 0.18` Dock momentum).
   - Lightweight 2D/WebGL shader wallpaper that pauses automatically (`Document.hidden` or maximized window covering viewport) and degrades gracefully to static `wallpaper-default.png` under `prefers-reduced-motion: reduce`.
2. **Deferred / On-Demand Chunks (`next/dynamic`):**
   - `three`, `@react-three/fiber`, `@react-three/drei`: Loaded **only** when a window containing `<Scene3D />` (`Contact` 3D Globe, `About` 3D card, `.glb` Quick Look) opens. Maximum **1 active WebGL context** at any instant.
   - `gsap` + `@gsap/react` + `lenis`: Loaded **only** when entering a scrollable Case Study (`/projects/[slug]`) or toggling Editorial Scroll Mode.
   - `posthog-js`: Initialized inside `requestIdleCallback` (`persistence: "memory"`, `autocapture: false`) after page interactive so Total Blocking Time (`TBT`) stays `0ms`.
3. **Zero-Lag Video Pipeline:**
   - Desktop Showreel Widget uses a `<1.2 MB` 6-second muted Cloudinary loop (`f_auto,q_auto:eco`, `playsInline`, `preload="metadata"`, crisp `poster` frame).
   - Finder Micro UI Loops decode **only** for the currently selected/hovered project (`IntersectionObserver` / active state).

---

## 4. Supabase Database Schema (`public`)

All tables enforce **Row-Level Security (`ENABLE ROW LEVEL SECURITY`)** — anonymous clients have zero direct write/read access where BFF Route Handlers use server-side validation:

1. **`public.contact_messages`:**
   - `id` (`uuid` PK), `name` (`text`), `email` (`text`), `subject` (`text`), `message` (`text`), `company` (`text` nullable), `ip_hash` (`text`), `email_delivery_status` (`'sent' | 'failed' | 'pending'`), `created_at` (`timestamptz`).
2. **`public.project_metrics`:**
   - `project_slug` (`text` PK), `views_count` (`bigint` default `0`), `likes_count` (`bigint` default `0`), `updated_at` (`timestamptz`).
3. **`public.rate_limit_buckets`:**
   - `key` (`text` PK — hashed IP + route), `window_start` (`timestamptz`), `request_count` (`int`) — atomic Postgres RPC `check_rate_limit(p_key, p_limit, p_window_seconds)` so rate limiting works across serverless instances at **$0 cost** without paid Redis.

---

## 5. Security, Legal & Domain Architecture

- **Headers (`next.config.ts`):** `X-Content-Type-Options: nosniff`, `X-Frame-Options: SAMEORIGIN`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`, and scoped `Content-Security-Policy`.
- **Anti-Abuse on `/api/contact` & `/api/ai/ask`:** Hidden honeypot field + client submission minimum-elapsed-time check (`>1.5s`) + Zod strict length caps + `check_rate_limit` RPC (e.g., `5` contact messages/hour/IP, `15` AI questions/hour/IP).
- **DNS & Email Authentication (Name.com / `.tech`):**
  - Root `@` `A` (`76.76.21.21`) & `www` `CNAME` (`cname.vercel-dns.com`) → Vercel `my-portfolio`.
  - `MX` → Zoho Mail Free or Email Forwarding; `SPF`, `DKIM` (`mail.<domain>`), and `DMARC` (`v=DMARC1; p=quarantine;`) verified for crisp inbox placement without hitting Spam.
