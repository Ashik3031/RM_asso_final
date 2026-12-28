import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  ChevronRight,
  Clock,
  MessageSquare,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { articleSchema, breadcrumbSchema } from "@/lib/schema";
import { ALL_INSIGHTS, getInsightBySlug } from "@/data/insights";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";
import { formatDate } from "@/lib/utils";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { FormationReveal } from "@/components/formation/FormationMotion";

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
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Centered Full-Bleed Image Editorial Header */}
      <section className="relative overflow-hidden bg-[#220831] pt-[112px] pb-14 text-white sm:pt-[126px] sm:pb-16">
        <Image
          src={post.featuredImage || PAGE_IMAGES.insightsHero}
          alt={post.featuredImageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_65%_at_50%_45%,rgba(44,13,62,0.78)_0%,rgba(28,7,40,0.92)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#210730] to-transparent"
        />

        <div className="rma-container relative z-10 flex flex-col items-center text-center">
          <FormationReveal className="flex max-w-4xl flex-col items-center">
            <nav
              aria-label="Breadcrumb"
              className="mb-5 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#2A0D3B]/65 px-4 py-1.5 text-[12px] font-medium text-lavender/90 backdrop-blur-md"
            >
              <Link href="/" className="transition-colors hover:text-gold-soft">
                Home
              </Link>
              <ChevronRight
                className="h-3.5 w-3.5 text-gold-soft/60"
                aria-hidden="true"
              />
              <Link
                href="/insights"
                className="transition-colors hover:text-gold-soft"
              >
                Insights
              </Link>
              <ChevronRight
                className="h-3.5 w-3.5 text-gold-soft/60"
                aria-hidden="true"
              />
              <Link
                href={`/insights/category/${post.category}`}
                className="text-gold-soft transition-colors hover:text-gold"
              >
                {post.categoryName}
              </Link>
            </nav>

            <div className="flex flex-wrap items-center justify-center gap-3 text-[12.5px] text-lavender/90">
              <Link
                href={`/insights/category/${post.category}`}
                className="rounded-full bg-gold px-3.5 py-1 text-[11.5px] font-semibold text-plum-deep"
              >
                {post.categoryName}
              </Link>
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-3.5 w-3.5 text-gold-soft"
                  aria-hidden="true"
                />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock
                  className="h-3.5 w-3.5 text-gold-soft"
                  aria-hidden="true"
                />
                {post.readingMinutes} min read
              </span>
            </div>

            <h1 className="mt-5 text-balance text-[30px] font-semibold leading-[1.14] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[46px]">
              {post.title}
            </h1>
            <p className="mt-4 max-w-2xl text-pretty text-[16px] leading-[1.7] text-lavender/90 sm:text-[17.5px]">
              {post.excerpt}
            </p>
          </FormationReveal>
        </div>
      </section>

      {/* Two-Column Publication Body + Sticky Dubai Advisory Sidebar */}
      <article className="bg-white py-14 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left 8 Cols: Featured Visual + Editorial Prose */}
            <div className="lg:col-span-8">
              {post.featuredImage && (
                <FormationReveal>
                  <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-[24px] border border-border-soft bg-surface-warm shadow-[0_14px_38px_rgba(25,5,31,0.08)]">
                    <Image
                      src={post.featuredImage}
                      alt={post.featuredImageAlt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-cover"
                    />
                  </div>
                </FormationReveal>
              )}

              <div
                className="prose-insights"
                dangerouslySetInnerHTML={{ __html: post.contentHtml }}
              />

              <div className="mt-12 border-t border-border-soft pt-8">
                <Link
                  href="/insights"
                  className="group inline-flex items-center gap-2 rounded-full border border-border-soft bg-surface-warm px-5 py-2.5 text-[13.5px] font-semibold text-plum transition-colors hover:border-gold hover:text-gold-dark"
                >
                  <ArrowLeft
                    className="h-4 w-4 text-gold-dark transition-transform group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                  <span>Back to All Insights</span>
                </Link>
              </div>
            </div>

            {/* Right 4 Cols: Sticky Editorial Advisory Desk + Related Reading */}
            <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-4">
              <div className="rounded-[24px] bg-plum p-6 text-white shadow-lg sm:p-7">
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                  RichMan Advisory Desk
                </span>
                <h2 className="mt-2 text-[20px] font-semibold leading-snug text-white">
                  Need Advice on This Topic?
                </h2>
                <p className="mt-2 text-[13.5px] leading-[1.65] text-lavender/90">
                  Speak with our Dubai corporate setup, accounting, and FTA tax
                  specialists for tailored next steps.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <a
                    href="#article-consultation"
                    className="bg-gradient-gold inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-plum-deep transition-all hover:brightness-105"
                  >
                    <span>Ask an Advisor</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:border-gold-soft hover:text-gold-soft"
                  >
                    <MessageSquare
                      className="h-4 w-4 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>WhatsApp Desk</span>
                  </a>
                </div>
              </div>

              {related.length > 0 && (
                <div className="rounded-[24px] border border-border-soft bg-surface-warm p-6">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    More in {post.categoryName}
                  </span>
                  <div className="mt-4 divide-y divide-border-soft">
                    {related.map((rel) => (
                      <Link
                        key={rel.id}
                        href={`/insights/${rel.slug}`}
                        className="group block py-3.5 first:pt-0 last:pb-0"
                      >
                        <p className="text-[11.5px] text-body">
                          {formatDate(rel.date)}
                        </p>
                        <h3 className="mt-1 text-[14.5px] font-semibold leading-snug text-plum transition-colors group-hover:text-gold-dark">
                          {rel.title}
                        </h3>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </aside>
          </div>
        </div>
      </article>

      {/* Bottom Compact Consultation */}
      <section
        id="article-consultation"
        className="border-t border-border-soft bg-surface-warm py-16 sm:py-20"
      >
        <div className="rma-container">
          <FormationReveal className="mx-auto max-w-3xl">
            <ConsultationForm
              compact
              heading="Need Specific Guidance on This Topic?"
              subtitle="Speak directly with a RichMan Associate corporate or tax consultant in Dubai."
            />
          </FormationReveal>
        </div>
      </section>
    </div>
  );
}
