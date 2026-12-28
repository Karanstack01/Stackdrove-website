import type { Metadata } from "next";
import { ArrowUpRight, Calendar, Mail, MapPin, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact StackDrove in New Delhi, India to discuss Business Systems Engineering, workflow automation, or book a free 30-minute Business Systems Discovery Call.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="ambient-dark relative overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#FFFFFF]">
            Contact StackDrove
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Let&apos;s identify where your operations can improve.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EBEBEF]/80 sm:text-lg">
            Submit a detailed inquiry below or book a free 30-minute Business
            Systems Discovery Call directly.
          </p>
        </div>
      </section>

      <section className="ambient-light py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Inquiry Form */}
          <div className="lg:col-span-8">
            <ContactForm />
          </div>

          {/* Side Cards */}
          <div className="space-y-6 lg:col-span-4">
            {/* Dedicated Discovery Call CTA */}
            <div className="rounded-xl border border-[#1D1D1F] bg-[#1D1D1F] p-7 text-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFFFFF] text-[#1D1D1F]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-5 text-xl font-semibold">
                Prefer a live walkthrough?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#EBEBEF]/80">
                Book a free 30-minute Business Systems Discovery Call to review
                your current workflows, bottlenecks, and system options directly.
              </p>
              <DiscoveryCallTrigger
                sourceLabel="Contact Side Card — Discovery Call"
                className="btn-sheen mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-xs font-semibold tracking-wide text-[#1D1D1F] transition-colors hover:bg-[#1D1D1F] hover:text-white"
              >
                <span>{SITE_CONFIG.shortCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </DiscoveryCallTrigger>
            </div>

            {/* Direct Info */}
            <div className="glass-light rounded-2xl p-7">
              <h3 className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                Official Contact Details
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-[#1D1D1F]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                  <div>
                    <p className="text-xs font-semibold text-[#1D1D1F]">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-semibold text-[#1D1D1F] hover:text-[#1D1D1F]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                  <div>
                    <p className="text-xs font-semibold text-[#1D1D1F]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={SITE_CONFIG.phoneHref}
                      className="font-code font-semibold text-[#1D1D1F] hover:text-[#1D1D1F]"
                    >
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1D1D1F]" />
                  <div>
                    <p className="text-xs font-semibold text-[#1D1D1F]">
                      Location
                    </p>
                    <p className="font-semibold text-[#1D1D1F]">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="glass-light rounded-2xl p-6">
              <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#1D1D1F]">
                What Happens Next
              </p>
              <ol className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-[#6E6E73]">
                <li>
                  <strong className="text-[#1D1D1F]">1. Review:</strong> Your
                  submitted challenge is reviewed operationally, not routed to a
                  generic sales script.
                </li>
                <li>
                  <strong className="text-[#1D1D1F]">2. Discovery:</strong> We
                  clarify workflow scope, existing tools, and priorities.
                </li>
                <li>
                  <strong className="text-[#1D1D1F]">3. Recommendation:</strong>{" "}
                  We outline practical next steps—process cleanup, automation, or
                  custom system scope.
                </li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
