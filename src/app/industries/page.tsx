import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { IconResolver } from "@/components/IconResolver";
import { TARGET_INDUSTRIES } from "@/data/company";
import { getSystemBySlug } from "@/data/systems";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Target industries where StackDrove engineers business systems, workflow automation, and operational visibility for growing SMEs and operational teams.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <section className="ambient-dark relative overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-bold tracking-[0.18em] text-[#FFFFFF] uppercase">
            Target Industries
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-extrabold tracking-tight sm:text-5xl">
            Business systems tailored to operational realities.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9F0E9]/80 sm:text-lg">
            StackDrove focuses on growing businesses and SMEs where manual
            coordination, spreadsheets, and disconnected tools slow down daily
            execution.
          </p>
          <div className="mt-5 inline-flex items-start gap-2.5 glass-dark rounded-xl px-4 py-2.5 text-xs leading-relaxed text-[#E9F0E9]/85 max-w-2xl">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FFFFFF]" />
            <span>
              The sectors below represent <strong>target industries</strong> where
              our systems engineering approach fits common operational needs, not
              claims of existing client rosters.
            </span>
          </div>
        </div>
      </section>

      <section className="ambient-light py-10 sm:py-14">
        <div className="mx-auto max-w-7xl space-y-6 px-5 sm:px-6 lg:px-8">
          {TARGET_INDUSTRIES.map((industry) => {
            const systems = industry.relevantSystemSlugs
              .map((s) => getSystemBySlug(s))
              .filter(Boolean);

            return (
              <article
                key={industry.id}
                id={industry.id}
                className="scroll-mt-24 glass-light rounded-2xl p-7 shadow-xs sm:p-8"
              >
                <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#242B27] text-[#FFFFFF]">
                      <IconResolver name={industry.iconKey} className="h-6 w-6" />
                    </span>
                    <h2 className="font-heading mt-4 text-2xl font-bold text-[#242B27]">
                      {industry.name}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4E5A53]">
                      {industry.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-4">
                    <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
                      Common Operational Friction
                    </h3>
                    <ul className="mt-3.5 space-y-2.5">
                      {industry.challenges.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-2.5 text-sm text-[#242B27]"
                        >
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#263F35]" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-3">
                    <h3 className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
                      Relevant Systems
                    </h3>
                    <div className="mt-3.5 flex flex-col gap-2">
                      {systems.map((sys) =>
                        sys ? (
                          <Link
                            key={sys.slug}
                            href={`/systems/${sys.slug}`}
                            className="inline-flex items-center justify-between rounded-md border border-[#242B27]/12 bg-[#F5F4EC] px-3 py-2 text-xs font-semibold text-[#242B27] transition-colors hover:border-[#263F35] hover:bg-[#242B27] hover:text-white"
                          >
                            <span className="truncate">{sys.shortName}</span>
                            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                          </Link>
                        ) : null
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Want to map systems for your industry?"
        description="Every growing business has unique workflows and handoffs. Let's review yours directly in a free 30-minute discovery call."
      />
    </>
  );
}
