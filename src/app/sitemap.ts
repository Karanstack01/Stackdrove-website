import type { MetadataRoute } from "next";
import { INSIGHT_ARTICLES } from "@/data/company";
import { SOLUTION_PILLARS } from "@/data/solution-pillars";
import { SYSTEMS_CATALOGUE } from "@/data/systems";
import { SITE_CONFIG } from "@/lib/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_CONFIG.websiteUrl;

  const staticRoutes = [
    "",
    "/solutions",
    "/services",
    "/systems",
    "/how-we-work",
    "/industries",
    "/about",
    "/case-studies",
    "/dme",
    "/insights",
    "/contact",
    "/privacy",
    "/terms",
    "/refund",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
    priority:
      route === ""
        ? 1
        : route === "/solutions" || route === "/systems"
          ? 0.9
          : 0.8,
  }));

  const solutionRoutes = SOLUTION_PILLARS.map((pillar) => ({
    url: `${baseUrl}/solutions/${pillar.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const systemRoutes = SYSTEMS_CATALOGUE.map((sys) => ({
    url: `${baseUrl}/systems/${sys.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const insightRoutes = INSIGHT_ARTICLES.map((article) => ({
    url: `${baseUrl}/insights/${article.slug}`,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...solutionRoutes, ...systemRoutes, ...insightRoutes];
}
