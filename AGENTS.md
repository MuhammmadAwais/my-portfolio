<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Governance — Muhammad Awais Latif Flagship Portfolio (`my-portfolio`)

## Read Strategy (Token-Efficient & Task-Scoped)

Never dump all context files into a single session. Read strictly what your current task touches:

1. **Always Check First (Every Session):**
   - `context/progress-tracker.md` — Active phase, completed milestones, and exact next step.
   - `context/architecture.md` — Feature-Sliced boundaries, route matrix, code-splitting rules, and Supabase/API contracts.
   - *(If continuing a multi-session build, run `/remember restore` instead of re-reading everything from scratch.)*

2. **When Building or Styling UI, Motion, or 3D:**
   - `DESIGN.md` — Master Apple Liquid Glass design philosophy, material hierarchy, typography, and component specs.
   - `context/ui-tokens.md` — Exact Tailwind CSS v4 `@theme` tokens (`:root` Light + `.dark` Default).
   - `context/ui-rules.md` — Z-index stack, Apple spring physics, `100dvh` macOS vs `<768px` iOS responsive rules, WebGL/video budgets, and reduced-motion fallbacks.
   - `context/ui-registry.md` — Existing components and exact classes to reuse before inventing new ones.
   - `context/designs/macos-portfolio/README.md` — Figma frame renders (`screens/desktop-dark/*.png`), `tokens/figma-variables.json`, and `metadata/design-specs.md`.

3. **When Writing Logic, API Routes, Animations, 3D, or Integrations:**
   - `context/library-docs.md` — Project-specific patterns (`motion/react`, dynamic `R3F`, scoped `GSAP + Lenis`, `@supabase/ssr`, Vercel AI SDK + Gemini, Cloudinary, Resend/SMTP, cookieless PostHog).
   - `context/code-standards.md` — Strict TypeScript, RSC vs `"use client"`, barrel imports, Zod validation, and error handling.

4. **When Starting a New Phase or Verifying Scope:**
   - `context/build-plan.md` — Ordered 8-phase implementation specification.
   - `context/project-overview.md` — Portfolio vision, apps, user flows, and placeholder data slots.
   - `docs/architecture/MASTER-ARCHITECTURE.md` — System topology, DB schema, and security/SEO/AIO blueprint.

---

## Rules That Never Change

- **No Hardcoded Colors:** Never use raw hex codes or arbitrary Tailwind palette classes (e.g., `bg-zinc-900`, `text-[#0A84FF]`) in components — use semantic `@theme` tokens from `context/ui-tokens.md` only.
- **Unidirectional Feature-Sliced Architecture:** `src/app/` → `src/features/<slice>` (public `index.ts` barrel only) → `src/components/ui/`, `src/hooks/`, `src/lib/`, `src/types/`, `src/config/`. Never import internal files across sibling features.
- **95+ Lighthouse Bundle Guardrail:** Keep `three` / `@react-three/*`, `gsap` / `lenis`, and `posthog-js` **out of the initial `/` Desktop bundle** via `next/dynamic` (`ssr: false`) or `requestIdleCallback`. Maximum **1 active WebGL `<Canvas>`** at a time (`frameloop="demand"` when idle).
- **$0/Month Infrastructure Discipline:** Stream heavy videos from Cloudinary (`f_auto,q_auto`), keep Supabase (`srkeqfibxaalkruubwlq`) protected by RLS + 3-day keep-alive cron, run AI via Gemini Flash free tier with IP rate-limiting, and route Contact emails via `src/lib/email/` (Resend Free / custom-domain SMTP).
- **Living Registry & Tracking:** Update `context/progress-tracker.md` and run `/imprint` (`context/ui-registry.md`) after completing any UI component or feature slice.
- **Break Doom-Loops:** If the same bug or layout issue persists after **one** corrective prompt, stop immediately and run `/recover`.

---

## Installed Agent Skills & Tooling

### Documentation & Platform Authority Order
1. `ctx7` CLI (`npx ctx7@latest`) + `node_modules/next/dist/docs/` for live library & Next.js 16 API docs.
2. Connected MCP Servers: `figma_figma` (`Ckc3mQpX1w8g1oz7TrBHf6`), `vercel-plugin_vercel` (`prj_ofejdIHjnYY6wJEP31VvKwlFkrJ6`), `supabase_mcp` (`srkeqfibxaalkruubwlq`).
3. Workspace `.agents/skills/` + `context/library-docs.md`.

### Workspace Skills (`.agents/skills/`)
- **JSM Workflow Skills:**
  - `/architect` (`.agents/skills/architect/SKILL.md`) — Align language & decisions before building any complex feature.
  - `/imprint` (`.agents/skills/imprint/SKILL.md`) — Capture visual component patterns into `context/ui-registry.md`.
  - `/review` (`.agents/skills/review/SKILL.md`) — 3-layer verification against plan, architecture, and production readiness.
  - `/recover` (`.agents/skills/recover/SKILL.md`) — Diagnose Failure Mode 1/2/3 when a build breaks.
  - `/remember` (`.agents/skills/remember/SKILL.md`) — `/remember save` at session end and `/remember restore` at session start (`memory.md`).
- **Design Craft, Apple HIG & Styling Skills:**
  - `apple-design` (`.agents/skills/apple-design/SKILL.md`) — WWDC fluid interfaces, critically-damped springs, velocity handoff, translucent materials & optical typography.
  - `frontend-design` (`.agents/skills/frontend-design/SKILL.md`) — High-craft composition and anti-AI-slop aesthetic execution.
  - `web-design-guidelines` (`.agents/skills/web-design-guidelines/SKILL.md`) — Accessibility, keyboard focus, optical alignment & interaction polish.
  - `animation-vocabulary` (`.agents/skills/animation-vocabulary/SKILL.md`) — Exact motion patterns & choreography glossary.
  - `tailwind-patterns` (`.agents/skills/tailwind-patterns/SKILL.md`) — Tailwind CSS v4 CSS-first `@theme` and `@container` patterns.
