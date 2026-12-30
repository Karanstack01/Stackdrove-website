import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms and conditions governing use of the StackDrove public website, inquiry submissions, intellectual property, and consulting engagements.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <p className="font-code text-xs font-medium tracking-[0.04em] text-brand-text">
            Legal &amp; Governance
          </p>
          <h1 className="font-heading mt-3 text-3xl font-medium text-ink sm:text-4xl">
            Terms &amp; Conditions
          </h1>
          <p className="mt-3 text-sm text-muted">
            Applies to {SITE_CONFIG.company} ({SITE_CONFIG.websiteUrl}). Last updated December 2026.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl divide-y divide-line px-5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base lg:px-8">
          <div className="pb-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              1. Website Purpose &amp; Scope
            </h2>
            <p className="mt-2.5">
              This website provides informational previews, architecture concepts,
              and contact channels for {SITE_CONFIG.company}, founded by{" "}
              {SITE_CONFIG.founder} in {SITE_CONFIG.location}. Interactive
              dashboards, sample metrics, and workflow previews displayed on this
              site use anonymized illustrative data for demonstration purposes
              only and do not represent live client records.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              2. No Binding Offer Without Written Agreement
            </h2>
            <p className="mt-2.5">
              Submitting a Discovery Call request or Business Inquiry does not
              create a client-consultant contract, guaranteed timeline, or price
              quote. Custom engineering engagements are governed solely by a
              mutually signed Statement of Work (SOW), proposal, or service
              agreement specifying scope, milestones, pricing, and deliverables.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              3. Intellectual Property
            </h2>
            <p className="mt-2.5">
              All {SITE_CONFIG.company} trademarks, wordmarks, brand graphics,
              written copy, custom illustrations, and website source code belong
              to {SITE_CONFIG.company} unless stated otherwise. You may not copy,
              scrape, redistribute, or republish site content or branding for
              commercial purposes without prior written permission.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              4. Acceptable Use
            </h2>
            <p className="mt-2.5">
              You agree not to submit false, unlawful, malicious, or automated
              spam inquiries, probe website infrastructure, or attempt to
              interfere with site availability or security controls.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              5. Limitation of Liability &amp; Disclaimer
            </h2>
            <p className="mt-2.5">
              Information on this site is provided &ldquo;as is&rdquo; without
              warranties of completeness or fitness for a specific business use.
              To the extent permitted by applicable law, {SITE_CONFIG.company}{" "}
              is not liable for indirect or consequential losses arising from
              reliance on informational content published on this website.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              6. Governing Law &amp; Jurisdiction
            </h2>
            <p className="mt-2.5">
              These Terms are governed by the laws of India, including the
              Information Technology Act, 2000. Any disputes arising solely from
              use of this website are subject to the competent courts of New
              Delhi, India.
            </p>
          </div>

          <div className="pt-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              7. Related Policies &amp; Contact
            </h2>
            <p className="mt-2.5">
              Review our{" "}
              <Link href="/privacy" className="font-medium text-brand-text underline underline-offset-2">
                Privacy &amp; Cookie Policy
              </Link>{" "}
              and{" "}
              <Link href="/refund" className="font-medium text-brand-text underline underline-offset-2">
                Refund Policy
              </Link>
              . Questions regarding these terms may be sent to{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-ink underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
