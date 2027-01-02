"use client";

import React, { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  FileCheck2,
  RotateCcw,
} from "lucide-react";

export interface LicenseStepItem {
  step: string;
  title: string;
  description: string;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LicenseFilingTimeline({
  title,
  intro,
  steps,
}: {
  title: string;
  intro?: string;
  steps: LicenseStepItem[];
}) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  if (steps.length === 0) return null;

  const activeStep = steps[activeIndex] ?? steps[0];
  const progressPct =
    steps.length > 1 ? (activeIndex / (steps.length - 1)) * 100 : 100;

  return (
    <section
      id="license-steps"
      className="bg-gradient-plum-section relative overflow-hidden py-20 text-white lg:py-24"
    >
      {/* Subtle Ambient Champagne & Royal Violet Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-gold/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 left-0 h-80 w-80 rounded-full bg-[#642585]/45 blur-3xl"
      />

      <div className="rma-container relative z-10 flex flex-col gap-10">
        {/* Header Row */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
              Interactive Filing Sequence
            </span>
            <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.02em] text-white sm:text-[38px]">
              {title}
            </h2>
            {intro && (
              <p className="mt-3 text-[15px] leading-[1.68] text-lavender/85">
                {intro}
              </p>
            )}
          </div>

          <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-[12.5px] font-medium text-lavender lg:self-auto">
            <span className="text-gold-soft tabular-nums">
              Stage {activeIndex + 1} of {steps.length}
            </span>
            <span className="h-1 w-1 rounded-full bg-gold-soft/70" aria-hidden="true" />
            <span>Select any stage to inspect</span>
          </div>
        </div>

        {/* Interactive Horizontal Stepper Track */}
        <div className="relative pt-2">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-[29px] hidden h-px bg-white/15 sm:block"
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-6 top-[29px] hidden h-[2px] bg-gradient-to-r from-[#DFB966] to-[#E9CE8E] sm:block"
            style={{ width: `calc((100% - 48px) * ${progressPct / 100})` }}
            transition={prefersReduced ? { duration: 0 } : { duration: 0.35, ease: EASE }}
          />

          <div
            role="tablist"
            aria-label="License filing stages"
            className="relative grid grid-cols-2 gap-3 sm:flex sm:items-start sm:justify-between sm:gap-2"
          >
            {steps.map((st, idx) => {
              const isActive = idx === activeIndex;
              const isCompleted = idx < activeIndex;
              return (
                <button
                  key={st.step}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex cursor-pointer flex-col items-start gap-2.5 rounded-2xl border border-white/10 bg-white/[0.03] p-3 text-left transition-all sm:flex-1 sm:items-center sm:border-0 sm:bg-transparent sm:p-1 sm:text-center"
                >
                  <span
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border text-[13px] font-semibold tabular-nums transition-all duration-300 ${
                      isActive
                        ? "scale-105 border-gold-soft bg-gradient-to-br from-[#DFBC6F] to-[#C39B4A] text-plum-deep shadow-[0_0_24px_rgba(223,185,102,0.45)]"
                        : isCompleted
                          ? "border-gold/60 bg-plum-mid text-gold-soft"
                          : "border-white/25 bg-[#311144] text-white/80 group-hover:border-gold/55 group-hover:text-white"
                    }`}
                  >
                    {st.step}
                  </span>
                  <span
                    className={`line-clamp-2 text-[12.5px] font-medium leading-snug transition-colors sm:max-w-[160px] sm:text-[13px] ${
                      isActive
                        ? "text-gold-soft"
                        : "text-white/75 group-hover:text-white"
                    }`}
                  >
                    {st.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Elevated Spotlight Panel */}
        <div className="rounded-[24px] border border-gold/30 bg-[#2E0F40]/85 p-6 shadow-[0_24px_54px_rgba(25,5,31,0.34)] backdrop-blur-md sm:p-9">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeStep.step}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EASE }}
              className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12"
            >
              <div className="flex items-center gap-5 lg:col-span-4 lg:border-r lg:border-white/12 lg:pr-8">
                <span className="text-[48px] font-semibold leading-none tracking-[-0.04em] text-gold-soft/90 tabular-nums sm:text-[58px]">
                  {activeStep.step}
                </span>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-lavender/75">
                    Milestone Focus
                  </span>
                  <h3 className="mt-1 text-[21px] font-semibold leading-snug text-white sm:text-[24px]">
                    {activeStep.title}
                  </h3>
                </div>
              </div>

              <div className="lg:col-span-8 lg:pl-2">
                <p className="text-[15.5px] leading-[1.78] text-lavender/95 sm:text-[16.5px]">
                  {activeStep.description}
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/12 pt-5">
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      disabled={activeIndex === 0}
                      onClick={() =>
                        setActiveIndex((prev) => Math.max(0, prev - 1))
                      }
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-white/20 px-4 py-1.5 text-[13px] font-medium text-white transition-colors hover:border-gold-soft hover:text-gold-soft disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Previous</span>
                    </button>
                    <button
                      type="button"
                      disabled={activeIndex === steps.length - 1}
                      onClick={() =>
                        setActiveIndex((prev) =>
                          Math.min(steps.length - 1, prev + 1)
                        )
                      }
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-gold/45 bg-gold/15 px-4 py-1.5 text-[13px] font-semibold text-gold-soft transition-colors hover:bg-gold hover:text-plum-deep disabled:cursor-not-allowed disabled:opacity-35"
                    >
                      <span>Next Stage</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  <a
                    href="#consultation-section"
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold-soft transition-colors hover:text-white"
                  >
                    <span>Begin Filing With RichMan</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Scannable Complete Sequence Strip */}
        <div className="grid grid-cols-1 gap-3 border-t border-white/10 pt-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {steps.map((st, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`summary-${st.step}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-all duration-200 ${
                  isActive
                    ? "border-gold/55 bg-white/[0.08]"
                    : "border-white/10 bg-white/[0.02] hover:border-white/25 hover:bg-white/[0.05]"
                }`}
              >
                <span className="text-[11px] font-semibold text-gold-soft tabular-nums">
                  {st.step}
                </span>
                <p className="mt-1 text-[14px] font-semibold text-white">
                  {st.title}
                </p>
                <p className="mt-1 line-clamp-2 text-[12.5px] leading-[1.55] text-lavender/75">
                  {st.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LicenseChecklistCard({
  title,
  requirements,
}: {
  title: string;
  requirements: string[];
}) {
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggleItem = (idx: number) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const resetAll = () => setChecked({});

  const readyCount = Object.values(checked).filter(Boolean).length;
  const totalCount = requirements.length;
  const pct = totalCount > 0 ? Math.round((readyCount / totalCount) * 100) : 0;

  return (
    <div className="flex h-full flex-col justify-between gap-6 rounded-[26px] border border-border-soft bg-[#FAF8F4] p-7 shadow-[0_6px_28px_rgba(25,5,31,0.04)] sm:p-9">
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-plum/10 pb-5">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-plum text-gold-soft">
              <FileCheck2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Interactive Readiness Check
              </span>
              <h2 className="text-[21px] font-semibold leading-snug text-plum sm:text-[23px]">
                {title}
              </h2>
            </div>
          </div>

          {readyCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-border-soft bg-white px-3 py-1.5 text-[12px] font-medium text-body transition-colors hover:border-plum hover:text-plum"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>

        {/* Live Document Readiness Progress Bar */}
        <div className="mt-5 rounded-2xl border border-plum/10 bg-white p-4">
          <div className="flex items-center justify-between text-[12.5px] font-semibold">
            <span className="text-plum">
              Tick the documents you already have ready:
            </span>
            <span className="text-gold-dark tabular-nums">
              {readyCount} / {totalCount} Ready ({pct}%)
            </span>
          </div>
          <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-[#EFE8DC]">
            <div
              className="bg-gradient-gold h-full rounded-full transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Clickable Document Rows */}
        <ul className="mt-5 space-y-2.5">
          {requirements.map((req, idx) => {
            const isChecked = Boolean(checked[idx]);
            return (
              <li key={req}>
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={isChecked}
                  onClick={() => toggleItem(idx)}
                  className={`flex w-full cursor-pointer items-start gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition-all duration-200 ${
                    isChecked
                      ? "border-gold/70 bg-white shadow-2xs"
                      : "border-transparent bg-white/70 hover:border-plum/15 hover:bg-white"
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors ${
                      isChecked
                        ? "border-plum bg-plum text-gold-soft"
                        : "border-plum/30 bg-white text-transparent"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span
                    className={`text-[14px] leading-[1.6] transition-colors ${
                      isChecked ? "text-plum line-through decoration-gold-dark/60" : "text-ink"
                    }`}
                  >
                    {req}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-plum/10 pt-5">
        <p className="text-[13px] text-body">
          {readyCount === totalCount
            ? "All required documents checked — you are ready for immediate submission."
            : "Missing an item? Our PRO team prepares drafts and attestations for you."}
        </p>
        <a
          href="#consultation-section"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-plum px-5 py-2 text-[13.5px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
        >
          <span>
            {readyCount === totalCount
              ? "Submit Ready Dossier"
              : "Review Checklist With Advisor"}
          </span>
          <ArrowUpRight className="h-4 w-4 text-gold-soft" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
