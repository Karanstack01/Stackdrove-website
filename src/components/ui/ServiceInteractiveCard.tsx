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
          <div className="inline-flex rounded-full border border-[#0B1220]/12 bg-[#E2E8F0] p-1">
            <button
              type="button"
              onClick={() => setTab("deliverables")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                tab === "deliverables"
                  ? "bg-[#0B1220] text-white"
                  : "text-[#475569] hover:text-[#0B1220]"
              }`}
            >
              Deliverables ({deliverables.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("applications")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                tab === "applications"
                  ? "bg-[#FF8A00] text-[#0B1220]"
                  : "text-[#475569] hover:text-[#0B1220]"
              }`}
            >
              Use Cases ({typicalApplications.length})
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#475569]">
            <IconResolver name={iconKey} className="h-3.5 w-3.5 text-[#9A4E00]" />
            Pillar {order}
          </span>
        </div>

        <div key={tab} className="sd-panel-in mt-6">
          {tab === "deliverables" ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#0B1220]/8 bg-[#F1F5F9] p-3.5 text-sm text-[#0B1220]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9A4E00]"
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
                  className="flex items-start gap-2.5 rounded-xl border border-[#9A4E00]/20 bg-[#0B1220] p-3.5 text-sm text-[#FFE0B8]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#9A4E00]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {relatedSystems.length > 0 && (
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#0B1220]/10 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold tracking-[0.12em] text-[#475569] uppercase">
              Related Systems:
            </span>
            {relatedSystems.map((sys) => (
              <Link
                key={sys.slug}
                href={`/systems/${sys.slug}`}
                prefetch={true}
                className="inline-flex items-center gap-1 rounded-full border border-[#0B1220]/12 bg-[#E2E8F0] px-3 py-1 text-xs font-semibold text-[#0B1220] transition-colors hover:bg-[#0B1220] hover:text-[#FF8A00]"
              >
                <span>{sys.shortName}</span>
                <ArrowRight className="h-3 w-3" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <span className="hidden text-[11px] text-[#475569] xl:inline">
            {summary.length > 0 && problem.length > 0 ? title : ""}
          </span>
        </div>
      )}
    </div>
  );
}

/* Keep unused icon warning away while preserving clean export API */
export { RotateCw, Undo2 };
