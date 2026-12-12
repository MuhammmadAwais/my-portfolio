# Lotessa — System Architecture & Technical Blueprint (100% Code-Verified)

**Repository:** `c:\Users\Prime\OneDrive\Documents\Office\Office Projects\Lotessa-updated\lotessa-style-guide`
**Live Domain:** `https://lotessa.app`
**Scale:** **94** source files (**11,063** LOC) · **10** Supabase tables (**7** SQL RLS migrations) · **1** Deno Resend Edge Function · **11-tab** Recharts Admin & CMS Console · **50** Radix/shadcn primitives

---

## 1. Executive Thesis

Lotessa is a full-stack UK GLP-1 digital health acquisition, clinical content, and first-party behavioral telemetry platform—pairing an accessible clinical interface (`LibrarySection` 3D spring-tilt bento + GSAP `ArticleDialog`) with a 10-table Supabase hybrid CMS, zero-cookie anonymous funnel analytics (`visitors`, `interactions`, `article_clicks`), segmented waitlist intake, and an 11-tab Recharts administrative console.

## 2. Verified Tech Stack Matrix (`package.json`)

- **Frontend & UI System:** React `18.3.1`, TypeScript `5.8.3`, Vite `8.0.3` (SWC), React Router `6.30.1`, Tailwind CSS `3.4.17` (`@tailwindcss/typography`), 50 Radix/shadcn UI primitives, `react-hook-form` + `zod`
- **Motion & Interaction:** GSAP `3.14.2` (`ScrollTrigger.batch` kinetic reveals in `useKineticReveal.ts` + tactile button springs), Framer Motion `12.38.0` (`useMotionValue`/`useSpring`/`useTransform` 3D bento tilt)
- **Backend, CMS & Edge Email:** Supabase (`@supabase/supabase-js` `2.55.0`), PostgreSQL (**10 tables** + **7 RLS SQL migrations**), TanStack Query `5.83.0`, Supabase Deno Edge Function (`supabase/functions/send-contact-email/index.ts` via `resend@2.0.0`)
- **Admin Analytics Visualizations:** Recharts `2.15.4` (`PieChart`, `LineChart`, `BarChart` across 11 admin tabs)

## 3. System Architecture & 3-Tier Data Flow

```mermaid
flowchart LR
  UI["Clinical UI + 3D Spring Bento"] --> Telemetry["Zero-Cookie UUID Funnel Telemetry"]
  UI --> CMS["Hybrid Supabase CMS (DB + Static Fallback)"]
  Telemetry --> DB["10 Supabase Postgres Tables (7 RLS Migrations)"]
  CMS --> Edge["Deno Resend Edge Function + 11-Tab Recharts Admin"]
```

### Portfolio Interactive SVG Node Spec (`CaseStudyReader`)

- **Node 1 (`col: 0, row: 0`):** `id: "ui"` · `label: "Clinical Bento UI"` · `sublabel: "GSAP + 3D Spring Tilt"`
- **Node 2 (`col: 0, row: 1`):** `id: "telemetry"` · `label: "Zero-Cookie Analytics"` · `sublabel: "UUID Hover/Click Stream"`
- **Node 3 (`col: 1, row: 0`):** `id: "cms"` · `label: "Hybrid Supabase CMS"` · `sublabel: "10 Tables + Fallbacks"`
- **Node 4 (`col: 1, row: 1`):** `id: "edge"` · `label: "Deno Edge Mailer"` · `sublabel: "Resend Dual Receipts"`
- **Node 5 (`col: 2, row: 0`):** `id: "admin"` · `label: "11-Tab Admin Console"` · `sublabel: "Recharts + Live Editor"`
- **Edges:** `ui -> telemetry ("Track")`, `ui -> cms ("Hydrate")`, `telemetry -> admin ("Visualize")`, `cms -> edge ("Dispatch")`, `admin -> cms ("Publish")`

## 4. Deep-Dive Engineering Subsystems (Verified Source Paths)

1. **Zero-Third-Party-Cookie Behavioral Telemetry** (`src/features/telemetry/hooks/useAnalytics.ts`, `components/TrackingButton.tsx`):
   - Generates persistent `lotessa_browser_id` (`localStorage`) and `lotessa_session_id` (`sessionStorage`) via `crypto.randomUUID()`, upserts `visitors`, and captures CTA `hover`-to-`click` conversion funnels and `article_clicks` into Supabase alongside GSAP press feedback.
2. **Resilient Hybrid Supabase CMS & 11-Tab Recharts Admin** (`src/features/landing/hooks/use{Hero,Community,Articles}Content.ts`, `src/features/admin/components/AdminDashboard.tsx`, `supabase/functions/send-contact-email/index.ts`):
   - Hydrates live CMS copy (`hero_content`, `community_content`, `partnerwithlotessa`, `articles`) over deterministic local fallbacks so landing LCP never blanks on cold network; segments waitlist leads by `using_medication` and `journey_stage`; and triggers dual confirmation/admin emails via a Deno Resend Edge Function.
3. **3D Spring-Tilt Clinical Library & Keyword Parser** (`src/features/landing/components/LibrarySection.tsx`, `components/ArticleDialog.tsx`, `hooks/useKineticReveal.ts`):
   - Combines 3D pointer-tilt bento cards, automatic clinical term highlighting (`GLP-1`, `NHS`, `Mounjaro`, `UK`), GSAP slide-in modal reader with Web Share API fallback, and `ScrollTrigger.batch` viewport reveals.
