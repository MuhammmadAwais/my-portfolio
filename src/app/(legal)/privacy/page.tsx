import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalCode,
  LegalList,
  LegalReader,
  LegalSection,
  type LegalHighlight,
  type LegalTocItem,
} from "@/components/layout/legal-reader";
import { SITE_CONFIG } from "@/config/site";
import { EditorialFooter } from "@/features/editorial";
import { buildSubpageJsonLd } from "@/lib/seo/structured-data";

const PRIVACY_DESCRIPTION =
  "How awais-latif.dev handles cookieless analytics, voluntarily submitted contact messages, AI Q&A prompts, hashed IP rate limiting, and your privacy rights.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: PRIVACY_DESCRIPTION,
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.url}/privacy`,
    title: `Privacy Policy | ${SITE_CONFIG.name}`,
    description: PRIVACY_DESCRIPTION,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: `Privacy Policy | ${SITE_CONFIG.name}`,
      },
    ],
  },
};

const PRIVACY_JSON_LD = buildSubpageJsonLd({
  path: "/privacy",
  name: `Privacy Policy | ${SITE_CONFIG.name}`,
  description: PRIVACY_DESCRIPTION,
  breadcrumbName: "Privacy Policy",
});

const PRIVACY_SECTIONS: readonly LegalTocItem[] = [
  { id: "scope", number: "01", title: "Scope & Privacy-First Principles" },
  { id: "contact-data", number: "02", title: "Contact Submissions & Email" },
  { id: "ai-assistant", number: "03", title: "AI Portfolio Assistant" },
  { id: "analytics", number: "04", title: "Cookieless Analytics & Telemetry" },
  {
    id: "rate-limiting",
    number: "05",
    title: "Abuse Prevention & Hashed IP Limits",
  },
  { id: "local-storage", number: "06", title: "Local Browser Preferences" },
  {
    id: "subprocessors",
    number: "07",
    title: "Subprocessors & External Links",
  },
  { id: "rights", number: "08", title: "Retention, Security & Your Rights" },
];

const PRIVACY_HIGHLIGHTS: readonly LegalHighlight[] = [
  {
    label: "Zero Ad Tracking",
    value:
      "No third-party advertising cookies, fingerprinting, or cross-site tracking profiles are ever placed on your device.",
  },
  {
    label: "Irreversible IP Hashing",
    value:
      "Rate limiting hashes request IPs with a truncated SHA-256 digest before storage. Raw client IP addresses are never saved.",
  },
  {
    label: "Explicit Contact Only",
    value:
      "Personal contact details are stored only when you voluntarily submit a message, and removed promptly on request.",
  },
];

const SUBPROCESSORS: readonly {
  provider: string;
  role: string;
  dataHandled: string;
}[] = [
  {
    provider: "Vercel",
    role: "Edge hosting, Web Analytics & Speed Insights",
    dataHandled:
      "Standard HTTP routing metadata and aggregated, cookieless page-view & Core Web Vitals metrics.",
  },
  {
    provider: "Supabase",
    role: "PostgreSQL database with Row-Level Security",
    dataHandled:
      "Voluntary contact form submissions, aggregated project counts, and hashed SHA-256 rate-limit buckets.",
  },
  {
    provider: "Resend / SMTP",
    role: "Transactional email delivery",
    dataHandled:
      "Contact form sender details and message contents strictly for inbox notification and confirmation replies.",
  },
  {
    provider: "Google AI (Gemini)",
    role: "Interactive portfolio Q&A inference",
    dataHandled:
      "Transient question text submitted to /api/ai/ask strictly to stream a real-time portfolio response.",
  },
  {
    provider: "PostHog (Optional)",
    role: "Memory-only interaction telemetry",
    dataHandled:
      "In-memory, non-persistent UI interaction events when configured; zero cookies or localStorage IDs.",
  },
  {
    provider: "Cloudinary & GitHub API",
    role: "Media delivery & public repository metadata",
    dataHandled:
      "Optimized portfolio media delivery and server-cached public GitHub profile statistics.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PRIVACY_JSON_LD),
        }}
      />
      <LegalReader
        titlePrefix="Privacy"
        titleAccent="Policy"
        documentLabel="Legal & Governance"
        summary="This portfolio is engineered privacy-first: cookieless analytics, memory-only optional telemetry, irreversible SHA-256 IP hashing for abuse protection, and personal data storage strictly limited to messages you explicitly choose to send."
        lastUpdated="December 28, 2026"
        effectiveDate="December 2026"
        version="v1.3"
        activePage="privacy"
        sections={PRIVACY_SECTIONS}
        highlights={PRIVACY_HIGHLIGHTS}
        footer={<EditorialFooter sectionPrefix="/" />}
      >
        <LegalSection
          id="scope"
          number="01"
          title="Scope & Privacy-First Principles"
        >
          <p>
            This Privacy Policy explains how Muhammad {SITE_CONFIG.name}{" "}
            (&ldquo;I&rdquo;, &ldquo;me&rdquo;, or &ldquo;my&rdquo;) collects,
            processes, and safeguards information when you visit{" "}
            <Link
              href="/"
              className="text-editorial-text decoration-editorial-elevated hover:text-editorial-accent-bright underline underline-offset-4 transition-colors"
            >
              {SITE_CONFIG.url.replace(/^https?:\/\//, "")}
            </Link>
            , including the Editorial portfolio, the interactive Awais OS
            experience (<LegalCode>/os</LegalCode>), project case studies, and
            associated API endpoints (collectively, the &ldquo;Site&rdquo;).
          </p>
          <p>
            The Site does not require user accounts, does not process payments,
            does not sell or rent personal data, and does not embed behavioral
            advertising networks or third-party remarketing pixels.
          </p>
        </LegalSection>

        <LegalSection
          id="contact-data"
          number="02"
          title="Contact Submissions & Email"
        >
          <p>
            When you voluntarily submit the inquiry form on{" "}
            <Link
              href="/contact"
              className="text-editorial-text decoration-editorial-elevated hover:text-editorial-accent-bright underline underline-offset-4 transition-colors"
            >
              /contact
            </Link>{" "}
            or inside the Awais OS <LegalCode>Contact Me</LegalCode> window (
            <LegalCode>POST /api/contact</LegalCode>), or email{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}`}
              className="text-editorial-accent-bright hover:text-editorial-text font-medium transition-colors"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            directly, the Site processes only the details you provide:
          </p>
          <LegalList
            items={[
              <>
                <strong className="text-editorial-text font-medium">
                  Submitted fields:
                </strong>{" "}
                Your name, email address, optional company or organization name,
                optional subject line, and message content.
              </>,
              <>
                <strong className="text-editorial-text font-medium">
                  Anti-spam validation:
                </strong>{" "}
                Server-side schema validation, an invisible honeypot field, and
                a minimum interaction-time check filter automated bot
                submissions without CAPTCHA tracking cookies.
              </>,
              <>
                <strong className="text-editorial-text font-medium">
                  Storage &amp; delivery:
                </strong>{" "}
                Legitimate submissions are stored in Supabase PostgreSQL behind
                Row-Level Security (RLS) policies and dispatched via Resend or a
                configured transactional SMTP provider so I can review and
                respond personally, plus send a confirmation receipt where
                configured.
              </>,
              <>
                <strong className="text-editorial-text font-medium">
                  Strict purpose limitation:
                </strong>{" "}
                Contact details are used exclusively to respond to your inquiry
                or discuss potential engineering work. You are never added to
                marketing newsletters or third-party mailing lists.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          id="ai-assistant"
          number="03"
          title="AI Portfolio Assistant"
        >
          <p>
            The Site includes an optional interactive AI Q&amp;A experience
            powered by <LegalCode>POST /api/ai/ask</LegalCode> to answer
            questions about my projects, skills, and engineering background.
          </p>
          <LegalList
            items={[
              <>
                Prompts (capped at 500 characters) are streamed to Google&apos;s
                Gemini API (<LegalCode>gemini-2.5-flash</LegalCode>) via the
                Vercel AI SDK — or answered locally by an offline grounded
                fallback when live inference is not configured — solely to
                generate your immediate response.
              </>,
              <>
                Prompts and generated responses are{" "}
                <strong className="text-editorial-text font-medium">
                  not persisted
                </strong>{" "}
                in this Site&apos;s application database, and API responses are
                marked <LegalCode>Cache-Control: no-store</LegalCode>.
              </>,
              <>
                Please do not submit confidential, proprietary, financial, or
                sensitive personal information into the AI Q&amp;A prompt box.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          id="analytics"
          number="04"
          title="Cookieless Analytics & Telemetry"
        >
          <p>
            To understand site performance and ensure fast load times across
            devices, the Site relies strictly on privacy-preserving, cookieless
            measurement:
          </p>
          <LegalList
            items={[
              <>
                <strong className="text-editorial-text font-medium">
                  Vercel Web Analytics &amp; Speed Insights:
                </strong>{" "}
                Collect aggregated, anonymized traffic trends and Core Web
                Vitals (LCP, INP, CLS) without storing persistent cookies or
                tracking visitors across websites.
              </>,
              <>
                <strong className="text-editorial-text font-medium">
                  Optional Memory-Only PostHog Telemetry:
                </strong>{" "}
                Only when an environment key is explicitly configured in
                production, PostHog loads lazily after idle through a
                first-party <LegalCode>/ingest</LegalCode> proxy with{" "}
                <LegalCode>persistence: &quot;memory&quot;</LegalCode>,{" "}
                <LegalCode>autocapture: false</LegalCode>, and session
                recording, surveys, and heatmaps explicitly disabled. Anonymous
                events live solely in volatile page memory for the active tab
                session (such as viewing a case study, opening an OS window,
                downloading a resume, or submitting a contact form) and leave
                zero cookies or local identifiers behind.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          id="rate-limiting"
          number="05"
          title="Abuse Prevention & Hashed IP Limits"
        >
          <p>
            To protect interactive endpoints against automated spam, denial of
            service, and quota abuse — specifically{" "}
            <LegalCode>/api/contact</LegalCode> (5 requests/hour),{" "}
            <LegalCode>/api/ai/ask</LegalCode> (15 requests/hour), and{" "}
            <LegalCode>/api/projects/[slug]/metrics</LegalCode> (30
            requests/hour) — the server extracts the request IP from standard
            proxy headers and immediately computes an{" "}
            <strong className="text-editorial-text font-medium">
              irreversible, truncated SHA-256 hash
            </strong>{" "}
            (24 hex characters) before checking sliding-window rate-limit
            buckets.
          </p>
          <p>
            Raw client IP addresses are never written to application database
            tables. Project view and appreciation counters store only aggregate
            numerical totals per project slug and are never linked to personal
            profiles.
          </p>
        </LegalSection>

        <LegalSection
          id="local-storage"
          number="06"
          title="Local Browser Preferences"
        >
          <p>
            While the Site sets zero advertising or cross-site tracking cookies,
            it uses strictly functional client-side browser storage (
            <LegalCode>localStorage</LegalCode>) on your own device solely to
            preserve interface state you control:
          </p>
          <LegalList
            items={[
              <>
                Color appearance preference (Dark, Light, or System theme via{" "}
                <LegalCode>next-themes</LegalCode>).
              </>,
              <>
                Interactive Awais OS workspace preferences, including window
                positions, fullscreen state, selected wallpaper, and photo
                favorites.
              </>,
              <>
                Case-study appreciation state to prevent duplicate click
                increments in your browser.
              </>,
            ]}
          />
          <p>
            This preference data remains exclusively in your browser and can be
            inspected or cleared at any time through your browser&apos;s site
            data controls.
          </p>
        </LegalSection>

        <LegalSection
          id="subprocessors"
          number="07"
          title="Subprocessors & External Links"
        >
          <p>
            The Site operates on reputable third-party cloud infrastructure
            providers strictly necessary to host, deliver, and secure the
            experience:
          </p>

          {/* Clean Hairline Subprocessor Specification Table */}
          <div className="border-editorial-elevated mt-5 overflow-x-auto border-y">
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-editorial-elevated text-editorial-text-500 border-b font-mono text-[11px] tracking-[0.14em] uppercase">
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Provider
                  </th>
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Role
                  </th>
                  <th scope="col" className="py-3 font-medium">
                    Data Processed
                  </th>
                </tr>
              </thead>
              <tbody className="divide-editorial-elevated divide-y">
                {SUBPROCESSORS.map((row) => (
                  <tr key={row.provider}>
                    <td className="text-editorial-text py-3.5 pr-4 align-top font-medium whitespace-nowrap">
                      {row.provider}
                    </td>
                    <td className="text-editorial-text-600 py-3.5 pr-4 align-top">
                      {row.role}
                    </td>
                    <td className="text-editorial-text-700 py-3.5 align-top leading-relaxed">
                      {row.dataHandled}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="pt-2">
            External links on this Site — including GitHub, LinkedIn, Instagram,
            WhatsApp, and live client project deployments — lead to independent
            platforms governed by their own privacy policies and terms.
          </p>
        </LegalSection>

        <LegalSection
          id="rights"
          number="08"
          title="Retention, Security & Your Rights"
        >
          <p>
            Contact messages are retained only for as long as reasonably
            necessary to respond to your inquiry, maintain records of
            professional correspondence, or comply with legal obligations. All
            traffic is encrypted in transit over HTTPS/TLS, and database tables
            enforce strict Row-Level Security with server-only service
            credentials.
          </p>
          <p>
            Depending on your jurisdiction — including under the EU/UK GDPR,
            CCPA/CPRA, and comparable privacy laws — you have the right to
            request access to, correction of, export of, or permanent deletion
            of any personal information you submitted through this Site.
          </p>
          <p>
            This Site is intended for professional and general audiences and is
            not directed to children under 13 (or the minimum digital consent
            age in your jurisdiction). Material updates to this policy will be
            reflected by updating the &ldquo;Last Updated&rdquo; date at the top
            of this document.
          </p>
          <p>
            To exercise any privacy right or request permanent deletion of a
            previous submission, email{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Privacy%20Data%20Request`}
              className="text-editorial-accent-bright hover:text-editorial-text font-medium transition-colors"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            from the address used in your inquiry. Valid requests are fulfilled
            within 30 days.
          </p>
        </LegalSection>
      </LegalReader>
    </>
  );
}
