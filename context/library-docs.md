# Library Docs & Project Recipes — `my-portfolio`

Project-specific integration patterns. Always check live API syntax via `npx ctx7@latest` or `node_modules/next/dist/docs/` first when upgrading or adding new APIs, then apply the project constraints below.

```text
Authority Order: ctx7 CLI / Bundled Next 16 Docs → Connected MCPs → .agents/skills/ → This File
```

---

## 1. Motion (`motion/react` `^14.14.0`) — OS Springs & Continuity

Import from `"motion/react"` (never legacy `"framer-motion"`):

```tsx
"use client";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

// Default Apple critically-damped window/popover spring (zero cartoon bounce)
export const APPLE_SPRING = {
  type: "spring",
  bounce: 0,
  duration: 0.35,
} as const;

// Momentum spring reserved ONLY for velocity gestures (Dock hover, iOS sheet flick)
export const MOMENTUM_SPRING = {
  type: "spring",
  bounce: 0.18,
  duration: 0.38,
} as const;
```

- Use `layoutId` to morph the **Sonoma Desktop Showreel Widget** seamlessly into the **QuickTime X Showreel Window**.
- Always check `useReducedMotion()` to swap spatial scale/translate transitions for `{ duration: 0.18 }` opacity fades.

---

## 2. Zustand (`zustand`) — Window Manager & Control Center Store

Use narrow atomic selectors so dragging or focusing one window never re-renders unrelated open apps:

```ts
// Correct — subscribes only to finder's open boolean
const isFinderOpen = useWindowStore((s) => s.windows.finder.isOpen);

// Never — subscribes to the entire store object on every focus change
const { windows } = useWindowStore();
```

---

## 3. Lazy 3D (`@react-three/fiber` + `@react-three/drei`)

Never import Three.js directly into a window or page file. Always wrap in `next/dynamic`:

```tsx
import dynamic from "next/dynamic";

const ContactGlobeScene = dynamic(
  () => import("./contact-globe-scene").then((m) => m.ContactGlobeScene),
  {
    ssr: false,
    loading: () => (
      <div className="bg-surface-muted aspect-square w-full animate-pulse rounded-2xl" />
    ),
  }
);
```

Inside `<Canvas>`: set `dpr={[1, 1.75]}`, `gl={{ antialias: true, powerPreference: "high-performance" }}`, and pause rendering when the parent window is minimized or covered.

---

## 4. Scoped Smooth Scroll (`lenis` + `gsap/ScrollTrigger`)

Mount `Lenis` and `GSAP ScrollTrigger` **only** inside `CaseStudyReader` and `EditorialView` (never globally on `<html>` when macOS Desktop mode is active!):

- When scrolling inside a macOS window container, pass `{ wrapper: scrollRef.current, content: contentRef.current }` to Lenis and set `scroller: scrollRef.current` in `ScrollTrigger`, cleaning up via `useGSAP()` context on unmount.

---

## 5. Cloudinary Video Helper (`src/lib/media/cloudinary.ts`)

Generate optimized multi-codec URLs + automatic `0s` poster images from a single Cloudinary public ID (with automatic local fallback to `public/assets/placeholders/` during development before Saif's videos are uploaded):

```ts
export function getOptimizedVideoUrl(publicIdOrLocalPath: string): string {
  if (publicIdOrLocalPath.startsWith("/")) return publicIdOrLocalPath;
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  return `https://res.cloudinary.com/${cloud}/video/upload/f_auto,q_auto/${publicIdOrLocalPath}`;
}

export function getVideoPosterUrl(
  publicIdOrLocalPath: string,
  fallbackPoster: string
): string {
  if (publicIdOrLocalPath.startsWith("/")) return fallbackPoster;
  const cloud = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  return `https://res.cloudinary.com/${cloud}/video/upload/so_0,f_jpg,q_auto/${publicIdOrLocalPath}.jpg`;
}
```

---

## 6. Supabase (`@supabase/ssr`) & $0 Rate Limiting

- Project Ref: `srkeqfibxaalkruubwlq` (`my-portfolio`).
- Keep `SUPABASE_SERVICE_ROLE_KEY` (or secret key) strictly in server-only modules (`import "server-only"`).
- Call Postgres RPC `check_rate_limit` inside `/api/contact` and `/api/ai/ask` before invoking Resend/SMTP or Gemini.

---

## 7. Email Adapter (`src/lib/email/`) & "Ask Awais AI" (`@ai-sdk/google`)

- **Email (`EMAIL_PROVIDER=resend | smtp`):** Supports Resend (`RESEND_API_KEY`) or custom-domain SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_FROM_EMAIL`, `CONTACT_TO_EMAIL`), sending both your admin notification (with `replyTo` set to the sender) and a concise confirmation receipt.
- **AI (`Cmd+K` Spotlight):** Uses `streamText` from `"ai"` with `google("gemini-2.5-flash")` and a strict system prompt instructing the model to answer _only_ about Muhammad Awais Latif's engineering background, projects, skills, and availability, refusing off-topic prompt-injection requests.

---

## 8. Analytics (`@vercel/analytics` + Cookieless `posthog-js`)

- Mount `<Analytics />` and `<SpeedInsights />` in `src/app/layout.tsx`.
- Load `posthog-js` inside a client `requestIdleCallback` wrapper with `persistence: "memory"`, `capture_pageview: true`, `autocapture: false`, exposing a typed `trackOsEvent(event, props)` helper (`window_opened`, `showreel_played`, `case_study_viewed`, `terminal_command`, `ai_prompt_sent`, `contact_submitted`).
