import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import {
  getCategoryMeta,
  getInsightsByCategory,
  INSIGHT_CATEGORIES,
} from "@/data/insights";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { InsightsListingView } from "@/components/insights/InsightsListingView";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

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

  return (
    <>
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

      <section className="bg-gradient-dark-primary pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
              { label: meta.name },
            ]}
            tone="dark"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            CATEGORY ARCHIVE
          </p>
          <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {meta.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            {meta.description}
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-18">
        <div className="rma-container">
          <InsightsListingView
            posts={posts}
            categories={INSIGHT_CATEGORIES}
            activeCategory={meta.slug}
          />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
