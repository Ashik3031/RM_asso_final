import postsData from "./posts.json";

export interface InsightCategory {
  slug: string;
  name: string;
  description: string;
}

export interface InsightPost {
  id: number;
  slug: string;
  date: string;
  modified: string;
  title: string;
  excerpt: string;
  category: string;
  categoryName: string;
  categories: { slug: string; name: string }[];
  readingMinutes: number;
  featuredImage: string | null;
  featuredImageAlt: string;
  seoTitle: string;
  seoDescription: string;
  contentHtml: string;
}

export const INSIGHT_CATEGORIES: InsightCategory[] = [
  {
    slug: "business-setup",
    name: "Business Setup",
    description: "Guides on Mainland, Free Zone, and Offshore company formation in Dubai and the UAE.",
  },
  {
    slug: "business-licensing-guides",
    name: "Business Licensing Guides",
    description: "Requirements, costs, and regulatory rules for UAE commercial, e-commerce, consultancy, and crypto licenses.",
  },
  {
    slug: "corporate-tax-vat",
    name: "Corporate Tax & VAT",
    description: "Federal Tax Authority (FTA) filing deadlines, Small Business Relief, QFZP compliance, and VAT guides.",
  },
  {
    slug: "accounting",
    name: "Accounting",
    description: "IFRS financial reporting, UAE e-invoicing readiness, bookkeeping best practices, and outsourced accounting.",
  },
  {
    slug: "entrepreneurship-business-tips",
    name: "Entrepreneurship & Business Tips",
    description: "Practical insights for founders, investors, and executives scaling operations in the UAE.",
  },
  {
    slug: "news-government-updates",
    name: "News & Government Updates",
    description: "UAE regulatory updates, Golden Visa categories, media permits, and compliance announcements.",
  },
  {
    slug: "freezone",
    name: "Freezone",
    description: "Free Zone jurisdiction comparisons, benefits, and setup procedures across the UAE.",
  },
  {
    slug: "mainland",
    name: "Mainland",
    description: "Dubai Mainland company formation, ownership rules, and local market access.",
  },
];

export const ALL_INSIGHTS: InsightPost[] = (postsData as InsightPost[]).sort((a, b) =>
  b.date.localeCompare(a.date)
);

export function getInsightBySlug(slug: string): InsightPost | undefined {
  return ALL_INSIGHTS.find((p) => p.slug === slug);
}

export function getInsightsByCategory(categorySlug: string): InsightPost[] {
  return ALL_INSIGHTS.filter(
    (p) => p.category === categorySlug || p.categories.some((c) => c.slug === categorySlug)
  );
}

export function getCategoryMeta(categorySlug: string): InsightCategory | undefined {
  return INSIGHT_CATEGORIES.find((c) => c.slug === categorySlug);
}
