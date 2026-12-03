# Code Standards — `my-portfolio`

Strict engineering conventions enforced across every session.

---

## 1. TypeScript Strictness

- `strict: true` in `tsconfig.json` — zero `any`, zero `@ts-ignore`. Use `unknown` + type narrowing or Zod schemas at external boundaries.
- Explicitly type exported function signatures, hooks, and API payloads.
- Prefer `type` for unions, state slices, and data records; use `interface` when defining extendable component props.
- Use `as const satisfies ...` on configuration objects (`src/config/*`) so literal types are preserved while validating exact schema shapes.

---

## 2. Next.js 16 & React 19.3 Conventions

- **App Router Only** (`src/app/`) — always check `node_modules/next/dist/docs/` before touching Next.js 16 caching (`cacheComponents`), metadata, or route conventions.
- **Server Components by Default:** Add `"use client"` strictly at the leaf interactive boundary (Window chrome, Dock, Terminal input, Contact form, 3D/Shader canvas). Never mark `layout.tsx` or route `page.tsx` files `"use client"`.
- **React 19 Hydration Discipline:** Avoid synchronous `setState` inside `useEffect` for hydration checks (flagged by `eslint-config-next` React Hooks rules) — use `useSyncExternalStore` (see `src/components/ui/theme-toggle.tsx`) or CSS media/theme selectors.
- **Thin Route Handlers (`src/app/api/**/route.ts`):** Route handlers parse/validate requests, call `src/lib/*` services/adapters, and format HTTP responses — never embed raw SQL/HTML templates inline inside `route.ts`.

---

## 3. Naming & File Organization

- **Directories:** `kebab-case` (`window-manager`, `mobile-shell`).
- **Component & Hook Files:** `kebab-case.tsx` / `use-kebab-name.ts` (matching existing `theme-toggle.tsx`, `fade-in.tsx`, `theme-provider.tsx`) with `PascalCase` exported component names (`ThemeToggle`, `WindowFrame`).
- **Feature Public Barrels:** Every populated slice in `src/features/<slice>/` exposes a clean `index.ts` exporting only its public components, hooks, and types.
- **Environment Variables:** Validate server/client env vars via `src/lib/env.ts` with graceful local-dev fallbacks (e.g., portfolio renders and works locally even before `RESEND_API_KEY` or `GOOGLE_GENERATIVE_AI_API_KEY` are populated).

---

## 4. Styling, Motion & Asset Standards

- **Tokens Only:** Use Tailwind CSS v4 semantic utilities from `context/ui-tokens.md` + `cn()` from `@/lib/utils`. Never hardcode hex values in JSX.
- **Performance First:** Never import `three`, `@react-three/*`, `gsap`, `lenis`, or `posthog-js` in top-level static imports reachable by the initial `/` bundle.
- **Verification Gate Before Completing Any Feature:**
  ```powershell
  npm run format:check
  npm run typecheck
  npm run lint
  npm run build
  ```
  All four commands must exit with code `0` before marking any step complete in `context/progress-tracker.md`.
