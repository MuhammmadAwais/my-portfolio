import type { Metadata } from "next";
import { LegalReader } from "@/components/layout/legal-reader";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms & Proprietary License",
  description:
    "Proprietary source-code license and permitted evaluation terms for Muhammad Awais Latif's portfolio.",
};

export default function TermsPage() {
  return (
    <LegalReader
      title="Terms & Proprietary License"
      subtitle="Source code, interactive UI patterns, architecture, and portfolio media are protected under proprietary copyright."
      lastUpdated="December 9, 2026"
      activePage="terms"
    >
      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          1. Proprietary Ownership
        </h2>
        <p>
          Copyright &copy; 2026 {SITE_CONFIG.name}. All Rights Reserved. All
          source code, architectural documentation, visual compositions, and
          written content in this repository and site belong exclusively to{" "}
          {SITE_CONFIG.name}.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          2. Permitted Inspection Scope
        </h2>
        <p>
          Permission is granted solely to view and inspect this portfolio and
          its source code for personal, educational, or recruiter/hiring
          evaluation purposes.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          3. Strict Restrictions
        </h2>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            You may not copy, reproduce, modify, merge, publish, distribute,
            sublicense, or sell copies of this software in whole or in part.
          </li>
          <li>
            You may not deploy, self-host, or operate this software in
            commercial, institutional, or competitive environments without prior
            written authorization from {SITE_CONFIG.name}.
          </li>
          <li>
            You may not scrape, clone, or extract core designs and assets to
            publish derivative templates or competing portfolios.
          </li>
        </ul>
      </section>

      <section className="space-y-2">
        <h2 className="text-text-primary text-base font-semibold">
          4. Disclaimer
        </h2>
        <p>
          This software and interactive website are provided &ldquo;as
          is&rdquo;, without warranty of any kind, express or implied. Licensing
          inquiries may be directed to{" "}
          <a
            href={`mailto:${SITE_CONFIG.email}`}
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
