import type { Metadata } from "next";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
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
      <section className="ambient-dark relative overflow-hidden pb-16 pt-28 text-white sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
            Systems Portfolio
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Systems that make business operations work better.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E2E8F0]/80 sm:text-lg">
            Explore business applications, workflow systems, management tools,
            and automation solutions engineered to improve operational
            efficiency. Every entry explains the problem solved, modules,
            workflow, and business value in plain language.
          </p>

          {/* Portfolio Summary Counters (honest catalogue breakdown) */}
          <div className="mt-10 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-extrabold text-[#FFFFFF]">
                {SYSTEMS_CATALOGUE.length}
              </p>
              <p className="mt-1 text-xs text-[#E2E8F0]/75">
                Solution Categories
              </p>
            </div>
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-extrabold text-white">
                {implementedCount}
              </p>
              <p className="mt-1 text-xs text-[#E2E8F0]/75">Implemented</p>
            </div>
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-extrabold text-white">
                {inDevCount}
              </p>
              <p className="mt-1 text-xs text-[#E2E8F0]/75">In Development</p>
            </div>
            <div className="glass-dark rounded-2xl p-4">
              <p className="font-heading text-2xl font-extrabold text-white">
                {conceptCount}
              </p>
              <p className="mt-1 text-xs text-[#E2E8F0]/75">
                Solution Concepts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Legend */}
      <section className="border-b border-[#242B27]/10 bg-white py-6">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-6 md:grid-cols-3 lg:px-8">
          {(["implemented", "in_development", "solution_concept"] as const).map(
            (key) => (
              <div key={key} className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  <StatusBadge status={key} />
                </div>
                <p className="text-xs leading-relaxed text-[#475569]">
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
          <p className="mt-10 text-center text-xs text-[#475569]">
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
