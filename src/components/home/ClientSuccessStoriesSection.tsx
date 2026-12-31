import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CLIENT_STORIES } from "@/data/client-stories";

export function ClientSuccessStoriesSection() {
  const story = CLIENT_STORIES[0];
  if (!story) return null;

  return (
    <section
      id="client-success-stories"
      aria-labelledby="client-stories-heading"
      className="border-b border-border-soft bg-white py-20 lg:py-24"
    >
      <div className="rma-container flex flex-col gap-10">
        {/* Home-Synced Minimal Editorial Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex max-w-2xl flex-col gap-2">
            <span className="text-[12px] font-semibold uppercase leading-[16px] tracking-widest text-gold-dark">
              Client Success Story
            </span>
            <h2
              id="client-stories-heading"
              className="m-0 text-balance text-[26px] font-semibold leading-[32px] tracking-[-0.3px] text-plum md:text-[38px] md:leading-[44px] md:tracking-[-0.6px]"
            >
              Real Founders.{" "}
              <span className="text-gold-dark">Real UAE Milestones.</span>
            </h2>
          </div>

          <Link
            href="/insights/client-success-stories"
            className="group inline-flex w-fit items-center gap-2 rounded-full border border-border-soft bg-surface-warm px-5 py-2.5 text-[13px] font-semibold text-plum transition-colors hover:border-gold hover:bg-white hover:text-gold-dark"
          >
            <span>All Client Stories</span>
            <ArrowUpRight
              className="h-4 w-4 text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Minimal Framed Dual-Panel Showcase Card (Synced with Home Page Surface & Palette) */}
        <article className="group grid grid-cols-1 gap-4 rounded-[28px] border border-border-soft bg-surface-warm p-3 shadow-[0_8px_36px_rgba(25,5,31,0.04)] transition-all duration-300 hover:border-gold/50 hover:shadow-[0_20px_54px_rgba(25,5,31,0.08)] sm:p-4 lg:grid-cols-12 lg:gap-5 lg:p-5">
          {/* Left 5 Cols: Clean Framed Story Photograph */}
          <Link
            href={`/insights/client-success-stories/${story.slug}`}
            className="relative aspect-[4/4.2] w-full overflow-hidden rounded-[22px] bg-[#240A33] lg:col-span-5 lg:aspect-auto lg:min-h-[450px]"
          >
            <Image
              src={story.image}
              alt={story.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[50%_35%] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#240A33]/90 via-[#240A33]/35 to-transparent"
            />

            <div className="absolute inset-x-5 bottom-5 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#240A33]/75 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft backdrop-blur-md">
                {story.eyebrow}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium text-white backdrop-blur-md">
                {story.originRoute}
              </span>
            </div>
          </Link>

          {/* Right 7 Cols: Crisp Minimal White Editorial Panel */}
          <div className="flex flex-col justify-between gap-7 rounded-[22px] bg-white p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-gold"
                  aria-hidden="true"
                />
                <span>{story.jurisdiction}</span>
              </div>

              <h3 className="text-balance text-[24px] font-semibold leading-[1.16] tracking-[-0.025em] text-plum sm:text-[30px] lg:text-[34px]">
                <Link
                  href={`/insights/client-success-stories/${story.slug}`}
                  className="transition-colors hover:text-gold-dark"
                >
                  {story.shortHeadline}
                </Link>
              </h3>

              <p className="text-pretty text-[15px] leading-[1.7] text-body sm:text-[15.5px]">
                {story.summary}
              </p>

              <blockquote className="border-l-2 border-gold pl-4 text-pretty text-[15px] font-medium leading-[1.68] text-plum/90 sm:text-[15.5px]">
                &ldquo;{story.quote}&rdquo;
                <footer className="mt-2 text-[12.5px] font-semibold text-gold-dark">
                  — {story.clientAttribution}
                </footer>
              </blockquote>
            </div>

            <div className="flex flex-col gap-6">
              {/* Clean 3-Column Hairline Metrics */}
              {story.keyMetrics.length > 0 && (
                <dl className="grid grid-cols-3 gap-4 border-y border-border-soft py-5">
                  {story.keyMetrics.map((m) => (
                    <div key={m.label} className="flex flex-col-reverse">
                      <dt className="mt-1 text-[12px] font-medium text-body">
                        {m.label}
                      </dt>
                      <dd className="text-[22px] font-semibold leading-none tracking-[-0.025em] text-plum tabular-nums sm:text-[26px]">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {/* Minimal Action Row */}
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  href={`/insights/client-success-stories/${story.slug}`}
                  className="group/btn inline-flex min-h-[46px] items-center gap-2.5 rounded-full bg-plum px-6 py-2.5 text-[14px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-plum-rich"
                >
                  <span>Read Full Story</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-gold-soft transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>

                <Link
                  href="/consultation"
                  className="group/link inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-plum transition-colors hover:text-gold-dark"
                >
                  <span>Start a similar setup</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-gold-dark transition-transform duration-200 group-hover/link:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
