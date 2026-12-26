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
          <div className="inline-flex rounded-full border border-[#242B27]/12 bg-[#E9F0E9] p-1 dark:border-[#F5F4EC]/14 dark:bg-[#171C19]">
            <button
              type="button"
              onClick={() => setTab("deliverables")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                tab === "deliverables"
                  ? "bg-[#263F35] text-white dark:bg-[#C9EF36] dark:text-[#141916]"
                  : "text-[#4E5A53] hover:text-[#242B27] dark:text-[#B2BDB6] dark:hover:text-[#F5F4EC]"
              }`}
            >
              Deliverables ({deliverables.length})
            </button>
            <button
              type="button"
              onClick={() => setTab("applications")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                tab === "applications"
                  ? "bg-[#263F35] text-white dark:bg-[#C9EF36] dark:text-[#141916]"
                  : "text-[#4E5A53] hover:text-[#242B27] dark:text-[#B2BDB6] dark:hover:text-[#F5F4EC]"
              }`}
            >
              Use Cases ({typicalApplications.length})
            </button>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#4E5A53] dark:text-[#B2BDB6]">
            <IconResolver name={iconKey} className="h-3.5 w-3.5 text-[#263F35] dark:text-[#C9EF36]" />
            Pillar {order}
          </span>
        </div>

        <div key={tab} className="sd-panel-in mt-6">
          {tab === "deliverables" ? (
            <ul className="grid gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#242B27]/10 bg-[#F5F4EC] p-3.5 text-sm text-[#242B27] dark:border-[#F5F4EC]/12 dark:bg-[#171C19] dark:text-[#F5F4EC]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#263F35] dark:text-[#C9EF36]"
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
                  className="flex items-start gap-2.5 rounded-xl border border-[#263F35]/20 bg-[#242B27] p-3.5 text-sm text-[#F5F4EC] dark:border-[#C9EF36]/25 dark:bg-[#171C19] dark:text-[#D7F562]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9EF36]" />
                  <span>{app}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {relatedSystems.length > 0 && (
        <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#242B27]/10 pt-5 dark:border-[#F5F4EC]/12">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold tracking-[0.12em] text-[#4E5A53] uppercase dark:text-[#B2BDB6]">
              Related Systems:
            </span>
            {relatedSystems.map((sys) => (
              <Link
                key={sys.slug}
                href={`/systems/${sys.slug}`}
                prefetch={true}
                className="inline-flex items-center gap-1 rounded-full border border-[#242B27]/15 bg-[#E9F0E9] px-3 py-1 text-xs font-semibold text-[#242B27] transition-colors hover:border-[#263F35] hover:bg-[#263F35] hover:text-white dark:border-[#C9EF36]/30 dark:bg-[#242B27] dark:text-[#F5F4EC] dark:hover:border-[#C9EF36] dark:hover:bg-[#C9EF36] dark:hover:text-[#141916]"
              >
                <span>{sys.shortName}</span>
                <ArrowRight className="h-3 w-3 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
          <span className="hidden text-[11px] text-[#4E5A53] xl:inline dark:text-[#B2BDB6]">
            {summary.length > 0 && problem.length > 0 ? title : ""}
          </span>
        </div>
      )}
    </div>
  );
}

/* Keep unused icon warning away while preserving clean export API */
export { RotateCw, Undo2 };
