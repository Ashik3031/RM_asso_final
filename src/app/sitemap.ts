import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { ALL_SERVICES } from "@/data/services";
import { ALL_INSIGHTS, INSIGHT_CATEGORIES } from "@/data/insights";
import { FOUNDERS } from "@/data/founders";
import { CLIENT_STORIES } from "@/data/client-stories";
import { FREE_ZONES } from "@/data/freezones";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = COMPANY.domain;
  const now = new Date();

  const staticRoutes = [
    "",
    "/about",
    "/contact",
    "/consultation",
    "/company-formation",
    "/business-licenses",
    "/corporate-services",
    "/business-solutions",
    "/cost-calculator",
    "/tax-calculator",
    "/insights",
    "/insights/client-success-stories",
    "/privacy-policy",
    "/terms-of-use",
  ].map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1.0 : 0.85,
  }));

  const founderRoutes = FOUNDERS.map((f) => ({
    url: `${base}${f.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  const serviceRoutes = ALL_SERVICES.map((s) => ({
    url: `${base}${s.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  const categoryRoutes = INSIGHT_CATEGORIES.map((c) => ({
    url: `${base}/insights/category/${c.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const articleRoutes = ALL_INSIGHTS.map((post) => ({
    url: `${base}/insights/${post.slug}`,
    lastModified: new Date(post.modified || post.date),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  const storyRoutes = CLIENT_STORIES.map((story) => ({
    url: `${base}/insights/client-success-stories/${story.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const freeZoneRoutes = FREE_ZONES.map((zone) => ({
    url: `${base}${zone.path}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [
    ...staticRoutes,
    ...founderRoutes,
    ...serviceRoutes,
    ...freeZoneRoutes,
    ...categoryRoutes,
    ...storyRoutes,
    ...articleRoutes,
  ];
}
