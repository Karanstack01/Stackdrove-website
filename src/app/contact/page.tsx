import type { Metadata } from "next";
import { ArrowUpRight, Calendar, Mail, MapPin } from "lucide-react";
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
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
            Contact StackDrove
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Let&apos;s identify where your operations can improve.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9F0E9]/80 sm:text-lg">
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
            <div className="rounded-xl border border-[#242B27] bg-[#242B27] p-7 text-white shadow-sm">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#FFFFFF] text-[#242B27]">
                <Calendar className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="font-heading mt-5 text-xl font-bold">
                Prefer a live walkthrough?
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#E9F0E9]/80">
                Book a free 30-minute Business Systems Discovery Call to review
                your current workflows, bottlenecks, and system options directly.
              </p>
              <DiscoveryCallTrigger
                sourceLabel="Contact Side Card — Discovery Call"
                className="btn-sheen mt-6 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-5 py-3 text-xs font-bold tracking-wide text-[#242B27] uppercase transition-colors hover:bg-[#263F35] hover:text-white"
              >
                <span>{SITE_CONFIG.shortCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </DiscoveryCallTrigger>
            </div>

            {/* Direct Info */}
            <div className="glass-light rounded-2xl p-7">
              <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
                Official Contact Details
              </h3>
              <ul className="mt-5 space-y-4 text-sm text-[#242B27]">
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#263F35]" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#263F35] uppercase">
                      Email
                    </p>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="font-semibold text-[#242B27] hover:text-[#263F35]"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#263F35]" />
                  <div>
                    <p className="text-[11px] font-semibold text-[#263F35] uppercase">
                      Location
                    </p>
                    <p className="font-semibold text-[#242B27]">
                      {SITE_CONFIG.location}
                    </p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="glass-light rounded-2xl p-6">
              <p className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
                What Happens Next
              </p>
              <ol className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-[#4E5A53]">
                <li>
                  <strong className="text-[#242B27]">1. Review:</strong> Your
                  submitted challenge is reviewed operationally, not routed to a
                  generic sales script.
                </li>
                <li>
                  <strong className="text-[#242B27]">2. Discovery:</strong> We
                  clarify workflow scope, existing tools, and priorities.
                </li>
                <li>
                  <strong className="text-[#242B27]">3. Recommendation:</strong>{" "}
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
