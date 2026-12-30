"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Plus } from "lucide-react";
import { CLIENT_STORIES } from "@/data/client-stories";

const STORY_VIDEO_SRC = encodeURI(
  "/videos/Another successful milestone! 🎉 A happy client, a smooth licence handover, and another business .mp4"
);

export function ClientSuccessStoriesSection() {
  // The client stories page has its own hero, so skip the title and self-link there.
  const showHeader = usePathname() !== "/insights/client-success-stories";
  const story = CLIENT_STORIES[0];

  if (!story) return null;

  return (
    <section
      id="client-success-stories"
      aria-label="Client success story"
      className="overflow-hidden bg-[#F5F5F7] py-20 lg:py-28"
    >
      <div className="rma-container">
        {showHeader && (
          <h2
            className="mb-10 text-center text-[24px] font-semibold tracking-[-0.02em] text-plum sm:text-[28px] lg:mb-14"
          >
            Client success story
          </h2>
        )}

        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          {/* Video on one side */}
          <div className="lg:col-span-5">
            <div className="group relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-[#240A33] lg:aspect-[4/5]">
              <video
                src={STORY_VIDEO_SRC}
                poster={story.image}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label={story.imageAlt}
                className="h-full w-full object-cover object-center transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.02]"
              />
              <Link
                href={`/insights/client-success-stories/${story.slug}`}
                className="absolute inset-0 flex cursor-pointer items-end justify-end rounded-[inherit] p-5 focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-gold sm:p-6"
              >
                <span className="inline-flex items-center gap-3 rounded-full bg-white/85 py-2 pl-5 pr-2 text-[15px] font-semibold text-plum backdrop-blur-xl transition-colors group-hover:bg-white">
                  Read full story
                  <span
                    aria-hidden="true"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-plum text-white"
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </span>
              </Link>
            </div>
          </div>

          {/* Story on the other */}
          <div className="lg:col-span-7">
            <h3
              className="text-balance text-[32px] font-semibold leading-[1.08] tracking-[-0.03em] text-plum sm:text-[44px]"
            >
              {story.shortHeadline}
            </h3>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-[16px] text-plum/65">
              <span>{story.originRoute}</span>
              <span>{story.jurisdiction}</span>
            </p>

            {story.quote && (
              <figure className="mt-8">
                <blockquote className="text-pretty text-[20px] font-medium leading-[1.5] tracking-[-0.015em] text-plum sm:text-[23px]">
                  &ldquo;{story.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-4 text-[15px] text-plum/65">
                  {story.clientAttribution}
                </figcaption>
              </figure>
            )}

            {story.keyMetrics.length > 0 && (
              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-6 border-t border-plum/15 pt-7">
                {story.keyMetrics.map((m) => (
                  <div key={m.label} className="flex flex-col-reverse">
                    <dt className="mt-2 text-[14px] text-plum/65">{m.label}</dt>
                    <dd className="text-[30px] font-semibold leading-none tracking-[-0.03em] text-gold-dark sm:text-[36px]">
                      {m.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </div>

        {showHeader && (
          <div className="mt-14 text-center">
            <Link
              href="/insights/client-success-stories"
              className="inline-flex items-center gap-1 text-[17px] font-medium text-plum underline-offset-4 hover:underline"
            >
              Explore client stories
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}