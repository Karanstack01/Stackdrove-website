import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Refund & Cancellation Policy",
  description:
    "Clear refund and cancellation guidelines for StackDrove discovery calls, custom systems engineering, and milestone-based consulting engagements.",
  alternates: { canonical: "/refund" },
};

export default function RefundPage() {
  return (
    <>
      <section className="relative overflow-hidden border-b border-line pb-14 pt-28 sm:pt-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <p className="font-code text-xs font-medium tracking-[0.04em] text-brand-text">
            Legal &amp; Governance
          </p>
          <h1 className="font-heading mt-3 text-3xl font-medium text-ink sm:text-4xl">
            Refund &amp; Cancellation Policy
          </h1>
          <p className="mt-3 text-sm text-muted">
            Clear terms for {SITE_CONFIG.company} consultations and custom systems engagements. Last updated December 2026.
          </p>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl divide-y divide-line px-5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base lg:px-8">
          <div className="pb-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              1. Free Discovery Calls &amp; Inquiries
            </h2>
            <p className="mt-2.5">
              Initial 30-minute Discovery Calls and Business Inquiry submissions
              are free of charge and carry no obligation. You may cancel or
              reschedule a requested slot anytime by replying to your
              confirmation email or contacting{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-medium text-brand-text underline underline-offset-2"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              2. No Online Checkout on This Website
            </h2>
            <p className="mt-2.5">
              This website does not process payments or sell instant digital
              subscriptions directly. All paid work begins only after written
              scope approval and invoicing under a signed Statement of Work
              (SOW) or service agreement.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              3. Custom Engineering &amp; Milestone Engagements
            </h2>
            <p className="mt-2.5">
              For custom business systems, workflow automation, and integration
              projects, fees are typically structured across agreed milestones
              (such as discovery/architecture, build, testing, and deployment).
              Completed and delivered milestones, along with third-party costs
              incurred on a client&apos;s behalf (APIs, hosting, domains, or
              software licenses), are generally non-refundable unless otherwise
              specified in the client&apos;s signed agreement.
            </p>
          </div>

          <div className="py-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              4. Project Cancellation
            </h2>
            <p className="mt-2.5">
              Either party may pause or cancel an active engagement according to
              the notice period stated in the applicable SOW. Any prepaid amount
              covering unstarted future milestones will be reviewed fairly and
              refunded or credited in accordance with the signed agreement.
            </p>
          </div>

          <div className="pt-8">
            <h2 className="font-heading text-xl font-medium text-ink">
              5. Billing &amp; Refund Requests
            </h2>
            <p className="mt-2.5">
              If you have a billing question or wish to request a review, contact{" "}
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
              </a>{" "}
              with your project reference. See also our{" "}
              <Link href="/terms" className="font-medium text-brand-text underline underline-offset-2">
                Terms &amp; Conditions
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
