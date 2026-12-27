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

const TERMS_DESCRIPTION =
  "Terms of use, proprietary source-code license, permitted evaluation scope, acceptable conduct, and liability disclaimers for Awais Latif's portfolio.";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: TERMS_DESCRIPTION,
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    type: "website",
    url: `${SITE_CONFIG.url}/terms`,
    title: `Terms & Conditions | ${SITE_CONFIG.name}`,
    description: TERMS_DESCRIPTION,
    images: [
      {
        url: SITE_CONFIG.ogImage,
        width: 1200,
        height: 630,
        alt: `Terms & Conditions | ${SITE_CONFIG.name}`,
      },
    ],
  },
};

const TERMS_JSON_LD = buildSubpageJsonLd({
  path: "/terms",
  name: `Terms & Conditions | ${SITE_CONFIG.name}`,
  description: TERMS_DESCRIPTION,
  breadcrumbName: "Terms & Conditions",
});

const TERMS_SECTIONS: readonly LegalTocItem[] = [
  { id: "acceptance", number: "01", title: "Acceptance & Scope of Terms" },
  {
    id: "ownership",
    number: "02",
    title: "Intellectual Property & Proprietary License",
  },
  { id: "permitted-use", number: "03", title: "Permitted Evaluation Scope" },
  {
    id: "restrictions",
    number: "04",
    title: "Strict Restrictions & Acceptable Use",
  },
  {
    id: "ai-and-content",
    number: "05",
    title: "AI Assistant & Informational Disclaimers",
  },
  { id: "third-party", number: "06", title: "Third-Party Marks & Links" },
  {
    id: "liability",
    number: "07",
    title: "Warranties & Limitation of Liability",
  },
  {
    id: "general",
    number: "08",
    title: "Changes, Severability & Licensing Inquiries",
  },
];

const TERMS_HIGHLIGHTS: readonly LegalHighlight[] = [
  {
    label: "Proprietary Source Code",
    value:
      "All original code, UI architecture, 3D scenes, and brand assets are copyrighted and owned exclusively by Muhammad Awais Latif.",
  },
  {
    label: "Evaluation Permitted",
    value:
      "Recruiters, clients, and peers may freely explore the site, download the resume, and inspect public code for hiring or learning.",
  },
  {
    label: "No Redistribution",
    value:
      "Copying, cloning, reselling, self-hosting, or publishing derivative templates without written authorization is strictly prohibited.",
  },
];

const RIGHTS_MATRIX: readonly {
  category: string;
  status: "Permitted" | "Prohibited";
  details: string;
}[] = [
  {
    category: "Portfolio & Hiring Review",
    status: "Permitted",
    details:
      "Browsing pages, testing interactive OS/3D demos, downloading the published resume, and inspecting visible code for recruitment or client evaluation.",
  },
  {
    category: "Personal Study & Linking",
    status: "Permitted",
    details:
      "Sharing direct links to case studies or reading public code snippets purely for personal educational reference with proper attribution.",
  },
  {
    category: "Copying & Derivative Templates",
    status: "Prohibited",
    details:
      "Copying, modifying, redistributing, sublicensing, or repackaging source code, layouts, or visual compositions into competing portfolios or templates.",
  },
  {
    category: "Commercial Deployment & Scraping",
    status: "Prohibited",
    details:
      "Self-hosting this codebase, extracting assets via automated scrapers, or bypassing rate limits on site APIs without prior written permission.",
  },
];

