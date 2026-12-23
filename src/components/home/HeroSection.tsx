"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";

const HERO_BACKGROUND_IMAGE = "/images/hero-dubai-plum-twilight.jpg";

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-plum-deep text-white lg:h-[100svh] lg:min-h-[640px]"
    >
      {/* Full-Bleed Architectural Dubai Skyline Canopy Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src={HERO_BACKGROUND_IMAGE}
          alt="Dubai skyline with Burj Khalifa under a plum-violet twilight sky framed by a modern illuminated canopy"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Top Sky Scrim for Crisp Centered Typography & Navbar Readability */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#14031C]/75 via-[#14031C]/35 via-55% to-transparent"
        aria-hidden="true"
      />

      {/* Soft Mobile Readability Tint */}
      <div
        className="pointer-events-none absolute inset-0 bg-[#14031C]/25 md:bg-transparent"
        aria-hidden="true"
      />

      {/* Soft Bottom Vignette for Floating Stats Legibility */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#14031C]/85 via-[#14031C]/40 to-transparent"
        aria-hidden="true"
      />

      {/* Full-Width Minimal Centered Layout */}
        <div className="rma-container relative z-10 flex flex-1 flex-col items-center justify-between pt-36 pb-7 sm:pt-40 sm:pb-9 lg:pt-[clamp(204px,28svh,272px)] lg:pb-[clamp(22px,3.6svh,38px)]">
          {/* Minimal Upper-Center Editorial Block */}
          <div className="mx-auto flex w-full max-w-[680px] flex-col items-center gap-3.5 text-center sm:gap-4">
            <h1 className="text-[30px] font-semibold leading-[1.14] tracking-[-0.025em] text-white sm:text-[40px] lg:text-[clamp(36px,3.2vw,52px)] lg:leading-[1.12] lg:tracking-[-0.03em]">
              <span className="block sm:whitespace-nowrap">
                Business Setup &amp; Company
              </span>
              <span className="block sm:whitespace-nowrap">
                Formation in <span className="text-gold-soft">Dubai</span>
              </span>
            </h1>

            <p className="mx-auto max-w-[540px] text-pretty text-[14.5px] leading-[1.6] text-white/75 sm:text-[15.5px] lg:text-[16px]">
              End-to-end Dubai Mainland, Free Zone, and Offshore company
              formation, licensing, visas, and corporate banking from accredited
              UAE specialists.
            </p>

            {/* Minimal Centered Dual CTA Row */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2 sm:gap-3.5">
              <a
                href="#calculator"
                className="bg-gradient-gold inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold leading-[20px] tracking-[0.15px] text-plum-deep shadow-[0_10px_24px_rgba(0,0,0,0.28)] transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold active:scale-[0.98] sm:min-h-[44px] sm:px-6.5 sm:text-[14.5px]"
              >
                <span>Calculate Setup Cost</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#comparison"
                className="group inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.04] px-5 py-2.5 text-[14px] font-medium leading-[20px] tracking-[0.15px] text-white/95 backdrop-blur-sm transition-all duration-200 hover:border-gold-soft/70 hover:bg-white/[0.08] hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:min-h-[44px] sm:px-6 sm:text-[14.5px]"
              >
                <Play
                  className="h-3 w-3 fill-gold-soft text-gold-soft transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Compare Jurisdictions</span>
              </a>
            </div>
          </div>

          {/* Minimal Borderless Bottom-Center 3-Stat Strip */}
          <div className="mx-auto mt-10 w-full max-w-[540px] lg:mt-0">
            <div className="grid grid-cols-3 divide-x divide-white/15 text-center">
              <div className="flex flex-col items-center gap-0.5 px-2 sm:px-4">
                <span className="whitespace-nowrap text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-white tabular-nums sm:text-[22px] sm:leading-[28px]">
                  71,830+
                </span>
                <span className="text-[11px] leading-[15px] text-white/70 sm:whitespace-nowrap sm:text-[12.5px] sm:leading-[17px]">
                  New Companies
                </span>
              </div>
              <div className="flex flex-col items-center gap-0.5 px-2 sm:px-4">
                <span className="whitespace-nowrap text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-white tabular-nums sm:text-[22px] sm:leading-[28px]">
                  100%
                </span>
                <span className="text-[11px] leading-[15px] text-white/70 sm:whitespace-nowrap sm:text-[12.5px] sm:leading-[17px]">
                  Foreign Ownership
                </span>
              </div>
              <div className="flex flex-col items-center gap-0.5 px-2 sm:px-4">
                <span className="whitespace-nowrap text-[18px] font-semibold leading-[24px] tracking-[-0.02em] text-white tabular-nums sm:text-[22px] sm:leading-[28px]">
                  3–5 Days
                </span>
                <span className="text-[11px] leading-[15px] text-white/70 sm:whitespace-nowrap sm:text-[12.5px] sm:leading-[17px]">
                  Setup Timeline
                </span>
              </div>
            </div>
          </div>
        </div>
    </section >
  );
}
