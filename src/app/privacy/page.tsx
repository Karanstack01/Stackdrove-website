import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description:
    "How StackDrove handles business inquiry submissions, essential browser storage, consent-based analytics, and privacy controls.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <p className="font-code text-xs font-semibold tracking-[0.04em] text-brand-text">
            Legal &amp; Governance
          </p>
          <h1 className="font-heading mt-3 text-3xl font-semibold text-ink sm:text-4xl">
            Privacy &amp; Cookie Policy
          </h1>
          <p className="mt-3 text-sm text-muted">
            Applies to the {SITE_CONFIG.company} public company website. Last updated December 2026.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-4xl divide-y divide-line px-5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base lg:px-8">
          <div className="pb-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              1. Information Collected via Inquiry Forms
            </h2>
            <p className="mt-2.5">
              When you voluntarily submit the Contact form or Discovery Call
              booking dialog, we collect your name, business email, company
              name, phone number, industry, service interest, preferred slot (if
              selected), and challenge description strictly to respond to your
              inquiry.
            </p>
          </div>
          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              2. Independence from Client SaaS Systems
            </h2>
            <p className="mt-2.5">
              This public marketing and portfolio website operates independently
              from any client application infrastructure. No internal company
              records, API credentials, or client operational databases are
              exposed or connected to public browser code.
            </p>
          </div>
          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              3. Cookies, Local Storage &amp; Optional Analytics
            </h2>
            <p className="mt-2.5">
              We use essential browser storage solely to remember your theme
              preference, cookie notice choice, and reliable form navigation.
              When configured and only after you choose <strong>Accept</strong>{" "}
              in the privacy notice, we load Google Analytics 4 with IP
              anonymization enabled to understand aggregate page visits and
              improve the site. Choosing <strong>Essential Only</strong> keeps
              analytics disabled.
            </p>
          </div>
          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              4. Spam Protection
            </h2>
            <p className="mt-2.5">
              Inquiry forms use automated validation, rate limiting, and
              hidden bot-trap fields to protect our team from abusive or spam
              submissions.
            </p>
          </div>
          <div className="pt-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              5. Contact Regarding Privacy
            </h2>
            <p className="mt-2.5">
              To request access, correction, or deletion of an inquiry you
              submitted, email{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-brand-text underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              or call{" "}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-code font-medium text-ink underline underline-offset-2"
              >
                {SITE_CONFIG.phone}
              </a>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
