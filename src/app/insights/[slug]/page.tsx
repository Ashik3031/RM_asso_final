import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { ALL_INSIGHTS, getInsightBySlug } from "@/data/insights";
import { formatDate } from "@/lib/utils";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export function generateStaticParams() {
  return ALL_INSIGHTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) return {};
  return buildMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/insights/${post.slug}`,
    type: "article",
    publishedTime: post.date,
    modifiedTime: post.modified,
    image: post.featuredImage || "/images/hero-dubai-poster.jpg",
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getInsightBySlug(slug);
  if (!post) notFound();

  const related = ALL_INSIGHTS.filter(
    (p) => p.slug !== post.slug && p.category === post.category
  ).slice(0, 3);

  const jsonLd = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Insights", path: "/insights" },
      { name: post.categoryName, path: `/insights/category/${post.category}` },
      { name: post.title, path: `/insights/${post.slug}` },
    ]),
    articleSchema({
      title: post.title,
      description: post.seoDescription,
      path: `/insights/${post.slug}`,
      datePublished: post.date,
      dateModified: post.modified,
      image: post.featuredImage,
    }),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Article Header */}
      <section className="bg-gradient-dark-primary pt-28 pb-14 text-white sm:pt-32 sm:pb-16">
        <div className="rma-container">
          <div className="max-w-4xl">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Insights", href: "/insights" },
              { label: post.categoryName, href: `/insights/category/${post.category}` },
              { label: post.title },
            ]}
            tone="dark"
          />

          <div className="flex flex-wrap items-center gap-3 text-xs text-white/80">
            <Link
              href={`/insights/category/${post.category}`}
              className="rounded bg-gold px-2.5 py-1 font-bold text-navy"
            >
              {post.categoryName}
            </Link>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <time dateTime={post.date}>{formatDate(post.date)}</time>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              {post.readingMinutes} min read
            </span>
          </div>

          <h1 className="mt-4 font-heading text-3xl font-semibold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.625rem]">
            {post.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-lavender">
            {post.excerpt}
          </p>
          </div>
        </div>
      </section>

      {/* Featured Image + Body */}
      <article className="bg-white py-12 sm:py-16">
        <div className="rma-container">
          <div className="max-w-4xl">
          {post.featuredImage && (
            <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-lg border border-soft-grey bg-surface">
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          )}

          <div
            className="prose-insights"
            dangerouslySetInnerHTML={{ __html: post.contentHtml }}
          />

          <div className="mt-12 border-t border-soft-grey pt-8">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt hover:text-navy"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Insights</span>
            </Link>
          </div>
          </div>
        </div>
      </article>

      {/* Related Articles + Consultation */}
      <section className="border-t border-soft-grey bg-surface py-16">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cobalt">
                RELATED READING
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-navy">
                More in {post.categoryName}
              </h2>
              <div className="mt-6 space-y-4">
                {related.map((rel) => (
                  <Link
                    key={rel.id}
                    href={`/insights/${rel.slug}`}
                    className="group block rounded-lg border border-soft-grey bg-white p-5 transition-colors hover:border-cobalt"
                  >
                    <p className="text-xs text-body">{formatDate(rel.date)}</p>
                    <h3 className="mt-1 font-heading text-base font-bold text-navy group-hover:text-cobalt">
                      {rel.title}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cobalt">
                      <span>Read Article</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <ConsultationForm
                compact
                heading="Need Specific Guidance on This Topic?"
                subtitle="Speak directly with a RichMan Associate corporate or tax consultant in Dubai."
              />
            </div>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
