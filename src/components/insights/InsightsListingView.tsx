"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, ArrowRight, Clock } from "lucide-react";
import type { InsightCategory } from "@/data/insights";
import { formatDate, cn } from "@/lib/utils";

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
}

const PER_PAGE = 9;

export function InsightsListingView({
  posts,
  categories,
  activeCategory,
}: InsightsListingViewProps) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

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
  const visible = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);

  return (
    <div className="space-y-10">
      {/* Category Pills + Semantic <search> */}
      <div className="flex flex-col justify-between gap-5 border-b border-soft-grey pb-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2">
          <Link
            href="/insights"
            className={cn(
              "rounded-md px-3.5 py-2 text-xs font-semibold transition-colors",
              !activeCategory
                ? "bg-navy text-white"
                : "border border-soft-grey bg-white text-navy hover:border-cobalt"
            )}
          >
            All Articles ({posts.length})
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/insights/category/${cat.slug}`}
              className={cn(
                "rounded-md px-3.5 py-2 text-xs font-semibold transition-colors",
                activeCategory === cat.slug
                  ? "bg-navy text-white"
                  : "border border-soft-grey bg-white text-navy hover:border-cobalt"
              )}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        <search className="w-full lg:w-72">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="relative flex items-center"
          >
            <label htmlFor="insights-search" className="visually-hidden">
              Search UAE business insights
            </label>
            <Search
              className="pointer-events-none absolute left-3 h-4 w-4 text-body"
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
              placeholder="Search tax, licensing, visas..."
              className="min-h-[44px] w-full rounded-md border border-soft-grey bg-white pl-9 pr-3 text-sm text-ink focus:border-cobalt focus:outline-none"
            />
          </form>
        </search>
      </div>

      {/* Results grid */}
      {visible.length === 0 ? (
        <div className="rounded-lg border border-soft-grey bg-white p-12 text-center">
          <p className="font-heading text-lg font-bold text-navy">
            No articles matched &ldquo;{query}&rdquo;
          </p>
          <p className="mt-2 text-sm text-body">
            Try searching for corporate tax, freezone, mainland, e-invoicing, or crypto.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setPage(1);
            }}
            className="mt-5 rounded-md bg-navy px-5 py-2.5 text-sm font-semibold text-white"
          >
            Reset Search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <article
              key={post.id}
              className="group flex flex-col justify-between overflow-hidden rounded-lg border border-soft-grey bg-white transition-shadow hover:shadow-md"
            >
              <div>
                <Link
                  href={`/insights/${post.slug}`}
                  className="relative block aspect-[16/9] w-full overflow-hidden bg-navy"
                >
                  <Image
                    src={post.featuredImage || "/images/formation-freezone.jpg"}
                    alt={post.featuredImageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </Link>

                <div className="p-6">
                  <div className="flex flex-wrap items-center gap-2.5 text-xs">
                    <Link
                      href={`/insights/category/${post.category}`}
                      className="rounded bg-surface px-2 py-0.5 font-semibold text-cobalt hover:bg-navy hover:text-white"
                    >
                      {post.categoryName}
                    </Link>
                    <time dateTime={post.date} className="text-body">
                      {formatDate(post.date)}
                    </time>
                    <span className="inline-flex items-center gap-1 text-body">
                      <Clock className="h-3 w-3" aria-hidden="true" />
                      {post.readingMinutes}m
                    </span>
                  </div>

                  <h2 className="mt-3 font-heading text-lg font-bold leading-snug text-navy group-hover:text-cobalt">
                    <Link href={`/insights/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-body">
                    {post.excerpt}
                  </p>
                </div>
              </div>

              <div className="border-t border-soft-grey px-6 py-4">
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-cobalt hover:text-navy"
                >
                  <span>Read Article</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <nav aria-label="Insights pagination" className="flex items-center justify-center gap-2 pt-4">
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
                  window.scrollTo({ top: 200, behavior: "smooth" });
                }}
                className={cn(
                  "min-h-[42px] min-w-[42px] rounded-md border px-3 text-sm font-semibold transition-colors",
                  active
                    ? "border-navy bg-navy text-white"
                    : "border-soft-grey bg-white text-navy hover:border-cobalt"
                )}
              >
                {pNum}
              </button>
            );
          })}
        </nav>
      )}
    </div>
  );
}
