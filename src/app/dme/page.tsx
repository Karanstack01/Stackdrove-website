import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Database,
  Info,
  ShieldCheck,
} from "lucide-react";
import { DiscoveryCallTrigger } from "@/components/DiscoveryCallTrigger";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { SystemPreviewMockup } from "@/components/previews/SystemPreviewMockup";
import { StatusBadge } from "@/components/StatusBadge";
import { DME_CAPABILITIES, DME_CHALLENGES } from "@/data/company";

export const metadata: Metadata = {
  title: "DME — Data Management Executive",
  description:
    "Explore Data Management Executive (DME), StackDrove's dedicated solution concept for structured master data management, validation, quality monitoring, and dependable operational reporting.",
  alternates: { canonical: "/dme" },
};

const DME_WORKFLOW = [
  {
    num: "01",
    title: "Data Standards",
    desc: "Define required fields, formats, naming conventions, and ownership rules.",
  },
  {
    num: "02",
    title: "Controlled Capture",
    desc: "Enter records through validated forms or structured import templates.",
  },
  {
    num: "03",
    title: "Quality Validation",
    desc: "Flag missing fields, format mismatches, and potential duplicates early.",
  },
  {
    num: "04",
    title: "Governed Maintenance",
    desc: "Authorized executives resolve exceptions and maintain master data integrity.",
  },
  {
    num: "05",
    title: "Trusted Reporting",
    desc: "Clean datasets feed MIS dashboards, automation flows, and clean exports.",
  },
];

export default function DmePage() {
  return (
    <>
      {/* 1. WHAT IS DME */}
      <section className="ambient-dark relative overflow-hidden pb-16 pt-28 text-white sm:pb-24 sm:pt-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold tracking-wider text-[#FFFFFF]">
                <Database className="h-3.5 w-3.5" aria-hidden="true" />
                StackDrove Solution Concept
              </span>
              <StatusBadge status="solution_concept" tone="dark" />
            </div>

            <h1 className="font-heading mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
              Data Management Executive (DME)
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#E9F0E9]/85 sm:text-lg">
              A structured data management solution concept designed to help
              growing businesses maintain clean master records, enforce data
              consistency, and build dependable operational reporting workflows.
            </p>

            <div className="mt-6 flex items-start gap-2.5 glass-dark rounded-2xl p-3.5 text-xs leading-relaxed text-[#E9F0E9]/80">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFFFFF]" />
              <span>
                DME is currently positioned as a dedicated{" "}
                <strong>StackDrove solution concept</strong> and can be tailored
                around your organization&apos;s datasets and reporting cadence.
              </span>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <DiscoveryCallTrigger
                defaultService="Data Management Executive (DME)"
                sourceLabel="DME Page — Consultation"
                className="btn-sheen focus-royal inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#263F35] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-[background-color,border-color,color,opacity,transform,box-shadow] duration-300 hover:bg-[#1C3028]"
              >
                <span>Book a DME Consultation</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </DiscoveryCallTrigger>
              <Link
                href="/systems/mis-dashboard"
                className="focus-royal inline-flex items-center justify-center gap-2 rounded-md border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                <span>See MIS Dashboard</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <SystemPreviewMockup previewType="dme" variant="detailed" />
          </div>
        </div>
      </section>

      {/* 2 & 3. WHY BUSINESSES NEED IT + COMMON CHALLENGES */}
      <section className="border-b border-[#242B27]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35]">
              Why It Matters
            </p>
            <h2 className="font-heading mt-3 text-3xl font-semibold text-[#242B27]">
              Automation and dashboards are only as reliable as your data.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4E5A53]">
              Many businesses invest in reporting spreadsheets or messaging tools
              only to discover that duplicate client names, blank fields, and
              conflicting files silently erode trust in every number.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#4E5A53]">
              DME turns data hygiene from an occasional painful cleanup into a
              structured, everyday operational workflow with clear ownership and
              validation gates.
            </p>
          </div>

          <div className="rounded-xl border border-[#242B27]/12 bg-[#E9F0E9] p-7 lg:col-span-6">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35]">
              Common Data Challenges
            </p>
            <ul className="mt-5 space-y-3">
              {DME_CHALLENGES.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-lg bg-white p-3.5 text-sm font-medium text-[#242B27]"
                >
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#263F35]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. DME CAPABILITIES */}
      <section className="border-b border-[#242B27]/10 ambient-light py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35]">
              Core Capabilities
            </p>
            <h2 className="font-heading mt-3 text-3xl font-semibold text-[#242B27]">
              Six pillars of structured data operations
            </h2>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {DME_CAPABILITIES.map((cap) => (
              <div
                key={cap.title}
                className="glass-light glass-light-hover rounded-2xl p-6"
              >
                <CheckCircle2 className="h-5 w-5 text-[#263F35]" />
                <h3 className="font-heading mt-4 text-lg font-semibold text-[#242B27]">
                  {cap.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4E5A53]">
                  {cap.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. DATA MANAGEMENT WORKFLOWS */}
      <section className="border-b border-[#242B27]/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#263F35]">
            Workflow Blueprint
          </p>
          <h2 className="font-heading mt-3 text-3xl font-semibold text-[#242B27]">
            From raw inputs to reliable reporting
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {DME_WORKFLOW.map((step) => (
              <div
                key={step.num}
                className="rounded-xl border border-[#242B27]/12 bg-[#F5F4EC] p-5"
              >
                <span className="font-heading inline-flex h-8 w-10 items-center justify-center rounded bg-[#242B27] text-xs font-semibold text-[#FFFFFF]">
                  {step.num}
                </span>
                <h3 className="font-heading mt-4 text-base font-semibold text-[#242B27]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#4E5A53]">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6 & 7. REPORTING VISIBILITY & TARGET BUSINESSES */}
      <section className="ambient-light py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="glass-light rounded-2xl p-8">
            <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.01em] text-[#263F35]">
              <ShieldCheck className="h-4 w-4" />
              <span>Reporting & Visibility</span>
            </div>
            <h2 className="font-heading mt-3 text-2xl font-semibold text-[#242B27]">
              Built to feed MIS & executive reviews
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4E5A53]">
              By enforcing consistent formats, validations, and ownership
              upstream, DME reduces manual spreadsheet prep and strengthens
              confidence in sales, HR, finance, and operational dashboards.
            </p>
            <Link
              href="/systems/dme"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#242B27] hover:text-[#263F35]"
            >
              <span>View DME technical portfolio card</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="rounded-xl border border-[#242B27] bg-[#242B27] p-8 text-white">
            <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#FFFFFF]">
              Ideal For
            </p>
            <h2 className="font-heading mt-3 text-2xl font-semibold">
              Who benefits most from DME
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#E9F0E9]/85">
              {[
                "Growing SMEs managing multi-team operational spreadsheets",
                "MIS executives tired of manual weekly file consolidation",
                "Sales & distribution teams tracking customer and item masters",
                "Service businesses preparing for workflow automation and dashboards",
              ].map((row) => (
                <li key={row} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]" />
                  <span>{row}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Explore how DME can structure your business data."
        description="Book a free 30-minute consultation to review your current spreadsheets, master records, and reporting workflow."
        secondaryLabel="Contact StackDrove"
        secondaryHref="/contact"
      />
    </>
  );
}
