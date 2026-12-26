import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BookOpen, Clock } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { INSIGHT_ARTICLES } from "@/data/company";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Practical perspectives from StackDrove on process optimization, workflow automation, replacing spreadsheets, designing MIS dashboards, and structured data management.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <section className="ambient-dark relative overflow-hidden pb-10 pt-24 text-white sm:pb-12 sm:pt-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="font-heading text-xs font-semibold tracking-[0.01em] text-[#FFFFFF]">
            Insights & Resources
          </p>
          <h1 className="font-heading mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-5xl">
            Practical notes on building stronger business systems.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E9F0E9]/80 sm:text-lg">
            Clear, no-hype operational thinking on process optimization,
            automation sequencing, data hygiene, and management reporting.
          </p>
        </div>
      </section>

      <section className="ambient-light py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 md:grid-cols-2 lg:px-8">
          {INSIGHT_ARTICLES.map((article) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group flex flex-col justify-between glass-light rounded-2xl p-7 shadow-xs transition-[background-color,border-color,color,opacity,transform,box-shadow] hover:border-[#263F35]/45 hover:shadow-md"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E9F0E9] px-3 py-1 text-xs font-semibold text-[#242B27]">
                    <BookOpen className="h-3.5 w-3.5 text-[#263F35]" />
                    {article.category}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-[#263F35]">
                    <Clock className="h-3.5 w-3.5" />
                    {article.readTime}
                  </span>
                </div>
                <h2 className="font-heading mt-4 text-xl font-semibold leading-snug text-[#242B27] group-hover:text-[#263F35]">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#4E5A53]">
                  {article.summary}
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 border-t border-[#242B27]/10 pt-4 text-xs font-semibold tracking-wider text-[#263F35] group-hover:text-[#242B27]">
                <span>Read Article</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      <DiscoveryCtaBand
        heading="Facing one of these operational bottlenecks right now?"
        description="Bring your workflow challenge to a free 30-minute discovery call and let's map out practical next steps."
      />
    </>
  );
}
