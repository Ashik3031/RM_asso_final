import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import {
  ALL_INSIGHTS,
  getCategoryMeta,
  getInsightsByCategory,
  INSIGHT_CATEGORIES,
} from "@/data/insights";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { InsightsListingView } from "@/components/insights/InsightsListingView";
import { FormationReveal } from "@/components/formation/FormationMotion";

export function generateStaticParams() {
  return INSIGHT_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) return {};
  return buildMetadata({
    title: `${meta.name} Insights & Guides | RichMan Associate`,
    description: meta.description,
    path: `/insights/category/${meta.slug}`,
  });
}

export default async function InsightsCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = getCategoryMeta(category);
  if (!meta) notFound();

  const posts = getInsightsByCategory(category).map((p) => ({
    id: p.id,
    slug: p.slug,
    date: p.date,
    title: p.title,
    excerpt: p.excerpt,
    category: p.category,
    categoryName: p.categoryName,
    readingMinutes: p.readingMinutes,
    featuredImage: p.featuredImage,
    featuredImageAlt: p.featuredImageAlt,
  }));

  const categoryCounts: Record<string, number> = {};
  for (const p of ALL_INSIGHTS) {
    categoryCounts[p.category] = (categoryCounts[p.category] ?? 0) + 1;
  }

  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Insights", path: "/insights" },
              { name: meta.name, path: `/insights/category/${meta.slug}` },
            ])
          ),
        }}
      />

      {/* 01. Centered Full-Bleed Image Hero */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: meta.name },
        ]}
        eyebrow="Category Archive"
        titlePrefix=""
        titleAccent={meta.name}
        subtitle={meta.description}
        backgroundImage={PAGE_IMAGES.insightsCategoryHero}
        backgroundAlt={meta.name}
        compact
      />

      {/* 02. Left Sticky Categories Sidebar + Right Filtered Blogs */}
      <section className="bg-surface-warm py-14 sm:py-20">
        <div className="rma-container">
          <InsightsListingView
            posts={posts}
            categories={INSIGHT_CATEGORIES}
            activeCategory={meta.slug}
            totalAllCount={ALL_INSIGHTS.length}
            categoryCounts={categoryCounts}
          />
        </div>
      </section>

      <section className="border-t border-border-soft bg-white py-16">
        <div className="rma-container">
          <FormationReveal className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#E4D3AE] bg-[linear-gradient(100deg,#FFFFFF_0%,#FBF5E8_55%,#F2E4C6_100%)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Direct UAE Advisory
              </span>
              <h2 className="mt-2 text-[24px] font-semibold leading-tight text-plum sm:text-[28px]">
                Need Tailored Guidance on {meta.name}?
              </h2>
            </div>
            <Link
              href="/contact?intent=consultation"
              className="inline-flex min-h-[48px] shrink-0 items-center justify-center gap-2 rounded-full bg-plum px-7 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
            >
              <span>Speak With an Advisor</span>
              <ArrowUpRight className="h-4.5 w-4.5 text-gold-soft" aria-hidden="true" />
            </Link>
          </FormationReveal>
        </div>
      </section>
    </div>
  );
}
