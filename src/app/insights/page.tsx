import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { ALL_INSIGHTS, INSIGHT_CATEGORIES } from "@/data/insights";
import { PAGE_IMAGES } from "@/data/page-images";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { InsightsListingView } from "@/components/insights/InsightsListingView";
import { FormationReveal } from "@/components/formation/FormationMotion";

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
            ])
          ),
        }}
      />

      {/* 01. Centered Full-Bleed Image Hero */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights" },
        ]}
        eyebrow="RichMan Editorial Journal"
        titlePrefix="UAE Insights & "
        titleAccent="Regulatory Briefings"
        subtitle="Practical briefings on Dubai business setup, UAE Corporate Tax deadlines, e-invoicing readiness, Free Zone structures, and accounting compliance."
        backgroundImage={PAGE_IMAGES.insightsHero}
        backgroundAlt="Dubai skyline architectural backdrop for UAE business insights"
        compact
      />

      {/* 02. Left Sticky Categories Sidebar + Right Blogs Grid */}
      <section className="bg-surface-warm py-14 sm:py-20">
        <div className="rma-container">
          <InsightsListingView
            posts={summaries}
            categories={INSIGHT_CATEGORIES}
            totalAllCount={ALL_INSIGHTS.length}
            categoryCounts={categoryCounts}
          />
        </div>
      </section>

      {/* 03. Advisory Invite Band */}
      <section className="border-t border-border-soft bg-white py-16">
        <div className="rma-container">
          <FormationReveal className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#E4D3AE] bg-[linear-gradient(100deg,#FFFFFF_0%,#FBF5E8_55%,#F2E4C6_100%)] p-8 sm:p-10 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Tailored Dubai Advisory
              </span>
              <h2 className="mt-2 text-[24px] font-semibold leading-tight text-plum sm:text-[30px]">
                Have a Specific Question About UAE Licensing or Tax Rules?
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-body">
                Speak directly with our Dubai business setup and FTA compliance
                advisors for guidance matched to your exact business model.
              </p>
            </div>
            <Link
              href="/contact?intent=consultation"
              className="group inline-flex min-h-[50px] shrink-0 items-center justify-center gap-2 rounded-full bg-plum px-7 py-3 text-[14.5px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
            >
              <span>Schedule a Consultation</span>
              <ArrowUpRight className="h-4.5 w-4.5 text-gold-soft" aria-hidden="true" />
            </Link>
          </FormationReveal>
        </div>
      </section>
    </div>
  );
}
