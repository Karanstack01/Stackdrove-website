import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPillarView } from "@/components/solutions/SolutionPillarView";
import {
  getSolutionPillarBySlug,
  SOLUTION_PILLARS,
} from "@/data/solution-pillars";
import { getRelatedSystems } from "@/data/systems";

export async function generateStaticParams() {
  return SOLUTION_PILLARS.map((pillar) => ({
    slug: pillar.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pillar = getSolutionPillarBySlug(slug);
  if (!pillar) return { title: "Solution Not Found" };
  return {
    title: pillar.title,
    description: pillar.summary,
    alternates: { canonical: `/solutions/${pillar.slug}` },
  };
}

export default async function SolutionPillarPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pillar = getSolutionPillarBySlug(slug);
  if (!pillar) notFound();

  const relatedSystems = getRelatedSystems(pillar.relatedSystemSlugs);

  return (
    <SolutionPillarView pillar={pillar} relatedSystems={relatedSystems} />
  );
}
