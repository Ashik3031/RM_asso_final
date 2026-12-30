"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Quote,
  X,
} from "lucide-react";
import type { ClientStory } from "@/data/client-stories";

interface ClientStoryModalProps {
  story: ClientStory | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ClientStoryModal({
  story,
  onClose,
  onPrev,
  onNext,
}: ClientStoryModalProps) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!story) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [story, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {story && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="story-modal-title"
          initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.24 }}
          onClick={onClose}
          className="rma-home-theme fixed inset-0 z-[95] flex items-center justify-center bg-[#1C0628]/72 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            key={story.id}
            initial={
              prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }
            }
            transition={{ duration: 0.34, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90svh] w-full max-w-3xl overflow-y-auto rounded-[30px] border border-plum/10 bg-white shadow-[0_32px_90px_rgba(20,5,30,0.45)]"
          >
            {/* Floating Apple-Style Circular Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="sticky top-4 right-4 z-30 float-right mr-4 mt-4 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#240A33]/88 text-white shadow-lg backdrop-blur-md transition-all hover:scale-105 hover:bg-gold hover:text-plum-deep"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            {/* Top Hero Visual */}
            <div className="relative -mt-14 aspect-[16/9] w-full overflow-hidden bg-[#240A33]">
              <Image
                src={story.image}
                alt={story.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33] via-[#240A33]/45 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 flex flex-col gap-2 text-white sm:inset-x-9 sm:bottom-8">
                <div className="flex flex-wrap items-center gap-2.5 text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                  <span>{story.eyebrow}</span>
                  <span className="h-1 w-1 rounded-full bg-gold-soft/75" aria-hidden="true" />
                  <span className="inline-flex items-center gap-1 text-white/85">
                    <MapPin className="h-3 w-3 text-gold-soft" aria-hidden="true" />
                    {story.originRoute}
                  </span>
                </div>
                <h3
                  id="story-modal-title"
                  className="text-balance text-[23px] font-semibold leading-[1.18] tracking-[-0.025em] sm:text-[30px]"
                >
                  {story.fullTitle}
                </h3>
              </div>
            </div>

            {/* Body Content */}
            <div className="flex flex-col gap-8 p-6 sm:p-9">
              {/* Crisp 3-Column Metric Row */}
              <div className="grid grid-cols-3 divide-x divide-plum/10 rounded-2xl border border-border-soft bg-[#FAF8F5] py-4 text-center">
                {story.keyMetrics.map((m) => (
                  <div key={m.label} className="px-2 sm:px-4">
                    <span className="block text-[20px] font-semibold tracking-[-0.025em] text-plum sm:text-[26px]">
                      {m.value}
                    </span>
                    <span className="mt-0.5 block text-[11.5px] font-medium text-body sm:text-[12.5px]">
                      {m.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* Narrative: Challenge -> Solution -> Outcome */}
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    01 · Challenge
                  </span>
                  <p className="text-[14px] leading-[1.68] text-body">
                    {story.challenge}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    02 · RichMan Approach
                  </span>
                  <p className="text-[14px] leading-[1.68] text-body">
                    {story.solution}
                  </p>
                </div>
                <div className="flex flex-col gap-1.5">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                    03 · Verified Outcome
                  </span>
                  <p className="text-[14px] leading-[1.68] text-body">
                    {story.outcome}
                  </p>
                </div>
              </div>

              {/* Client Quote */}
              <blockquote className="rounded-2xl border border-[#E9DFC9] bg-[#FAF6EE] p-6">
                <Quote className="h-6 w-6 text-gold-dark/50" aria-hidden="true" />
                <p className="mt-2 text-[16.5px] font-medium leading-[1.6] tracking-[-0.01em] text-plum sm:text-[18px]">
                  &ldquo;{story.quote}&rdquo;
                </p>
                <footer className="mt-3 text-[13px] font-semibold text-gold-dark">
                  — {story.clientAttribution}
                </footer>
              </blockquote>

              {/* Services Delivered */}
              <div className="flex flex-col gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-plum/60">
                  Delivered Scope · {story.jurisdiction}
                </span>
                <div className="flex flex-wrap gap-2">
                  {story.servicesDelivered.map((srv) => (
                    <span
                      key={srv}
                      className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface-warm px-3.5 py-1.5 text-[12.5px] font-medium text-plum"
                    >
                      <CheckCircle2
                        className="h-3.5 w-3.5 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{srv}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Bottom Action Bar + Story Stepper */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-soft pt-6">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/consultation"
                    onClick={onClose}
                    className="bg-gradient-gold inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-plum-deep transition-all hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span>Start a Similar Setup</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={story.relatedHref}
                    onClick={onClose}
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full border border-border-soft px-5 py-2.5 text-[13.5px] font-semibold text-plum transition-colors hover:border-plum"
                  >
                    <span>{story.relatedLabel}</span>
                  </Link>
                </div>

                {(onPrev || onNext) && (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous story"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-soft bg-surface-warm text-plum transition-colors hover:border-plum hover:bg-plum hover:text-gold-soft"
                    >
                      <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next story"
                      className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-soft bg-surface-warm text-plum transition-colors hover:border-plum hover:bg-plum hover:text-gold-soft"
                    >
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
