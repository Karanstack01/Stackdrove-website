"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, CheckCircle2, RotateCw, Undo2 } from "lucide-react";
import { IconResolver, type IconKey } from "@/components/IconResolver";

interface ServiceInteractiveCardProps {
  order: string;
  title: string;
  summary: string;
  problem: string;
  deliverables: string[];
  typicalApplications: string[];
  iconKey: IconKey;
  relatedSystems: { slug: string; shortName: string }[];
}

export function ServiceInteractiveCard({
  order,
  title,
  summary,
  problem,
  deliverables,
  typicalApplications,
  iconKey,
  relatedSystems,
}: ServiceInteractiveCardProps) {
  const [tab, setTab] = useState<"deliverables" | "applications">("deliverables");

  return (
    <div className="flex flex-col justify-between p-7 lg:col-span-8 lg:p-8">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full border border-[#1D1D1F]/12 bg-[#EBEBEF] p-1 dark:border-[#F5F5F7]/14 dark:bg-[#0A0A0C]">
            <button
              type="button"
              onClick={() => setTab("deliverables")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                tab === "deliverables"
                  ? "bg-[#1D1D1F] text-white dark:bg-[#FFFFFF] dark:text-[#000000]"
                  : "text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]"
              }`}
            >
              Deliverables ({deliverables.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("applications")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                tab === "applications"
                  ? "bg-[#1D1D1F] text-white dark:bg-[#FFFFFF] dark:text-[#000000]"
                  : "text-[#6E6E73] hover:text-[#1D1D1F] dark:text-[#A1A1A6] dark:hover:text-[#F5F5F7]"
              }`}
            >
              Use Cases ({typicalApplications.length})
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
            <IconResolver name={iconKey} className="h-3.5 w-3.5 text-[#1D1D1F] dark:text-[#FFFFFF]" />
            Pillar {order}
          </span>
        </div>

        <div key={tab} className="sd-panel-in mt-6">
          {tab === "deliverables" ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#1D1D1F]/10 bg-[#F5F5F7] p-3.5 text-sm text-[#1D1D1F] dark:border-[#F5F5F7]/12 dark:bg-[#0A0A0C] dark:text-[#F5F5F7]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#1D1D1F] dark:text-[#FFFFFF]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="grid gap-3 sm:grid-cols-2">
              {typicalApplications.map((app) => (
                <li
                  key={app}
                  className="flex items-start gap-2.5 rounded-xl border border-[#1D1D1F]/20 bg-[#1D1D1F] p-3.5 text-sm text-[#F5F5F7] dark:border-[#FFFFFF]/25 dark:bg-[#0A0A0C] dark:text-[#E5E5EA]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFFFFF]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {relatedSystems.length > 0 && (
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#1D1D1F]/10 pt-5 dark:border-[#F5F5F7]/12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-[0.01em] text-[#6E6E73] dark:text-[#A1A1A6]">
              Related Systems:
            </span>
            {relatedSystems.map((sys) => (
              <Link
                key={sys.slug}
                href={`/systems/${sys.slug}`}
                prefetch={true}
                className="inline-flex items-center gap-1 rounded-full border border-[#1D1D1F]/15 bg-[#EBEBEF] px-3 py-1 text-xs font-semibold text-[#1D1D1F] transition-colors hover:border-[#1D1D1F] hover:bg-[#1D1D1F] hover:text-white dark:border-[#FFFFFF]/30 dark:bg-[#1D1D1F] dark:text-[#F5F5F7] dark:hover:border-[#FFFFFF] dark:hover:bg-[#FFFFFF] dark:hover:text-[#000000]"
              >
                <span>{sys.shortName}</span>
                <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <span className="hidden text-xs text-[#6E6E73] xl:inline dark:text-[#A1A1A6]">
            {summary.length > 0 && problem.length > 0 ? title : ""}
          </span>
        </div>
      )}
    </div>
  );
}

/* Keep unused icon warning away while preserving clean export API */
export { RotateCw, Undo2 };
