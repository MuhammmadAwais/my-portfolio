#!/usr/bin/env node
/**
 * IndexNow instant-indexing ping for Bing, ChatGPT Search, Yandex & partners.
 * Usage:
 *   npm run seo:indexnow            # Submit all canonical URLs after Vercel production deploy
 *   node scripts/ping-indexnow.mjs --dry-run
 */

const SITE_HOST = "awais-latif.dev";
const SITE_ORIGIN = `https://${SITE_HOST}`;
const INDEXNOW_KEY =
  process.env.INDEXNOW_KEY?.trim() || "c8e4b2a97f1d46e3905ab8d2e14f7c63";
const KEY_LOCATION = `${SITE_ORIGIN}/${INDEXNOW_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";

const PROJECT_SLUGS = [
  "integri-ai",
  "ride-with-pals",
  "zentris",
  "autonexa",
  "conversion-motion-lab",
];

const URL_LIST = [
  SITE_ORIGIN,
  `${SITE_ORIGIN}/os`,
  `${SITE_ORIGIN}/skills`,
  `${SITE_ORIGIN}/contact`,
  `${SITE_ORIGIN}/privacy`,
  `${SITE_ORIGIN}/terms`,
  ...PROJECT_SLUGS.flatMap((slug) => [
    `${SITE_ORIGIN}/projects/${slug}`,
    `${SITE_ORIGIN}/projects/${slug}/case-study`,
  ]),
];

const payload = {
  host: SITE_HOST,
  key: INDEXNOW_KEY,
  keyLocation: KEY_LOCATION,
  urlList: URL_LIST,
};

const isDryRun = process.argv.includes("--dry-run");

if (isDryRun) {
  console.log("[IndexNow DRY RUN] Endpoint:", ENDPOINT);
  console.log(JSON.stringify(payload, null, 2));
  process.exit(0);
}

const response = await fetch(ENDPOINT, {
  method: "POST",
  headers: {
    "Content-Type": "application/json; charset=utf-8",
  },
  body: JSON.stringify(payload),
});

if (response.ok || response.status === 202) {
  console.log(
    `[IndexNow OK] HTTP ${response.status} — submitted ${URL_LIST.length} URLs for ${SITE_HOST}`
  );
  process.exit(0);
}

const body = await response.text().catch(() => "");
console.error(
  `[IndexNow FAILED] HTTP ${response.status}: ${body || response.statusText}`
);
process.exit(1);
