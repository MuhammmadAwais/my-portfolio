# Architecture — `my-portfolio`

## 1. Tech Stack ($0/Month Production Infrastructure)

| Layer             | Technology                                                                    | Role                                                                                |
| :---------------- | :---------------------------------------------------------------------------- | :---------------------------------------------------------------------------------- |
| **Framework**     | Next.js `16.4.6` (App Router, Turbopack, `cacheComponents`)                   | Full-stack React 19.3 RSC + BFF Route Handlers                                      |
| **Language**      | TypeScript `^5` (`strict: true`)                                              | End-to-end static type safety                                                       |
| **Styling**       | Tailwind CSS `4.3.3` + `clsx` + `tailwind-merge` + `cva`                      | CSS-first `@theme` Apple Liquid Glass design system                                 |
| **OS State**      | `zustand` _(to install in Phase 1)_                                           | Lightweight selector-based Window Manager, Control Center & Sound state             |
| **OS Motion**     | `motion` (`14.14.0`)                                                          | Critically-damped Apple springs, `layoutId` shared transitions, Dock magnification  |
| **Scroll Motion** | `gsap` (`ScrollTrigger`) + `lenis` _(lazy-loaded)_                            | Scoped smooth scroll & narrative choreography inside Case Studies / Editorial View  |
| **3D Engine**     | `three` + `@react-three/fiber` + `@react-three/drei` _(lazy-loaded)_          | On-demand `.glb` scenes (3D Contact Globe, 3D Quick Look)                           |
| **Database**      | Supabase Postgres 17 (`srkeqfibxaalkruubwlq`) + `@supabase/ssr`               | `contact_messages`, `project_metrics`, `rate_limit_buckets` + 3-day keep-alive cron |
| **AI Assistant**  | Vercel AI SDK (`ai`) + `@ai-sdk/google` (Gemini Flash Free Tier)              | Streaming `Cmd+K` "Ask Awais AI" grounded on portfolio context                      |
| **Email**         | `src/lib/email/` (`resend` Free Tier / `nodemailer` SMTP)                     | Custom-domain `contact@<domain>` delivery + sender auto-responder                   |
| **Video CDN**     | Cloudinary Free Tier (`f_auto,q_auto`) + Vercel Blob fallback                 | Zero-lag streaming for Showreel, Micro Loops & Walkthroughs                         |
| **Analytics**     | `@vercel/analytics` + `@vercel/speed-insights` + lazy cookieless `posthog-js` | Core Web Vitals + custom OS telemetry & session replays with `0ms` TBT impact       |
| **Hosting**       | Vercel (`prj_ofejdIHjnYY6wJEP31VvKwlFkrJ6` → `MuhammmadAwais/my-portfolio`)   | Global Edge CDN, CI/CD previews, custom domain & Vercel Schedules                   |

---

## 2. Folder Structure & Dependency Boundaries

```text
src/
├── app/                              # Routing, SEO/AIO metadata & thin BFF Route Handlers ONLY
│   ├── (legal)/
│   │   ├── privacy/page.tsx
│   │   └── terms/page.tsx
│   ├── projects/
│   │   └── [slug]/page.tsx           # Full scrollable Case Study route (SEO + Direct Link)
│   ├── llms.txt/route.ts             # AI crawler summary
│   ├── llms-full.txt/route.ts        # Full AI crawler portfolio dossier
│   ├── api/
│   │   ├── contact/route.ts          # Zod + Honeypot + Rate Limit -> Supabase + Email
│   │   ├── ai/ask/route.ts           # Streaming Gemini Flash Q&A -> Rate Limit
│   │   ├── github/route.ts           # Cached GitHub profile & repo telemetry
│   │   ├── projects/[slug]/metrics/route.ts
│   │   └── cron/keep-alive/route.ts  # 3-day Supabase heartbeat
│   ├── globals.css                   # Tailwind v4 @theme tokens
│   ├── layout.tsx                    # Fonts, ThemeProvider, Analytics
│   ├── page.tsx                      # Adaptive Desktop macOS / Mobile iOS / Editorial entry
│   ├── robots.ts
│   └── sitemap.ts
├── features/                         # Isolated Domain & OS Slices (import via index.ts ONLY)
│   ├── desktop/                      # MenuBar, ControlCenter, Dock, Wallpaper, ShowreelWidget, Spotlight
│   ├── window-manager/               # WindowFrame, Zustand window store, drag/resize/focus hooks
│   ├── mobile-shell/                 # iOS HomeScreen, StatusBar, TabBar, SpringSheet
│   ├── finder/                       # Projects grid, Split Micro-Loop Preview, QuickLook
│   ├── safari/                       # Scrollable CaseStudyReader (Lenis/GSAP + PiP) & Blog reader
│   ├── terminal/                     # Interactive CLI & Tech Stack output
│   ├── photos/                       # Bento Photo Dump & lightbox
│   ├── resume/                       # Interactive PDF/Resume viewer
│   ├── about/                        # Developer bio & 3D card slot
│   └── contact/                      # Contact form + lazy 3D Location/Timezone Globe
├── components/
│   ├── ui/                           # Shared design-system primitives (GlassPanel, Button, Tooltip, Skeleton)
│   ├── layout/                       # EditorialView & LegalLayout wrappers
│   └── providers/                    # ThemeProvider, LazyPostHogProvider, MotionProvider
├── config/                           # Typed site metadata, demo placeholder projects, social/nav config
├── hooks/                            # Cross-feature hooks (useMediaQuery, useKeyPress, useSoundEffects)
├── lib/
│   ├── supabase/                     # server.ts & client.ts (@supabase/ssr)
│   ├── email/                        # Resend / SMTP unified email adapter & HTML templates
│   ├── media/                        # Cloudinary f_auto,q_auto video & poster URL builders
│   ├── ai/                           # Grounded system prompt & portfolio knowledge builder
│   ├── validations/                  # Zod schemas (contact, AI query, env)
│   └── utils.ts                      # cn() helper
└── types/                            # Global shared TypeScript contracts
```

### Strict Dependency Direction

`src/app` → `src/features/<slice>/index.ts` → `src/components/ui`, `src/config`, `src/hooks`, `src/lib`, `src/types`.

- **Forbidden:** `src/features/finder` importing internal files from `src/features/safari/components/...`. Shared state (like opening a window from Finder or Spotlight) flows through `src/features/window-manager` public hooks/actions.

---

## 3. Code-Splitting & Performance Boundaries

1. **Root `/` Server/Client Split:** `src/app/page.tsx` remains a Server Component that renders semantic SEO metadata/structured data and mounts the lightweight Desktop/Mobile OS shell.
2. **Dynamic Heavy Modules (`ssr: false`):**
   - Any component importing `three`, `@react-three/fiber`, or `@react-three/drei` MUST live behind `next/dynamic(..., { ssr: false, loading: () => <SceneSkeleton /> })`.
   - Any component importing `gsap`, `gsap/ScrollTrigger`, or `lenis` MUST live inside the dynamically loaded Case Study / Editorial scroll boundary.
3. **API Security Envelope:** Every `/api/*` Route Handler validates input with Zod, enforces `check_rate_limit` via Supabase RPC (with an in-memory fallback if env vars are absent during local dev), and returns uniform JSON `{ data }` or `{ error: { code, message } }`.
