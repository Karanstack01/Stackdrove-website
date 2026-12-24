import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SystemDetailView } from "@/components/systems/SystemDetailView";
import { getSystemBySlug, SYSTEMS_CATALOGUE } from "@/data/systems";

export async function generateStaticParams() {
  return SYSTEMS_CATALOGUE.map((system) => ({
    slug: system.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const system = getSystemBySlug(slug);
  if (!system) {
    return { title: "System Not Found" };
  }
  return {
    title: system.name,
    description: `${system.purpose} ${system.shortDescription}`,
    alternates: { canonical: `/systems/${system.slug}` },
  };
}

export default async function SystemDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const system = getSystemBySlug(slug);

  if (!system) {
    notFound();
  }

  return <SystemDetailView system={system} />;
}
