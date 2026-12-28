"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight, ChevronRight } from "lucide-react";

export interface CenteredHeroCrumb {
  label: string;
  href?: string;
}

export interface CenteredHeroStat {
  label: string;
  value: string;
}

interface CenteredPageHeroProps {
  breadcrumbs: CenteredHeroCrumb[];
  eyebrow: string;
  titlePrefix: string;
  titleAccent?: string;
  titleSuffix?: string;
  subtitle: string;
  backgroundImage: string;
  backgroundAlt: string;
  backgroundPosition?: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  stats?: readonly CenteredHeroStat[];
  compact?: boolean;
}

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CenteredPageHero({
  breadcrumbs,
  eyebrow,
  titlePrefix,
  titleAccent,
  titleSuffix,
  subtitle,
  backgroundImage,
  backgroundAlt,
  backgroundPosition = "object-center",
  primaryCta,
  secondaryCta,
  stats,
  compact = false,
}: CenteredPageHeroProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="top"
      className={`relative isolate flex w-full flex-col justify-center overflow-hidden bg-[#220831] text-white ${
        compact
          ? "pt-[110px] pb-14 sm:pt-[126px] sm:pb-16"
          : "min-h-[72svh] pt-[116px] pb-16 sm:pt-[134px] sm:pb-20 lg:min-h-[78svh] lg:pb-22"
      }`}
    >
      {/* Full-Bleed Architectural Background Photograph with Subtle Settle */}
      <motion.div
        aria-hidden="true"
        initial={prefersReduced ? false : { scale: 1.07 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: EASE }}
        className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
      >
        <Image
          src={backgroundImage}
          alt={backgroundAlt}
          fill
          priority
          unoptimized
          sizes="100vw"
          className={`object-cover ${backgroundPosition}`}
        />
      </motion.div>

      {/* Rich Centered Royal Plum Vignette (Synced with Home Page Plum Palette) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20"
        style={{
          background:
            "radial-gradient(68% 62% at 50% 48%, rgba(44, 13, 62, 0.78) 0%, rgba(36, 10, 51, 0.64) 56%, rgba(28, 7, 40, 0.88) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-20 h-32 bg-gradient-to-b from-[#210730]/80 via-[#210730]/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-[#210730]/92 via-[#210730]/45 to-transparent"
      />

      {/* Centered Editorial Foreground Content */}
      <div className="rma-container relative z-30 flex flex-1 flex-col items-center justify-center text-center">
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="flex max-w-3xl flex-col items-center"
        >
          {/* Centered Breadcrumb Pill */}
          <nav
            aria-label="Breadcrumb"
            className="mb-5 inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-white/15 bg-[#2A0D3B]/65 px-4 py-1.5 text-[12px] font-medium text-lavender/90 backdrop-blur-md"
          >
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <React.Fragment key={crumb.label}>
                  {idx > 0 && (
                    <ChevronRight
                      className="h-3.5 w-3.5 text-gold-soft/70"
                      aria-hidden="true"
                    />
                  )}
                  {crumb.href && !isLast ? (
                    <Link
                      href={crumb.href}
                      className="transition-colors hover:text-gold-soft"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      className="text-gold-soft"
                      aria-current={isLast ? "page" : undefined}
                    >
                      {crumb.label}
                    </span>
                  )}
                </React.Fragment>
              );
            })}
          </nav>

          {/* Flanked Gold Eyebrow */}
          <div className="flex items-center justify-center gap-4">
            <span
              className="hidden h-px w-12 bg-gradient-to-r from-transparent to-gold-soft/65 sm:block"
              aria-hidden="true"
            />
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-gold-soft">
              {eyebrow}
            </span>
            <span
              className="hidden h-px w-12 bg-gradient-to-l from-transparent to-gold-soft/65 sm:block"
              aria-hidden="true"
            />
          </div>

          {/* Centered Monumental Heading */}
          <h1
            className={`mt-4 text-balance font-semibold leading-[1.1] tracking-[-0.03em] text-white drop-shadow-[0_8px_28px_rgba(10,3,15,0.55)] ${
              compact
                ? "text-[32px] sm:text-[42px] lg:text-[48px]"
                : "text-[34px] sm:text-[46px] md:text-[52px] lg:text-[58px]"
            }`}
          >
            {titlePrefix}
            {titleAccent && (
              <span className="bg-gradient-to-r from-[#ECD296] via-[#DFB966] to-[#C39B4A] bg-clip-text text-transparent">
                {titleAccent}
              </span>
            )}
            {titleSuffix}
          </h1>

          {/* Centered Subtitle */}
          <p className="mt-4 max-w-2xl text-pretty text-[15.5px] leading-[1.72] text-lavender/95 sm:text-[17px]">
            {subtitle}
          </p>

          {/* Centered Pill CTAs */}
          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:gap-4">
              {primaryCta &&
                (primaryCta.href.startsWith("#") ? (
                  <a
                    href={primaryCta.href}
                    className="bg-gradient-gold group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[14.5px] font-semibold text-plum-deep shadow-[0_14px_34px_rgba(0,0,0,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 lg:min-h-[52px] lg:px-8 lg:text-[15px]"
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowUpRight
                      className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    href={primaryCta.href}
                    className="bg-gradient-gold group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-[14.5px] font-semibold text-plum-deep shadow-[0_14px_34px_rgba(0,0,0,0.42)] transition-all duration-300 hover:-translate-y-0.5 hover:brightness-105 lg:min-h-[52px] lg:px-8 lg:text-[15px]"
                  >
                    <span>{primaryCta.label}</span>
                    <ArrowUpRight
                      className="h-[18px] w-[18px] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}

              {secondaryCta &&
                (secondaryCta.href.startsWith("#") ? (
                  <a
                    href={secondaryCta.href}
                    className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-[#2B0E3D]/60 px-6 py-3 text-[14.5px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-gold-soft/80 hover:bg-[#35134B]/80 hover:text-gold-soft lg:min-h-[52px] lg:px-7 lg:text-[15px]"
                  >
                    <span>{secondaryCta.label}</span>
                    <ArrowDown
                      className="h-4 w-4 text-gold-soft transition-transform duration-200 group-hover:translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  <Link
                    href={secondaryCta.href}
                    className="group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border border-white/25 bg-[#2B0E3D]/60 px-6 py-3 text-[14.5px] font-medium text-white backdrop-blur-md transition-all duration-300 hover:border-gold-soft/80 hover:bg-[#35134B]/80 hover:text-gold-soft lg:min-h-[52px] lg:px-7 lg:text-[15px]"
                  >
                    <span>{secondaryCta.label}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-gold-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
            </div>
          )}
        </motion.div>

        {/* Centered Frosted Highlight Rail (When Stats Provided) */}
        {stats && stats.length > 0 && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
            className="mt-12 w-full max-w-4xl"
          >
            <div
              className={`relative grid gap-y-4 overflow-hidden rounded-2xl border border-[#DFB966]/26 bg-[#270C37]/72 px-4 py-4 shadow-[0_14px_38px_rgba(25,5,31,0.38)] backdrop-blur-md sm:divide-x sm:divide-[#DFB966]/18 ${
                stats.length === 3
                  ? "grid-cols-1 sm:grid-cols-3"
                  : "grid-cols-2 sm:grid-cols-4"
              }`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#DFB966]/60 to-transparent"
              />
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center justify-center gap-0.5 px-3 text-center"
                >
                  <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-soft/90">
                    {stat.label}
                  </span>
                  <span className="text-[16px] font-semibold tracking-[-0.015em] text-white sm:text-[18px]">
                    {stat.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