export default function TermsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(TERMS_JSON_LD),
        }}
      />
      <LegalReader
        titlePrefix="Terms &"
        titleAccent="Conditions"
        documentLabel="Proprietary License & Terms of Use"
        summary="These Terms govern your access to awais-latif.dev, its interactive macOS and Editorial experiences, published case studies, and proprietary source code. Inspection for hiring and evaluation is warmly welcomed; unauthorized reproduction or deployment is prohibited."
        lastUpdated="December 27, 2026"
        effectiveDate="December 2026"
        version="v1.2"
        activePage="terms"
        sections={TERMS_SECTIONS}
        highlights={TERMS_HIGHLIGHTS}
        footer={<EditorialFooter sectionPrefix="/" />}
      >
        <LegalSection
          id="acceptance"
          number="01"
          title="Acceptance & Scope of Terms"
        >
          <p>
            By accessing or using{" "}
            <Link
              href="/"
              className="text-editorial-text decoration-editorial-elevated hover:text-editorial-accent-bright underline underline-offset-4 transition-colors"
            >
              {SITE_CONFIG.url.replace(/^https?:\/\//, "")}
            </Link>
            , including the Editorial showcase, interactive Awais OS desktop and
            mobile interfaces (<LegalCode>/os</LegalCode>), downloadable resume,
            case studies, interactive APIs, and associated source repository
            (collectively, the &ldquo;Site&rdquo; and &ldquo;Software&rdquo;),
            you agree to be bound by these Terms &amp; Conditions.
          </p>
          <p>
            If you do not agree to these Terms, please discontinue use of the
            Site and refrain from inspecting or interacting with its source code
            or services. Use of the Site is also subject to our{" "}
            <Link
              href="/privacy"
              className="text-editorial-accent-bright hover:text-editorial-text font-medium transition-colors"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </LegalSection>

        <LegalSection
          id="ownership"
          number="02"
          title="Intellectual Property & Proprietary License"
        >
          <p>
            Copyright &copy; 2026 Muhammad {SITE_CONFIG.name}. All Rights
            Reserved. Except where explicitly credited to third parties or
            governed by upstream open-source library licenses, all original
            source code, Liquid Glass window systems, 3D WebGL compositions,
            typography systems, architectural documentation, custom brand marks
            (<LegalCode>AWAIS°</LegalCode>), studio photography, and written
            case studies on this Site are the exclusive proprietary intellectual
            property of Muhammad {SITE_CONFIG.name} (&ldquo;Author&rdquo;).
          </p>
          <p>
            Nothing in these Terms transfers ownership or grants an open-source
            license to the Software. All rights not expressly granted below are
            strictly reserved by the Author.
          </p>
        </LegalSection>

        <LegalSection
          id="permitted-use"
          number="03"
          title="Permitted Evaluation Scope"
        >
          <p>
            The Author grants you a limited, revocable, non-exclusive,
            non-transferable license solely to:
          </p>
          <LegalList
            items={[
              <>
                Access and interact with the live Site across desktop and mobile
                browsers for personal browsing, technical due diligence, or
                hiring/freelance evaluation.
              </>,
              <>
                Download or print the published resume (
                <LegalCode>resume.pdf</LegalCode>) for recruitment, engineering
                review, or client vetting.
              </>,
              <>
                View and inspect publicly accessible repository source code
                strictly for personal, educational, or recruiter/client
                evaluation purposes.
              </>,
            ]}
          />

          {/* Scannable Permitted vs Prohibited Matrix */}
          <div className="border-editorial-elevated mt-6 overflow-x-auto border-y">
            <table className="w-full min-w-[500px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-editorial-elevated text-editorial-text-500 border-b font-mono text-[11px] tracking-[0.14em] uppercase">
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Activity
                  </th>
                  <th scope="col" className="py-3 pr-4 font-medium">
                    Status
                  </th>
                  <th scope="col" className="py-3 font-medium">
                    Scope
                  </th>
                </tr>
              </thead>
              <tbody className="divide-editorial-elevated divide-y">
                {RIGHTS_MATRIX.map((row) => (
                  <tr key={row.category}>
                    <td className="text-editorial-text py-3.5 pr-4 align-top font-medium whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-3.5 pr-4 align-top whitespace-nowrap">
                      <span
                        className={
                          row.status === "Permitted"
                            ? "text-terminal-green font-mono text-[11px] font-medium tracking-wider uppercase"
                            : "text-os-danger font-mono text-[11px] font-medium tracking-wider uppercase"
                        }
                      >
                        {row.status}
                      </span>
                    </td>
                    <td className="text-editorial-text-700 py-3.5 align-top leading-relaxed">
                      {row.details}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </LegalSection>

        <LegalSection
          id="restrictions"
          number="04"
          title="Strict Restrictions & Acceptable Use"
        >
          <p>
            Without prior written authorization signed by the Author, you agree
            that you will{" "}
            <strong className="text-editorial-text font-medium">not</strong>:
          </p>
          <LegalList
            items={[
              <>
                Copy, reproduce, modify, merge, publish, distribute, sublicense,
                or sell copies of the Software, design system, or Site assets in
                whole or in part.
              </>,
              <>
                Deploy, self-host, or operate the Software in commercial,
                institutional, agency, or competitive production environments,
                or republish derivative portfolio templates derived from this
                work.
              </>,
              <>
                Use automated scrapers, bots, or extraction tools to harvest
                site media, photography, copy, or architectural diagrams, or
                attempt to circumvent rate limits on{" "}
                <LegalCode>/api/contact</LegalCode>,{" "}
                <LegalCode>/api/ai/ask</LegalCode>,{" "}
                <LegalCode>/api/github</LegalCode>, or{" "}
                <LegalCode>/api/projects/[slug]/metrics</LegalCode>.
              </>,
              <>
                Submit unlawful, harassing, defamatory, malicious, deceptive, or
                spam content through the contact form or AI Q&amp;A interface,
                or attempt to probe, disrupt, or compromise Site infrastructure.
              </>,
            ]}
          />
        </LegalSection>

        <LegalSection
          id="ai-and-content"
          number="05"
          title="AI Assistant & Informational Disclaimers"
        >
          <p>
            Interactive answers generated through{" "}
            <LegalCode>/api/ai/ask</LegalCode> are automated summaries provided
            strictly for convenience. AI-generated text may occasionally omit
            context or contain inaccuracies and does not constitute a legally
            binding representation, formal quotation, or contractual warranty.
          </p>
          <p>
            Case study metrics, architecture write-ups, and availability
            indicators are presented for informational portfolio evaluation
            only. Visiting this Site or sending a contact message does not
            establish an employment, consulting, agency, or client-contractor
            relationship unless and until a separate written agreement is
            executed by both parties.
          </p>
        </LegalSection>

        <LegalSection
          id="third-party"
          number="06"
          title="Third-Party Marks & Links"
        >
          <p>
            All third-party trademarks, product names, logos, and technology
            icons appearing in project showcases or the skills matrix (such as
            React, Next.js, TypeScript, Supabase, Vercel, Stripe, or client
            brand identities) remain the property of their respective owners and
            are displayed solely to accurately attribute engineering experience
            and completed work.
          </p>
          <p>
            The Site includes outbound links to external destinations including
            GitHub, LinkedIn, Instagram, WhatsApp, and live client websites. I
            do not control and assume no responsibility for the uptime,
            security, content, or policies of external third-party websites.
          </p>
        </LegalSection>

        <LegalSection
          id="liability"
          number="07"
          title="Warranties & Limitation of Liability"
        >
          <p>
            The Site, interactive demos, AI assistant, and Software are provided
            strictly{" "}
            <strong className="text-editorial-text font-medium">
              &ldquo;as is&rdquo;
            </strong>{" "}
            and{" "}
            <strong className="text-editorial-text font-medium">
              &ldquo;as available&rdquo;
            </strong>
            , without warranty of any kind, express or implied, including
            without limitation implied warranties of merchantability, fitness
            for a particular purpose, continuous availability, accuracy, or
            non-infringement.
          </p>
          <p>
            To the fullest extent permitted by applicable law, in no event shall
            Muhammad {SITE_CONFIG.name} be liable for any direct, indirect,
            incidental, special, exemplary, or consequential damages (including
            loss of data, profits, or business interruption) arising out of or
            in connection with your access to, use of, or inability to use the
            Site or Software, even if advised of the possibility of such
            damages.
          </p>
        </LegalSection>

        <LegalSection
          id="general"
          number="08"
          title="Changes, Severability & Licensing Inquiries"
        >
          <p>
            I may revise these Terms from time to time to reflect updates to the
            Site, legal standards, or underlying technologies. Material
            revisions take effect upon publication with an updated &ldquo;Last
            Updated&rdquo; date; continued use of the Site after updates
            constitutes acceptance of the revised Terms.
          </p>
          <p>
            If any provision of these Terms is held invalid or unenforceable by
            a competent authority, the remaining provisions shall continue in
            full force and effect. Any concern or dispute arising from these
            Terms shall first be addressed in good faith via direct written
            notice before initiating formal proceedings.
          </p>
          <p>
            For written licensing permissions, commercial inquiries, takedown
            notices, or legal questions, contact{" "}
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=Terms%20%26%20Licensing%20Inquiry`}
              className="text-editorial-accent-bright hover:text-editorial-text font-medium transition-colors"
            >
              {SITE_CONFIG.email}
            </a>{" "}
            or use the{" "}
            <Link
              href="/contact"
              className="text-editorial-text decoration-editorial-elevated hover:text-editorial-accent-bright underline underline-offset-4 transition-colors"
            >
              dedicated contact page
            </Link>
            .
          </p>
        </LegalSection>
      </LegalReader>
    </>
  );
}
