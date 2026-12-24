<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Agent Governance — `my-portfolio` (Zero-Waste `Orchestrator` Mode)

## `Execute <id>` / `Execute next` Protocol (Token-Disciplined)
1. Check `context/progress-tracker.md` → open **ONLY** the active shard `context/prompts/<id>.md`.
2. **Strict Read Budget:** Read *only* the files & line ranges listed under `READ ONLY` in that shard. Never scan `0-1-design-canvas.xml`, other `context/prompts/*.md`, or unrelated docs.
3. **Orchestrator Split:** Keep visual craft, Liquid Glass materials, and `apple-design` springs on the main model; offload routine types, static data, barrel exports, parallel sibling views, and build checks to fast executors.
4. **Single-Pass Closeout:** Run `npm run format`, `npm run typecheck`, `npm run lint`, and `npm run build` once at the end, append new UI component classes inline to `context/ui-registry.md`, mark `[x] <id>` in `context/progress-tracker.md`, and `git commit` all changes with a clean descriptive message.

## Non-Negotiable Invariants
- **Tokens Only:** Zero hardcoded hex/rgba or raw Tailwind palette classes (`bg-zinc-900`) — use `@theme` utilities from `context/ui-tokens.md`.
- **Feature-Sliced Boundaries:** `src/app/` → `src/features/<slice>` (`index.ts` barrel only) → `src/components/ui/`, `src/config/`, `src/hooks/`, `src/lib/`, `src/types/`. Never cross-import feature internals.
- **95+ Lighthouse Guardrail:** Keep `three` / `@react-three/*`, `gsap` / `lenis`, and `posthog-js` out of the initial `/` bundle via `next/dynamic` (`ssr: false`) or `requestIdleCallback`. Max **1 active WebGL `<Canvas>`** (`frameloop="demand"` when idle).
- **$0 Stack:** Cloudinary Free (`f_auto,q_auto`) videos, Supabase (`srkeqfibxaalkruubwlq`) RLS + 3-day keep-alive cron, Gemini Flash Free AI, unified `Resend`/SMTP email (`src/lib/email/`).
- **Circuit Breaker:** If a bug persists after **one** corrective prompt, stop and run `/recover`.

## Docs & Skills Authority
`ctx7` CLI / `node_modules/next/dist/docs/` → MCPs (`figma_figma`, `vercel-plugin_vercel`, `supabase_mcp`) → `.agents/skills/` (`architect`, `imprint`, `review`, `recover`, `remember`, `apple-design`, `frontend-design`, `web-design-guidelines`, `animation-vocabulary`, `tailwind-patterns`) → `context/library-docs.md`.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
