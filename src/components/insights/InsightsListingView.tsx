"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  FolderOpen,
  Search,
  Sparkles,
} from "lucide-react";
import type { InsightCategory } from "@/data/insights";
import { PAGE_IMAGES } from "@/data/page-images";
import { formatDate, cn } from "@/lib/utils";
import {
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

export interface InsightSummary {
  id: number;
  slug: string;
  date: string;
  title: string;
  excerpt: string;
  category: string;
  categoryName: string;
  readingMinutes: number;
  featuredImage: string | null;
  featuredImageAlt: string;
}

interface InsightsListingViewProps {
  posts: InsightSummary[];
  categories: InsightCategory[];
  activeCategory?: string;
  totalAllCount?: number;
  categoryCounts?: Record<string, number>;
}

const PER_PAGE = 9;

export function InsightsListingView({
  posts,
  categories,
  activeCategory,
  totalAllCount,
  categoryCounts,
}: InsightsListingViewProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const computedCounts = useMemo(() => {
    if (categoryCounts) return categoryCounts;
    const counts: Record<string, number> = {};
    for (const p of posts) {
      counts[p.category] = (counts[p.category] ?? 0) + 1;
    }
    return counts;
  }, [categoryCounts, posts]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.categoryName.toLowerCase().includes(q)
    );
  }, [posts, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PER_PAGE;
  const visible = filtered.slice(startIdx, startIdx + PER_PAGE);

  const showFeatured =
    safePage === 1 && !query.trim() && visible.length > 0;
  const featuredPost = showFeatured ? visible[0] : null;
  const gridPosts = showFeatured ? visible.slice(1) : visible;

  const activeCategoryName =
    categories.find((c) => c.slug === activeCategory)?.name ?? "All Articles";

  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
      {/* ========================================================================
          LEFT STICKY SIDEBAR: SEARCH + VERTICAL CATEGORIES + ADVISORY CARD
         ======================================================================== */}
      <aside className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-3">
        {/* Search & Vertical Categories Card */}
        <div className="rounded-[24px] border border-border-soft bg-white p-5 shadow-[0_8px_28px_rgba(25,5,31,0.04)] sm:p-6">
          <search>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="relative flex items-center"
            >
              <label htmlFor="insights-search" className="visually-hidden">
                Search UAE business insights
              </label>
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-body"
                aria-hidden="true"
              />
              <input
                id="insights-search"
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setPage(1);
                }}
                placeholder="Search guides, tax, visas..."
                className="min-h-[44px] w-full rounded-full border border-border-soft bg-surface-warm/70 pl-10 pr-4 text-[13.5px] text-ink transition-colors focus:border-gold focus:bg-white focus:outline-none"
              />
            </form>
          </search>

          <div className="mt-6">
            <div className="mb-3 flex items-center gap-2 px-1">
              <FolderOpen
                className="h-4 w-4 text-gold-dark"
                aria-hidden="true"
              />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Categories
              </span>
            </div>

            <nav aria-label="Article categories" className="flex flex-col gap-1.5">
              <Link
                href="/insights"
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-[13.5px] font-semibold transition-all duration-200",
                  !activeCategory
                    ? "bg-plum text-white shadow-xs"
                    : "text-plum hover:bg-surface-warm hover:text-gold-dark"
                )}
              >
                <span>All Articles</span>
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] tabular-nums",
                    !activeCategory
                      ? "bg-gold/25 text-gold-soft"
                      : "bg-surface-warm text-body"
                  )}
                >
                  {totalAllCount ?? posts.length}
                </span>
              </Link>

              {categories.map((cat) => {
                const isActive = activeCategory === cat.slug;
                const count = computedCounts[cat.slug] ?? 0;
                return (
                  <Link
                    key={cat.slug}
                    href={`/insights/category/${cat.slug}`}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium transition-all duration-200",
                      isActive
                        ? "bg-plum font-semibold text-white shadow-xs"
                        : "text-ink hover:bg-surface-warm hover:text-plum"
                    )}
                  >
                    <span className="truncate">{cat.name}</span>
                    <span
                      className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums",
                        isActive
                          ? "bg-gold/25 text-gold-soft"
                          : "bg-surface-warm text-body"
                      )}
                    >
                      {count}
                    </span>
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Compact Dark-Plum Editorial Advisory CTA */}
        <div className="bg-gradient-plum-section hidden flex-col gap-4 rounded-[24px] border border-plum-rich p-6 text-white shadow-[0_18px_42px_rgba(25,5,31,0.16)] lg:flex">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-gold/35 bg-gold/10 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>Dubai Advisory</span>
          </span>
          <h3 className="text-[18px] font-semibold leading-snug text-white">
            Need Clarity on UAE Setup or Tax?
          </h3>
          <p className="text-[13px] leading-[1.6] text-lavender/85">
            Speak directly with a RichMan Associate consultant for tailored
            guidance.
          </p>
          <Link
            href="/contact?intent=consultation"
            className="bg-gradient-gold inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-semibold text-plum-deep transition-all hover:brightness-105"
          >
            <span>Book Consultation</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </aside>

      {/* ========================================================================
          RIGHT MAIN CONTENT: FEATURED BRIEFING + 2-COLUMN ELEVATED BLOG CARDS
         ======================================================================== */}
      <div className="flex flex-col gap-8 lg:col-span-9">
        {/* Top Result Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-soft pb-4">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
              Editorial Archive
            </span>
            <h2 className="mt-0.5 text-[22px] font-semibold tracking-[-0.02em] text-plum sm:text-[26px]">
              {query.trim() ? `Results for "${query.trim()}"` : activeCategoryName}
            </h2>
          </div>
          <span className="rounded-full border border-border-soft bg-white px-3.5 py-1.5 text-[12px] font-semibold text-body tabular-nums">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
          </span>
        </div>

        {visible.length === 0 ? (
          <div className="rounded-[24px] border border-border-soft bg-white p-12 text-center shadow-xs">
            <p className="text-[19px] font-semibold text-plum">
              No articles matched &ldquo;{query}&rdquo;
            </p>
            <p className="mt-2 text-[14.5px] text-body">
              Try searching for corporate tax, freezone, mainland, e-invoicing,
              or crypto.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setPage(1);
              }}
              className="mt-5 cursor-pointer rounded-full bg-plum px-6 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-plum-rich"
            >
              Reset Search
            </button>
          </div>
        ) : (
          <>
            {/* Featured Lead Article Horizontal Card */}
            {featuredPost && (
              <article className="group grid grid-cols-1 overflow-hidden rounded-[26px] border border-border-soft bg-white shadow-[0_10px_34px_rgba(25,5,31,0.06)] transition-all duration-300 hover:border-gold/60 hover:shadow-[0_24px_54px_rgba(25,5,31,0.1)] md:grid-cols-12">
                <Link
                  href={`/insights/${featuredPost.slug}`}
                  className="relative min-h-[240px] overflow-hidden bg-plum-deep md:col-span-6 md:min-h-[310px]"
                >
                  <Image
                    src={
                      featuredPost.featuredImage || PAGE_IMAGES.insightsFallback
                    }
                    alt={featuredPost.featuredImageAlt}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33]/80 via-transparent to-transparent"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-gold px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-plum-deep shadow-sm">
                    Featured Briefing
                  </span>
                </Link>

                <div className="flex flex-col justify-between gap-5 p-6 sm:p-8 md:col-span-6">
                  <div className="flex flex-col gap-3">
                    <div className="flex flex-wrap items-center gap-3 text-[12px] text-body">
                      <Link
                        href={`/insights/category/${featuredPost.category}`}
                        className="rounded-full border border-[#E9D5A7] bg-[#FBF3E0] px-2.5 py-0.5 font-semibold text-gold-dark transition-colors hover:bg-plum hover:text-gold-soft"
                      >
                        {featuredPost.categoryName}
                      </Link>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        <time dateTime={featuredPost.date}>
                          {formatDate(featuredPost.date)}
                        </time>
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                        {featuredPost.readingMinutes} min
                      </span>
                    </div>

                    <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-plum transition-colors group-hover:text-gold-dark sm:text-[25px]">
                      <Link href={`/insights/${featuredPost.slug}`}>
                        {featuredPost.title}
                      </Link>
                    </h3>

                    <p className="line-clamp-3 text-[14.5px] leading-[1.68] text-body">
                      {featuredPost.excerpt}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-border-soft pt-4">
                    <Link
                      href={`/insights/${featuredPost.slug}`}
                      className="inline-flex items-center gap-2 text-[14px] font-semibold text-plum transition-colors group-hover:text-gold-dark"
                    >
                      <span>Read Full Briefing</span>
                      <ArrowUpRight className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/insights/${featuredPost.slug}`}
                      aria-label={`Read ${featuredPost.title}`}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-plum text-gold-soft transition-transform duration-300 group-hover:translate-x-0.5"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            )}

            {/* Generous 2-Column Editorial Blog Cards */}
            {gridPosts.length > 0 && (
              <FormationStagger
                key={`${activeCategory ?? "all"}-${safePage}-${query}`}
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
              >
                {gridPosts.map((post) => (
                  <FormationStaggerItem key={post.id} className="h-full">
                    <article className="group flex h-full flex-col justify-between overflow-hidden rounded-[24px] border border-border-soft bg-white shadow-[0_6px_26px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/60 hover:shadow-[0_22px_48px_rgba(25,5,31,0.1)]">
                      <div>
                        <Link
                          href={`/insights/${post.slug}`}
                          className="relative block aspect-[16/10] w-full overflow-hidden bg-plum-deep"
                        >
                          <Image
                            src={
                              post.featuredImage || PAGE_IMAGES.insightsFallback
                            }
                            alt={post.featuredImageAlt}
                            fill
                            sizes="(max-width: 768px) 100vw, 38vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#240A33]/85 via-[#240A33]/30 to-transparent"
                          />
                          <div className="absolute right-4 bottom-3.5 left-4 flex items-center justify-between gap-2">
                            <span className="rounded-full border border-white/20 bg-[#2A0D3B]/80 px-3 py-1 text-[11px] font-semibold text-gold-soft backdrop-blur-md">
                              {post.categoryName}
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#2A0D3B]/75 px-2.5 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                              <Clock className="h-3 w-3 text-gold-soft" aria-hidden="true" />
                              {post.readingMinutes}m read
                            </span>
                          </div>
                        </Link>

                        <div className="p-6">
                          <time
                            dateTime={post.date}
                            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-body"
                          >
                            <Calendar className="h-3.5 w-3.5 text-gold-dark" aria-hidden="true" />
                            <span>{formatDate(post.date)}</span>
                          </time>

                          <h3 className="mt-2.5 line-clamp-2 text-[19.5px] font-semibold leading-snug tracking-[-0.015em] text-plum transition-colors group-hover:text-gold-dark">
                            <Link href={`/insights/${post.slug}`}>
                              {post.title}
                            </Link>
                          </h3>

                          <p className="mt-2.5 line-clamp-3 text-[14px] leading-[1.68] text-body">
                            {post.excerpt}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between border-t border-border-soft px-6 py-4">
                        <Link
                          href={`/insights/${post.slug}`}
                          className="text-[13.5px] font-semibold text-plum transition-colors group-hover:text-gold-dark"
                        >
                          Read Article
                        </Link>
                        <Link
                          href={`/insights/${post.slug}`}
                          aria-label={`Read ${post.title}`}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-border-soft bg-surface-warm text-plum transition-all duration-200 group-hover:border-plum group-hover:bg-plum group-hover:text-gold-soft"
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  </FormationStaggerItem>
                ))}
              </FormationStagger>
            )}
          </>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav
            aria-label="Insights pagination"
            className="flex items-center justify-center gap-2 pt-4"
          >
            {Array.from({ length: totalPages }).map((_, idx) => {
              const pNum = idx + 1;
              const active = pNum === safePage;
              return (
                <button
                  key={pNum}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setPage(pNum);
                    window.scrollTo({ top: 260, behavior: "smooth" });
                  }}
                  className={cn(
                    "min-h-[42px] min-w-[42px] cursor-pointer rounded-full border px-3 text-[13.5px] font-semibold tabular-nums transition-all duration-200",
                    active
                      ? "border-plum bg-plum text-white shadow-xs"
                      : "border-border-soft bg-white text-plum hover:border-gold hover:text-gold-dark"
                  )}
                >
                  {pNum}
                </button>
              );
            })}
          </nav>
        )}
      </div>
    </div>
  );
}
