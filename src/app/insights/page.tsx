import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { ALL_INSIGHTS, INSIGHT_CATEGORIES } from "@/data/insights";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { InsightsListingView } from "@/components/insights/InsightsListingView";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export const metadata = buildMetadata({
  title: "Insights & UAE Business Guides | RichMan Associate",
  description:
    "Explore RichMan Associate's editorial insights on UAE company formation, Corporate Tax compliance, VAT, UAE e-invoicing, business licensing, and Golden Visas.",
  path: "/insights",
});

export default function InsightsPage() {
  const summaries = ALL_INSIGHTS.map((p) => ({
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
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb items={[{ label: "Home", href: "/" }, { label: "Insights" }]} tone="dark" />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            UAE CORPORATE INTELLIGENCE
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Insights, Guides &amp; Regulatory Updates
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            Practical briefings on Dubai business setup, UAE Corporate Tax deadlines, e-invoicing readiness, Free Zone structures, and accounting compliance.
          </p>
        </div>
      </section>

      <section className="bg-surface py-14 sm:py-18">
        <div className="rma-container">
          <InsightsListingView posts={summaries} categories={INSIGHT_CATEGORIES} />
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
