import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description:
    "How StackDrove collects, uses, retains, and protects business inquiry data, cookies, and optional consent-based analytics under Indian privacy law (DPDP Act, 2023).",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <p className="font-code text-xs font-medium tracking-[0.04em] text-brand-text">
            Legal &amp; Governance
          </p>
          <h1 className="font-heading mt-3 text-3xl font-medium text-ink sm:text-4xl">
            Privacy &amp; Cookie Policy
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
              1. Only Necessary Data Collected
            </h2>
            <p className="mt-2.5">
              When you voluntarily submit the Contact form or Discovery Call
              booking dialog, we collect only the details needed to evaluate and
              respond to your request: full name, business email, company name,
              phone/WhatsApp number, industry, topic, optional preferred slot,
              and your description of the workflow challenge. We do not collect
              payment card details, government IDs, or sensitive personal data
              on this website.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              2. How We Use Inquiry Data &amp; Consent
            </h2>
            <p className="mt-2.5">
              Your inquiry data is used solely to respond to your message,
              schedule a requested walkthrough, and maintain internal inquiry
              records. Forms require explicit opt-in consent before submission,
              and we do not sell, rent, or trade your personal information.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              3. Third-Party Service Providers
            </h2>
            <p className="mt-2.5">
              This public website uses a minimal set of service providers to
              operate reliably: hosting and edge delivery (Vercel), structured
              lead logging (Google Workspace / Google Sheets webhook), optional
              transactional email alerts (Resend, if enabled), and optional
              Google Analytics 4 strictly after you choose{" "}
              <strong>Accept</strong>. No advertising pixels or third-party
              iframe embeds run on this site.
            </p>
          </div>

          <div id="cookies" className="scroll-mt-28 py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              4. Cookie Policy &amp; Consent Controls
            </h2>
            <p className="mt-2.5">
              We use essential browser storage solely to remember your theme
              preference (<code>stackdrove_theme_v3</code>), your cookie choice
              (<code>stackdrove_cookie_consent_v1</code>), and your recent
              quick-search shortcuts (<code>sd-recent-commands-v1</code>). If
              configured and only after you choose <strong>Accept</strong>, we
              load Google Analytics 4 with IP anonymization enabled. Choosing{" "}
              <strong>Essential Only</strong> keeps analytics disabled. You can
              update your preference anytime using the{" "}
              <strong>Cookie Settings</strong> button in the site footer.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              5. Spam Protection &amp; Retention
            </h2>
            <p className="mt-2.5">
              Forms use schema validation, IP rate limiting, hidden honeypot
              traps, and submission-timing checks to filter automated spam.
              Legitimate inquiry records are retained only as long as reasonably
              necessary to respond, follow up on active business discussions, or
              comply with legal obligations.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              6. Your Rights (DPDP Act, 2023 &amp; Applicable Law)
            </h2>
            <p className="mt-2.5">
              In line with India&apos;s Digital Personal Data Protection Act,
              2023 and applicable privacy standards, you may request access to,
              correction of, or deletion of personal data you submitted via our
              forms, or withdraw your consent at any time.
            </p>
          </div>

          <div className="pt-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              7. Grievance &amp; Privacy Contact
            </h2>
            <p className="mt-2.5">
              <strong>{SITE_CONFIG.company}</strong> · {SITE_CONFIG.founder} ·{" "}
              {SITE_CONFIG.location}
              <br />
              Email:{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-brand-text underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              · Phone:{" "}
              <a
                href={SITE_CONFIG.phoneHref}
                className="font-code font-medium text-ink underline underline-offset-2"
              >
                {SITE_CONFIG.phone}
              </a>
              <br />
              See also our{" "}
              <Link href="/terms" className="font-medium text-brand-text underline underline-offset-2">
                Terms &amp; Conditions
              </Link>{" "}
              and{" "}
              <Link href="/refund" className="font-medium text-brand-text underline underline-offset-2">
                Refund Policy
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
