import type { MetadataRoute } from "next";
import { COMPANY } from "@/data/company";
import { ALL_SERVICES } from "@/data/services";
import { ALL_INSIGHTS, INSIGHT_CATEGORIES } from "@/data/insights";
import { FOUNDERS } from "@/data/founders";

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

  return [
    ...staticRoutes,
    ...founderRoutes,
    ...serviceRoutes,
    ...categoryRoutes,
    ...articleRoutes,
  ];
}
