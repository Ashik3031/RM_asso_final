"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MapPin, Plus, Quote } from "lucide-react";
import {
  CLIENT_STORIES,
  STORY_CATEGORIES,
  type ClientStory,
  type StoryCategory,
} from "@/data/client-stories";
import { ClientStoryModal } from "@/components/shared/ClientStoryModal";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ClientStoriesShowcase() {
  const prefersReduced = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<StoryCategory>("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const featured = CLIENT_STORIES[0];

  const filteredStories = useMemo(() => {
    if (activeCategory === "all") return CLIENT_STORIES;
    return CLIENT_STORIES.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredStories.findIndex((s) => s.id === selectedId);
  }, [filteredStories, selectedId]);

  const selectedStory: ClientStory | null = useMemo(() => {
    if (!selectedId) return null;
    return CLIENT_STORIES.find((s) => s.id === selectedId) ?? null;
  }, [selectedId]);

  const handlePrev = () => {
    if (filteredStories.length === 0) return;
    if (selectedIndex <= 0) {
      setSelectedId(filteredStories[filteredStories.length - 1].id);
    } else {
      setSelectedId(filteredStories[selectedIndex - 1].id);
    }
  };

  const handleNext = () => {
    if (filteredStories.length === 0) return;
    if (selectedIndex < 0 || selectedIndex >= filteredStories.length - 1) {
      setSelectedId(filteredStories[0].id);
    } else {
      setSelectedId(filteredStories[selectedIndex + 1].id);
    }
  };

  return (
    <>
      {/* 02. AWWWARDS EDITORIAL FEATURED STORY SPOTLIGHT (CRISP WHITE CANVAS) */}
      <section className="border-b border-border-soft bg-white py-20 lg:py-28">
        <div className="rma-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left 7 Cols: Cinematic Full-Bleed Story Visual */}
            <motion.button
              type="button"
              onClick={() => setSelectedId(featured.id)}
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: EASE }}
              className="group relative aspect-[16/11] w-full cursor-pointer overflow-hidden rounded-[30px] bg-[#240A33] text-left shadow-[0_24px_64px_rgba(32,8,46,0.14)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:col-span-7"
            >
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#210730]/90 via-[#210730]/25 to-transparent"
              />

              <div className="absolute left-6 top-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#240A33]/75 px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft backdrop-blur-md">
                <span>Featured Outcome</span>
                <span className="h-1 w-1 rounded-full bg-gold-soft" aria-hidden="true" />
                <span className="text-white/90">{featured.originRoute}</span>
              </div>

              <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 sm:inset-x-8 sm:bottom-8">
                <div>
                  <span className="block text-[30px] font-semibold leading-none tracking-[-0.03em] text-gold-soft sm:text-[38px]">
                    {featured.metricValue}
                  </span>
                  <span className="mt-1 block text-[13px] font-medium text-white/85">
                    {featured.metricLabel} · {featured.jurisdiction}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/95 text-plum shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-plum-deep"
                >
                  <Plus className="h-5 w-5" strokeWidth={2.4} />
                </span>
              </div>
            </motion.button>

            {/* Right 5 Cols: Restrained Apple Editorial Story Brief */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
              className="flex flex-col gap-6 lg:col-span-5"
            >
              <div className="flex items-center gap-2 text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{featured.eyebrow}</span>
              </div>

              <h2 className="text-balance text-[28px] font-semibold leading-[1.12] tracking-[-0.03em] text-plum sm:text-[36px]">
                {featured.fullTitle}
              </h2>

              <p className="text-[15.5px] leading-[1.72] text-body">
                {featured.summary}
              </p>

              <blockquote className="border-l-2 border-gold pl-5">
                <Quote
                  className="h-5 w-5 text-gold-dark/55"
                  aria-hidden="true"
                />
                <p className="mt-1.5 text-[15.5px] font-medium leading-[1.62] text-plum">
                  &ldquo;{featured.quote}&rdquo;
                </p>
                <footer className="mt-2 text-[12.5px] font-semibold text-gold-dark">
                  {featured.clientAttribution}
                </footer>
              </blockquote>

              {/* 3 Hairline Proof Metrics */}
              <div className="grid grid-cols-3 gap-4 border-y border-border-soft py-4">
                {featured.keyMetrics.map((m) => (
                  <div key={m.label}>
                    <span className="block text-[20px] font-semibold tracking-[-0.025em] text-plum sm:text-[22px]">
                      {m.value}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] text-body">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setSelectedId(featured.id)}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 rounded-full bg-plum px-7 py-3 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-plum-rich"
                >
                  <span>Read Full Case Study</span>
                  <Plus className="h-4 w-4 text-gold-soft" aria-hidden="true" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 03. APPLE INTERACTIVE PORTRAIT GALLERY WITH CATEGORY PILLS */}
      <section id="stories-gallery" className="bg-[#F7F5F2] py-20 lg:py-28">
        <div className="rma-container flex flex-col gap-12">
          {/* Header + Apple Pill Filter Bar */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Case Study Archive
              </span>
              <h2 className="mt-2 text-balance text-[30px] font-semibold leading-[1.1] tracking-[-0.03em] text-plum sm:text-[42px]">
                Every Structure.{" "}
                <span className="text-gold-dark">Every Milestone.</span>
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter client success stories"
              className="flex flex-wrap items-center gap-2"
            >
              {STORY_CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`relative cursor-pointer rounded-full px-4.5 py-2.5 text-[13px] font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "border border-plum/10 bg-white text-plum hover:border-gold/60 hover:text-gold-dark"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="stories-category-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 rounded-full bg-plum shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3-Column Apple Rounded Portrait Feature Cards */}
          <motion.div
            layout={!prefersReduced}
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
          >
            <AnimatePresence mode="popLayout">
              {filteredStories.map((story) => (
                <motion.button
                  key={story.id}
                  type="button"
                  layout={!prefersReduced}
                  initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
                  }
                  transition={{ duration: 0.38, ease: EASE }}
                  onClick={() => setSelectedId(story.id)}
                  className="group relative flex aspect-[4/5] w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[28px] bg-[#240A33] text-left shadow-[0_14px_40px_rgba(32,8,46,0.1)] transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_66px_rgba(32,8,46,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  <Image
                    src={story.image}
                    alt={story.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#210730]/88 via-[#210730]/42 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#210730]/95 via-[#210730]/55 to-transparent"
                  />

                  <div className="relative z-10 p-6 sm:p-7">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                      {story.eyebrow}
                    </p>
                    <h3 className="mt-2 text-balance text-[23px] font-semibold leading-[1.18] tracking-[-0.025em] text-white sm:text-[26px]">
                      {story.shortHeadline}
                    </h3>
                  </div>

                  <div className="relative z-10 flex items-end justify-between gap-4 p-6 sm:p-7">
                    <div>
                      <span className="block text-[26px] font-semibold leading-none tracking-[-0.03em] text-gold-soft sm:text-[30px]">
                        {story.metricValue}
                      </span>
                      <span className="mt-1.5 block text-[12.5px] font-medium text-white/85">
                        {story.metricLabel} · {story.originRoute}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/95 text-plum shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:bg-gold group-hover:text-plum-deep"
                    >
                      <Plus className="h-5 w-5" strokeWidth={2.4} />
                    </span>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Expandable Apple Case Study Sheet */}
      <ClientStoryModal
        story={selectedStory}
        onClose={() => setSelectedId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  );
}
