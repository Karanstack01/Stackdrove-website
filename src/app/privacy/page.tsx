import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description:
    "How StackDrove handles business inquiry submissions, essential browser storage, and privacy controls on its public company website.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="ambient-dark relative overflow-hidden pb-14 pt-28 text-white sm:pt-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
            Legal & Governance
          </p>
          <h1 className="font-heading mt-3 text-3xl font-extrabold sm:text-4xl">
            Privacy & Cookie Policy
          </h1>
          <p className="mt-3 text-sm text-[#E2E8F0]/75">
            Applies to the StackDrove public company website ({SITE_CONFIG.domain}).
          </p>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl space-y-8 px-5 text-sm leading-relaxed text-[#475569] sm:px-6 sm:text-base lg:px-8">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0B1220]">
              1. Information Collected via Inquiry Forms
            </h2>
            <p className="mt-2.5">
              When you voluntarily submit the Contact form, we collect your name,
              business email, company name, phone number, industry, service
              interest, and challenge description strictly to respond to your
              inquiry.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0B1220]">
              2. Independence from Client SaaS Systems
            </h2>
            <p className="mt-2.5">
              This public marketing and portfolio website operates independently
              from any client application infrastructure. No internal company
              records, API credentials, or client operational databases are
              exposed or connected to public browser code.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0B1220]">
              3. Cookies & Local Storage
            </h2>
            <p className="mt-2.5">
              We use essential browser storage solely to remember your cookie
              notice choice and ensure reliable navigation and form protection.
            </p>
          </div>
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0B1220]">
              4. Contact Regarding Privacy
            </h2>
            <p className="mt-2.5">
              To request correction or deletion of an inquiry you submitted, email{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#9A4E00] underline underline-offset-2"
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
