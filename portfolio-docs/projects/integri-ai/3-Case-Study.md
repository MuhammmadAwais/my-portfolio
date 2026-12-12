# Integri AI — Dual-Audience Case Study & Asset Map (Code-Verified)

## 1. Hero Metadata

- **Slug:** `integri-ai`
- **Title:** Integri AI — 9-Provider Multi-Chat Workspace, Global Memory & 3D Enterprise Ecosystem
- **Short Name:** Integri AI
- **Tagline:** Stream 28 frontier models across 6 concurrent WebSocket lanes, pack 1M-token GitHub repos in Web Workers, and keep one Global Memory.
- **Role:** Lead Frontend & Full-Stack Product Engineer (Nexar Solutions)
- **Year:** 2025 – 2026
- **Live URLs:** `https://www.integri.app` · `https://enterprise.integri.app`
- **Top Stack Pills:** `React 19` · `TypeScript` · `WebSockets (6-Lane)` · `Web Workers (1M Tok)` · `React Three Fiber` · `Tailwind CSS v4`

## 2. Editorial Narrative

- **Executive Summary:** Integri AI is a three-app production ecosystem (`63` combined routes across the Core SaaS Workspace, 3D/WebXR Enterprise Showcase, and Virtualized Operations Console) uniting 28 models across 9 providers (`OpenAI`, `Anthropic`, `Gemini`, `xAI Grok`, `DeepSeek`, `Perplexity`, `Mistral`, `GLM`, `Integri`) in 29 languages under one persistent Global Memory.
- **The Product Friction (Problem):** Engineers and teams bounce across disconnected AI subscriptions—re-uploading PDFs, manually pasting repository files that freeze browser tabs, losing context every time they switch models, and lacking side-by-side reasoning benchmarks.
- **The Architectural & UX Solution:** In `www.integri.app`, one prompt fans out across up to **6 isolated WebSocket lanes** mixing frontier LLMs and RAG-backed Custom Agents in full Light/Dark parity. Heavy ingestion runs entirely off the critical UI path via a **Web Worker GitHub repo packer** (`JSZip` + `js-tiktoken` `1M`-token prioritization via a Vercel Edge proxy) and a **4-step presigned S3 OCR pipeline** with `pdf-lib` export—paired with an R3F/GSAP 3D enterprise site (`enterprise.integri.app`) and a 27-route `@tanstack/react-virtual` memory-calibration admin console.

## 3. Implementation Highlights

- Isolated per-lane WebSocket fan-out across 28 models, 9 providers, Custom Agents & 16kHz PCM voice
- Off-main-thread Web Worker GitHub repo packer (`1,000,000` `cl100k_base` tokens) + 4-step presigned S3 OCR
- 3 Vercel Edge Functions (`proxy-repo` + 14-bot dynamic OG SSR) + RevenueCat/Firebase subscription sync
- 23-card angle-culled R3F 3D feature ring, `6,000px` GSAP refractive glass timeline & 27-route Ops Admin

## 4. Curated Asset Mapping (`integri-ai` + `integri-landing`)

| Case Study Slot               | Source File                                                               | Framing Note                                                                   |
| :---------------------------- | :------------------------------------------------------------------------ | :----------------------------------------------------------------------------- |
| **Hero Poster & Carousel 01** | `integri-landing\integri-landing-main.png`                                | `9.5/10` — Enterprise hero embedding split Dark/Light app UI                   |
| **3D Loop Carousel 02**       | `integri-ai\integri-ai-dark-multiChat.png`                                | `9/10` — 4-column live LLM benchmark (`Grok 4`, `Claude`, `Gemini`, `GPT-5.2`) |
| **3D Loop Carousel 03**       | `integri-landing\integri-landing-highlights.png`                          | `9/10` — 2×2 Isometric Capabilities Bento                                      |
| **3D Loop Carousel 04**       | `integri-landing\integri-landing-story.png`                               | `8.5/10` — Integri Global Memory cross-model architecture                      |
| **3D Loop Carousel 05**       | `integri-ai\integri-ai-light-imageGen.png`                                | `8.5/10` — Light-mode Image Gen Studio & Prompt Gallery                        |
| **3D Loop Carousel 06**       | `integri-ai\integri-ai-dark-model.png`                                    | `8/10` — Custom Agent Deployment Modal                                         |
| **Act 07 Bento Detail**       | `integri-ai\integri-ai-light-multiChat.png` & `integri-ai-dark-blogs.png` | Proves 1:1 Light/Dark design-system discipline _(skip `*-mockup.png` cutouts)_ |
