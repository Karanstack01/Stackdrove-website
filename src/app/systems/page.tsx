import type { Metadata } from "next";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import {
  OdometerNumber,
  TextDecode,
} from "@/components/motion/MotionPrimitives";
import { StatusBadge } from "@/components/StatusBadge";
import { SystemsDirectory } from "@/components/systems/SystemsDirectory";
import { SYSTEMS_CATALOGUE } from "@/data/systems";
import { SYSTEM_STATUS_META } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Systems Portfolio",
  description:
    "Browse StackDrove's structured Business Systems Portfolio: CRM, HRMS, Task Management, Helpdesk, Inventory, Invoice Automation, Expense Management, Booking, MIS Dashboards, Workflow Automation, Customer Communication, and DME.",
  alternates: { canonical: "/systems" },
};

export default function SystemsPage() {
  const implementedCount = SYSTEMS_CATALOGUE.filter(
    (s) => s.status === "implemented"
  ).length;
  const inDevCount = SYSTEMS_CATALOGUE.filter(
    (s) => s.status === "in_development"
  ).length;
  const conceptCount = SYSTEMS_CATALOGUE.filter(
    (s) => s.status === "solution_concept"
  ).length;

  return (
    <>
      {/* Hero */}
      <section className="ambient-dark relative overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#FFFFFF]">
            <TextDecode text="Systems Portfolio" replayOnHover />
          </p>
          <h1 className="sd-heading-page mt-4 max-w-3xl">
            Systems that make business operations work better.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#EBEBEF]/80 sm:text-lg">
            Explore business applications, workflow systems, management tools,
            and automation solutions engineered to improve operational
            efficiency. Every entry explains the problem solved, modules,
            workflow, and business value in plain language.
          </p>

          {/* Portfolio Summary Counters (honest catalogue breakdown) */}
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-semibold text-[#FFFFFF]">
                <OdometerNumber value={SYSTEMS_CATALOGUE.length} />
              </p>
              <p className="mt-1 text-xs text-[#EBEBEF]/75">
                Solution Categories
              </p>
            </div>
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-semibold text-white">
                <OdometerNumber value={implementedCount} />
              </p>
              <p className="mt-1 text-xs text-[#EBEBEF]/75">Implemented</p>
            </div>
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-semibold text-white">
                <OdometerNumber value={inDevCount} />
              </p>
              <p className="mt-1 text-xs text-[#EBEBEF]/75">In Development</p>
            </div>
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-semibold text-white">
                <OdometerNumber value={conceptCount} />
              </p>
              <p className="mt-1 text-xs text-[#EBEBEF]/75">
                Solution Concepts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Legend */}
      <section className="border-b border-[#1D1D1F]/10 bg-white py-6">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-6 lg:grid-cols-3 lg:px-8">
          {(["implemented", "in_development", "solution_concept"] as const).map(
            (key) => (
              <div key={key} className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  <StatusBadge status={key} />
                </div>
                <p className="text-xs leading-relaxed text-[#6E6E73]">
                  {SYSTEM_STATUS_META[key].description}
                </p>
              </div>
            )
          )}
        </div>
      </section>

      {/* Interactive Directory */}
      <section className="ambient-light py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <SystemsDirectory />
          <p className="mt-10 text-center text-xs text-[#6E6E73]">
            Note: Interface previews in the portfolio represent anonymized
            demonstration layouts showing structure, modules, and workflow logic
            — not live client records. Category counts represent portfolio
            organization, not claims about deployed client installations.
          </p>
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Need a similar system tailored to your business?"
        description="We customize modules, workflows, roles, and integrations around how your team actually operates."
        secondaryLabel="View Engineering Methodology"
        secondaryHref="/how-we-work"
      />
    </>
  );
}
