import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";
import { DiscoveryCtaBand } from "@/components/DiscoveryCtaBand";
import { INSIGHT_ARTICLES } from "@/data/company";
import { getSystemBySlug } from "@/data/systems";

export async function generateStaticParams() {
  return INSIGHT_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.summary,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

export default async function InsightDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = INSIGHT_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedSystems = article.relatedSystemSlugs
    .map((s) => getSystemBySlug(s))
    .filter(Boolean);

  return (
    <>
      <section className="ambient-dark relative overflow-hidden pb-14 pt-28 text-white sm:pb-20 sm:pt-32">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E9F0E9]/75 hover:text-[#FFFFFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Insights</span>
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <span className="rounded bg-[#FFFFFF] px-2.5 py-1 text-[#242B27] uppercase">
              {article.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#E9F0E9]/75">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>
          <h1 className="font-heading mt-5 text-3xl font-extrabold leading-tight sm:text-4xl lg:text-[42px]">
            {article.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#E9F0E9]/85 sm:text-lg">
            {article.summary}
          </p>
        </div>
      </section>

      <article className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 lg:px-8">
          {/* Key Takeaways */}
          <div className="rounded-xl border border-[#242B27]/12 bg-[#E9F0E9] p-6 sm:p-7">
            <p className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
              Key Takeaways
            </p>
            <ul className="mt-4 space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#242B27]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#263F35]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Body Sections */}
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-heading text-2xl font-bold text-[#242B27]">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-4 text-base leading-relaxed text-[#4E5A53]">
                  {section.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Related Systems */}
          {relatedSystems.length > 0 && (
            <div className="mt-12 rounded-xl border border-[#242B27]/12 bg-[#F5F4EC] p-6">
              <p className="font-heading text-xs font-bold tracking-[0.16em] text-[#263F35] uppercase">
                Related Systems in Our Portfolio
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                {relatedSystems.map((sys) =>
                  sys ? (
                    <Link
                      key={sys.slug}
                      href={`/systems/${sys.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#242B27] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#263F35]"
                    >
                      <span>{sys.shortName}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  ) : null
                )}
              </div>
            </div>
          )}
        </div>
      </article>

      <DiscoveryCtaBand />
    </>
  );
}
