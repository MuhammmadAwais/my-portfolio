import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const SOURCE_ROOT = "C:/Users/Prime/Downloads/projects";
const OUTPUT_ROOT = path.resolve(process.cwd(), "public/assets/projects");

const TARGET_W = 1600;
const TARGET_H = 1000;

/**
 * Automated 16:10 (.webp) normalization manifest across all 5 portfolio slots.
 * - `mode: "fit"`         -> zero UI clipping: auto-samples the screenshot's own edge
 *                            color (or uses `bg`) and fits cleanly into 1600x1000 (16:10)
 * - `mode: "tall-scroll"` -> preserve full height (width 1400) for vertical scroll-scrub
 */
const MANIFEST = [
  // ── 01 · Integri AI Ecosystem ──────────────────────────────────────────────
  {
    slug: "integri-ai",
    out: "landing-hero.webp",
    src: "integri-landing/integri-landing-main.png",
    extract: { left: 332, top: 224, width: 1254, height: 1142 },
    mode: "fit",
    bg: { r: 12, g: 12, b: 18, alpha: 1 },
  },
  {
    slug: "integri-ai",
    out: "app-multichat.webp",
    src: "integri-ai/integri-ai-dark-multiChat.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
    bg: { r: 10, g: 10, b: 12, alpha: 1 },
  },
  {
    slug: "integri-ai",
    out: "landing-highlights.webp",
    src: "integri-landing/integri-landing-highlights.png",
    extract: { left: 602, top: 224, width: 714, height: 1136 },
    mode: "fit",
    bg: { r: 10, g: 10, b: 16, alpha: 1 },
  },
  {
    slug: "integri-ai",
    out: "landing-memory.webp",
    src: "integri-landing/integri-landing-story.png",
    extract: { left: 384, top: 224, width: 1150, height: 1140 },
    mode: "fit",
    bg: { r: 10, g: 10, b: 16, alpha: 1 },
  },
  {
    slug: "integri-ai",
    out: "app-imagegen.webp",
    src: "integri-ai/integri-ai-light-imageGen.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
  },
  {
    slug: "integri-ai",
    out: "app-agents.webp",
    src: "integri-ai/integri-ai-dark-model.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
    bg: { r: 10, g: 10, b: 12, alpha: 1 },
  },
  {
    slug: "integri-ai",
    out: "app-blogs.webp",
    src: "integri-ai/integri-ai-dark-blogs.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
    bg: { r: 10, g: 10, b: 12, alpha: 1 },
  },

  // ── 02 · Ride With Pals Ecosystem ──────────────────────────────────────────
  {
    slug: "ride-with-pals",
    out: "map-clubs.webp",
    src: "Ride with Pals/FireShot Capture 059 -  - [ride-with-pals.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "ride-with-pals",
    out: "onboarding-split.webp",
    src: "Ride with Pals/FireShot Capture 066 - Ride With Pals — Move Together - [ride-with-pals.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "ride-with-pals",
    out: "explore-grid.webp",
    src: "Ride with Pals/FireShot Capture 058 -  - [ride-with-pals.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "ride-with-pals",
    out: "schedule.webp",
    src: "Ride with Pals/FireShot Capture 062 -  - [ride-with-pals.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "ride-with-pals",
    out: "club-admin.webp",
    src: "Ride with Pals/FireShot Capture 076 -  - [ride-with-pals.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "ride-with-pals",
    out: "stripe-payouts.webp",
    src: "Ride with Pals/FireShot Capture 088 -  - [ride-with-pals.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "ride-with-pals",
    out: "cornisas-tall.webp",
    src: "Ride with Pals/FireShot Capture 061 -  - [ride-with-pals.vercel.app].png",
    mode: "tall-scroll",
  },

  // ── 03 · Zentris (Full-Stack Multimodal AI) ────────────────────────────────
  {
    slug: "zentris",
    out: "forge-whiteboard.webp",
    src: "Zentris/FireShot Capture 034 - Forge Studio - Multimodal Whiteboard Tutor - [zentris-beige.vercel.app].png",
    trimRight: 16,
    mode: "fit",
    bg: { r: 7, g: 7, b: 9, alpha: 1 },
    patch: "zentris-grammarly",
  },
  {
    slug: "zentris",
    out: "dashboard.webp",
    src: "Zentris/FireShot Capture 032 - Zentris - Multimodal AI Educational Platform - [zentris-beige.vercel.app].png",
    trimRight: 16,
    mode: "fit",
    patch: "zentris-email",
  },
  {
    slug: "zentris",
    out: "career-budget.webp",
    src: "Zentris/FireShot Capture 040 - Career Guide - Zentris - [zentris-beige.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "zentris",
    out: "career-risk.webp",
    src: "Zentris/FireShot Capture 041 - Career Guide - Zentris - [zentris-beige.vercel.app].png",
    mode: "fit",
    bg: { r: 10, g: 10, b: 14, alpha: 1 },
  },
  {
    slug: "zentris",
    out: "auth-glass.webp",
    src: "Zentris/FireShot Capture 047 - Zentris - Multimodal AI Educational Platform - [zentris-beige.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "zentris",
    out: "viva-rubric-tall.webp",
    src: "Zentris/FireShot Capture 046 - Zentris - Multimodal AI Educational Platform - [zentris-beige.vercel.app].png",
    mode: "tall-scroll",
  },

  // ── 04 · AutoNexa (Full-Stack Sealed-Bid Vehicle Exchange) ─────────────────
  {
    slug: "autonexa",
    out: "hero-valuation.webp",
    src: "Car Bidding Marketplace/FireShot Capture 048 - AutoNexa - Canada's 24h Wholesale Vehicle Exchange - [camp-amber.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "autonexa",
    out: "admin-moderation.webp",
    src: "Car Bidding Marketplace/FireShot Capture 056 - Listing Moderation Queue - AutoNexa Administration - [camp-amber.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "autonexa",
    out: "seller-dashboard.webp",
    src: "Car Bidding Marketplace/FireShot Capture 057 - Seller Dashboard - AutoNexa - [camp-amber.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "autonexa",
    out: "trust-matrix.webp",
    src: "Car Bidding Marketplace/FireShot Capture 053 - AutoNexa - Canada's 24h Wholesale Vehicle Exchange - [camp-amber.vercel.app].png",
    mode: "fit",
    bg: { r: 250, g: 246, b: 241, alpha: 1 },
  },
  {
    slug: "autonexa",
    out: "about-metrics.webp",
    src: "Car Bidding Marketplace/FireShot Capture 049 - AutoNexa - Canada's 24h Wholesale Vehicle Exchange - [camp-amber.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "autonexa",
    out: "auth-split.webp",
    src: "Car Bidding Marketplace/FireShot Capture 054 - Sign in - AutoNexa - [camp-amber.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },

  // ── 05 · Conversion & Motion Lab (DB10, Nexar Dispatch, Lotessa, Mr Dentist)
  {
    slug: "conversion-motion-lab",
    out: "db10-journey.webp",
    src: "db10/db10-journey.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
  },
  {
    slug: "conversion-motion-lab",
    out: "db10-artist.webp",
    src: "db10/db10-artisit.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
  },
  {
    slug: "conversion-motion-lab",
    out: "db10-nav.webp",
    src: "db10/db10-navmodel.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
  },
  {
    slug: "conversion-motion-lab",
    out: "nexar-hero.webp",
    src: "Nexar Dispatch/FireShot Capture 013 - Nexar Dispatch - [www.nexardispatch.com].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "conversion-motion-lab",
    out: "nexar-highway.webp",
    src: "Nexar Dispatch/FireShot Capture 016 - Nexar Dispatch - [www.nexardispatch.com].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "conversion-motion-lab",
    out: "nexar-workflow-tall.webp",
    src: "Nexar Dispatch/FireShot Capture 014 - Nexar Dispatch - [www.nexardispatch.com].png",
    mode: "tall-scroll",
  },
  {
    slug: "conversion-motion-lab",
    out: "lotessa-hero.webp",
    src: "lotessa/lotessa-main.png",
    extract: { left: 244, top: 432, width: 1432, height: 720 },
    mode: "fit",
  },
  {
    slug: "conversion-motion-lab",
    out: "lotessa-bento.webp",
    src: "lotessa/lotessa-bintoGrid.png",
    extract: { left: 472, top: 224, width: 976, height: 1138 },
    mode: "fit",
    bg: { r: 248, g: 246, b: 243, alpha: 1 },
  },
  {
    slug: "conversion-motion-lab",
    out: "mrdentist-hero.webp",
    src: "Mr Dentist/FireShot Capture 019 - Mr. Dentist — Family, Cosmetic & Implant Dentistry in San Antonio, _ - [novasmile-main.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
  {
    slug: "conversion-motion-lab",
    out: "mrdentist-video.webp",
    src: "Mr Dentist/FireShot Capture 020 - Mr. Dentist — Family, Cosmetic & Implant Dentistry in San Antonio, _ - [novasmile-main.vercel.app].png",
    trimRight: 16,
    mode: "fit",
  },
];

function buildZentrisEmailPatch() {
  return Buffer.from(
    `<svg width="168" height="22" xmlns="http://www.w3.org/2000/svg">
      <rect width="168" height="22" rx="3" fill="#131317" />
      <text x="2" y="15" font-family="system-ui, -apple-system, sans-serif" font-size="11.5" fill="#7c7d88">awais@zentris.ai</text>
    </svg>`
  );
}

function buildZentrisGrammarlyPatch() {
  return Buffer.from(
    `<svg width="48" height="36" xmlns="http://www.w3.org/2000/svg">
      <rect width="48" height="36" rx="8" fill="#151519" />
      <text x="1" y="25" font-family="system-ui, -apple-system, sans-serif" font-size="12" fill="#6f707c">line)</text>
    </svg>`
  );
}

async function sampleEdgeColor(buf) {
  const { data, info } = await sharp(buf)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const pts = [
    [4, 4],
    [w - 5, 4],
    [4, h - 5],
    [w - 5, h - 5],
  ];
  let r = 0,
    g = 0,
    b = 0;
  for (const [x, y] of pts) {
    const idx = (y * w + x) * 4;
    r += data[idx];
    g += data[idx + 1];
    b += data[idx + 2];
  }
  return {
    r: Math.round(r / pts.length),
    g: Math.round(g / pts.length),
    b: Math.round(b / pts.length),
    alpha: 1,
  };
}

async function processItem(item) {
  const srcPath = path.join(SOURCE_ROOT, item.src);
  if (!fs.existsSync(srcPath)) {
    throw new Error(`Missing source file: ${srcPath}`);
  }

  const outDir = path.join(OUTPUT_ROOT, item.slug);
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, item.out);

  let img = sharp(srcPath);
  const meta = await img.metadata();

  if (item.patch === "zentris-email") {
    img = img.composite([
      { input: buildZentrisEmailPatch(), left: 66, top: 856 },
    ]);
  } else if (item.patch === "zentris-grammarly") {
    img = img.composite([
      { input: buildZentrisGrammarlyPatch(), left: 896, top: 706 },
    ]);
  }

  if (item.patch) {
    img = sharp(await img.png().toBuffer());
  }

  if (item.extract) {
    img = img.extract(item.extract);
  } else if (item.trimRight && meta.width && meta.height) {
    img = img.extract({
      left: 0,
      top: 0,
      width: meta.width - item.trimRight,
      height: meta.height,
    });
  }

  const croppedBuf = await img.png().toBuffer();

  if (item.mode === "fit") {
    const bg = item.bg ?? (await sampleEdgeColor(croppedBuf));
    const info = await sharp(croppedBuf)
      .resize(TARGET_W, TARGET_H, {
        fit: "contain",
        background: bg,
        kernel: sharp.kernel.lanczos3,
      })
      .webp({ quality: 86, effort: 5 })
      .toFile(outPath);
    console.log(
      `[OK] ${item.slug}/${item.out.padEnd(24)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`
    );
  } else if (item.mode === "tall-scroll") {
    const info = await sharp(croppedBuf)
      .resize({
        width: 1400,
        withoutEnlargement: true,
        kernel: sharp.kernel.lanczos3,
      })
      .webp({ quality: 86, effort: 5 })
      .toFile(outPath);
    console.log(
      `[OK] ${item.slug}/${item.out.padEnd(24)} ${info.width}x${info.height}  ${(info.size / 1024).toFixed(1)} KB`
    );
  }
}

async function main() {
  console.log(
    `Normalizing ${MANIFEST.length} project assets into ${OUTPUT_ROOT}...`
  );
  for (const item of MANIFEST) {
    await processItem(item);
  }
  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
