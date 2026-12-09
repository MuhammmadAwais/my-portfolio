import type { Metadata } from "next";
import { LegalReader } from "@/components/layout/legal-reader";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Cookieless telemetry, hashed IP rate limiting, and contact message privacy practices for Muhammad Awais Latif's portfolio.",
};

export default function PrivacyPage() {
  return (
    <LegalReader
      title="Privacy Policy"
      subtitle="Built privacy-first with cookieless memory-only analytics, non-reversible IP hashing for abuse prevention, and explicit user-initiated contact storage."
      lastUpdated="December 9, 2026"
      activePage="privacy"
    >
      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          1. Cookieless Web Analytics
        </h2>
        <p>
          This portfolio uses Vercel Web Analytics, Vercel Speed Insights, and
          optional lazy-loaded PostHog configured strictly with{" "}
          <code className="font-mono">persistence: &quot;memory&quot;</code> and{" "}
          <code className="font-mono">autocapture: false</code>. No third-party
          advertising cookies or cross-site tracking identifiers are stored on
          your device.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          2. Contact Submissions &amp; Auto-Replies
        </h2>
        <p>
          When you voluntarily submit the message form inside{" "}
          <code className="font-mono">Contact Me</code>, your name, email
          address, subject, and message are stored in Supabase PostgreSQL behind
          Row-Level Security and dispatched via our configured transactional
          email provider so I can respond personally.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          3. Rate Limiting &amp; Abuse Protection
        </h2>
        <p>
          To protect AI Q&amp;A (<code className="font-mono">/api/ai/ask</code>
          ), contact submission (<code className="font-mono">/api/contact</code>
          ), and appreciation counters, request IPs are irreversibly hashed
          using a truncated SHA-256 digest before checking PostgreSQL rate-limit
          buckets. Raw client IP addresses are never persisted to database
          tables.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          4. Data Deletion &amp; Contact
        </h2>
        <p>
          To request removal of any contact message you previously submitted,
          email{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}?subject=Privacy%20Data%20Request`}
            className="text-os-accent font-medium hover:underline"
          >
            {SITE_CONFIG.email}
          </a>
          .
        </p>
      </section>
    </LegalReader>
  );
}
