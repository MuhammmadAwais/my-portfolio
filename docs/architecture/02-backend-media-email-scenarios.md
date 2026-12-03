# 02 — Backend, Media CDN, Custom-Domain Email, AI & Analytics Scenarios

## Core Budget Constraint

Every external service must operate cleanly inside **permanent $0/month free tiers** with zero surprise egress bills and zero downtime if traffic spikes from a viral post.

---

## 1. Content & Database Scenarios (Next.js 16 + Supabase `my-portfolio`)

| Option                                           | Content Source                                                                    | Supabase (`srkeqfibxaalkruubwlq`) Usage                                                                    | Verdict                                                                                                                                  |
| :----------------------------------------------- | :-------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------- |
| **2A: Hybrid Git-MDX + Supabase Operational DB** | Typed TS + MDX in `src/features/*/data/` cached with Next.js 16 `cacheComponents` | `contact_messages`, `project_metrics` (views/reactions), `ai_chat_logs`, plus a scheduled keep-alive query | **Accepted** — `0ms` portfolio TTFB, Git-versioned case studies, zero blank-page risk if DB hiccups, real full-stack Postgres/RLS proof. |
| **2B: Full Supabase CMS + `/admin`**             | All projects, blogs & images fetched from Postgres                                | Full CRUD tables + Supabase Auth `/admin` UI + `revalidateTag`                                             | **Rejected for v1** — Heavy upfront CRUD work before shipping portfolio UI; can be layered on later if needed.                           |
| **2C: Static Only (No DB)**                      | Hardcoded TS arrays                                                               | Unused                                                                                                     | **Rejected** — Misses message persistence, telemetry, and full-stack architecture proof.                                                 |

> [!IMPORTANT]
> **Supabase Free-Tier Keep-Alive:** Free-tier Supabase projects pause after 7 days of zero database traffic. A lightweight Vercel Cron / Schedule (`/api/cron/keep-alive` running every 3 days) executes `SELECT 1` so `my-portfolio` stays `ACTIVE_HEALTHY` year-round at $0 cost.

---

## 2. $0 Video Hosting Comparison (Showreel, Micro Loops, Walkthroughs)

| Provider                    | Free Tier Allowance                                  | Video Optimization                                                                                 | Verdict                                                                                              |
| :-------------------------- | :--------------------------------------------------- | :------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------- |
| **Cloudinary Free**         | **25 monthly credits** (~25 GB bandwidth or storage) | Automatic `f_auto,q_auto` (`AV1`/`WebM`/`MP4`), instant poster thumbnails (`so_0.jpg`), global CDN | **Accepted (Primary Video CDN)** — Best $0 bandwidth + automatic codec compression.                  |
| **Vercel Blob (Hobby)**     | `1 GB` storage, `10 GB/mo` transfer                  | Raw file delivery only                                                                             | **Secondary / Fallback** — Great for PDF resume or small assets via unified `MEDIA_BASE_URL` helper. |
| **Supabase Storage (Free)** | `1 GB` storage, `5 GB` cached egress                 | Raw file delivery only                                                                             | **Secondary** — Reserve for small document/avatar uploads, not heavy HD video streaming.             |

---

## 3. $0 Custom-Domain Email Architecture (Name.com / `.tech` Domain)

Goal: Own a professional `contact@<yourdomain>` address that **receives/replies** in your inbox AND processes **portfolio Contact Form submissions + auto-replies** for **$0/month**:

- **Inbound Mail (`MX` on Name.com / `.tech`):** Zoho Mail Forever-Free (`5 GB` real inbox for 1 domain) **or** free email forwarding (`ImprovMX` / DNS forwarding → personal Gmail + Gmail _"Send mail as"_ alias).
- **Outbound Transactional API (`src/lib/email/`):** Clean `EmailAdapter` supporting **Resend Free Tier** (`3,000 emails/mo`, verified on `mail.<yourdomain>` subdomain so `MX` records never clash!) **or Nodemailer SMTP** (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`) controlled purely by environment variables.

---

## 4. $0 AI Assistant & Analytics Stack

- **`Cmd+K` "Ask Awais AI":** **Vercel AI SDK (`ai`) + Google Gemini Flash (`@ai-sdk/google`)** on Google AI Studio's free tier, grounded strictly on a curated portfolio context prompt with IP sliding-window rate limiting.
- **Analytics & Web Vitals:** **Vercel Web Analytics + Vercel Speed Insights** (`<2 KB`, real Core Web Vitals) paired with **PostHog Free Tier** (`1M events/mo` + `5,000 session replays/mo`), loaded via `requestIdleCallback` in **cookieless (`memory`) persistence mode** — zero cookie banner clutter and zero Lighthouse TBT impact.
