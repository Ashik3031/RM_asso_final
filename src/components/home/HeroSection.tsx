"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Play } from "lucide-react";

const HERO_PORTALS_IMAGE = "/images/hero-dubai-portals.jpg";

const QUICK_INDEX = [
  {
    num: "01",
    line1: "Company",
    line2: "Formation",
    href: "#jurisdictions",
    featured: true,
  },
  {
    num: "02",
    line1: "Business",
    line2: "Licensing",
    href: "#steps",
    featured: true,
    dividerAfter: true,
  },
  {
    num: "03",
    line1: "Corporate",
    line2: "Banking",
    href: "#steps",
    featured: false,
  },
  {
    num: "04",
    line1: "Visa &",
    line2: "Residency",
    href: "#solutions",
    featured: false,
  },
] as const;

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full flex-col overflow-hidden bg-[#080810] text-white lg:h-[100svh] lg:min-h-[640px]"
    >
      {/* Full-Bleed Architectural Portal Visual scaled naturally without zooming */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <Image
          src={HERO_PORTALS_IMAGE}
          alt="Architectural Dubai skyline portals with golden-hour Burj Khalifa"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[64%_bottom] lg:object-contain lg:object-right-bottom"
        />
      </div>

      {/* Soft Left & Bottom Scrim for Seamless Blend & Crisp Readability */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080810] via-[#080810]/35 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080810]/65 via-[#080810]/20 to-transparent"
        aria-hidden="true"
      />

      {/* Full-Width Fluid Layout aligned with Navbar */}
      <div className="rma-container relative z-10 flex flex-1 flex-col justify-between pt-28 pb-8 md:pt-32 md:pb-10 lg:pt-[clamp(96px,13svh,128px)] lg:pb-[clamp(24px,4svh,44px)]">
        {/* Center Main Row: Left Editorial Content + Far-Right Timeline Index */}
        <div className="my-auto flex w-full flex-1 items-center justify-between gap-8 py-4 lg:py-2">
          {/* Left Editorial Content */}
          <div className="flex max-w-[680px] flex-col gap-5 md:gap-6 lg:max-w-[720px] lg:translate-y-2 xl:max-w-[780px]">
            <h1 className="text-[32px] font-semibold leading-[38px] tracking-[-0.5px] text-white sm:text-[42px] sm:leading-[48px] lg:text-[clamp(42px,3.4vw,56px)] lg:leading-[1.13] lg:tracking-[-1.1px]">
              <span className="block sm:whitespace-nowrap">
                Business Setup &amp; Company
              </span>
              <span className="block sm:whitespace-nowrap">
                Formation in <span className="text-gold-soft">Dubai</span>
              </span>
            </h1>

            <p className="max-w-[580px] text-pretty text-[15.5px] leading-[25px] text-lavender/90 md:text-[17px] md:leading-[27px] xl:max-w-[630px] xl:text-[17.5px] xl:leading-[28px]">
              Get comprehensive business setup services all in one place from
              accredited industry experts. We help hundreds of founders,
              investors, and international enterprises every year to start,
              license, bank, and evolve seamlessly across Dubai Mainland, Free
              Zones, and the wider UAE.
            </p>

            {/* Primary & Secondary CTAs separated by subtle hairline */}
            <div className="flex flex-wrap items-center gap-5 pt-2 sm:gap-6">
              <a
                href="#calculator"
                className="bg-gradient-gold inline-flex items-center justify-center gap-2.5 rounded-xl px-6 py-3.5 text-[15px] font-semibold leading-[20px] tracking-[0.2px] text-plum-deep transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold active:scale-[0.98]"
              >
                <span>Calculate Setup Cost</span>
                <ArrowUpRight className="h-[18px] w-[18px]" aria-hidden="true" />
              </a>

              <span
                aria-hidden="true"
                className="hidden h-7 w-px bg-white/15 sm:block"
              />

              <a
                href="#comparison"
                className="group inline-flex items-center gap-3 rounded-full text-[15px] font-semibold leading-[20px] tracking-[0.2px] text-white/90 transition-colors duration-200 hover:text-gold-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-plum-deep/40 transition-colors group-hover:border-gold-soft">
                  <Play
                    className="h-4 w-4 translate-x-[1px] fill-gold-soft text-gold-soft"
                    aria-hidden="true"
                  />
                </span>
                <span>Compare Jurisdictions</span>
              </a>
            </div>
          </div>

          {/* Far-Right Editorial Vertical Numbered Timeline Index (Desktop) */}
          <aside
            aria-label="Quick sections"
            className="relative hidden shrink-0 flex-col gap-5 self-start py-1 pl-7 lg:mt-[clamp(16px,5svh,56px)] lg:flex xl:gap-6 xl:pr-2"
          >
            {/* Continuous Vertical Hairline Rail */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-2 bottom-2 left-0 w-px bg-white/25"
            />

            {QUICK_INDEX.map((item) => (
              <React.Fragment key={item.num}>
                <a
                  href={item.href}
                  className="group relative flex flex-col gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                >
                  {/* Horizontal Tick Mark on the Rail */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[9px] -left-7 h-px w-1.5 bg-white/40 transition-all duration-200 group-hover:w-2.5 group-hover:bg-gold-soft"
                  />
                  <span
                    className={
                      item.featured
                        ? "text-[13px] font-medium leading-[18px] tracking-[0.04em] text-white/95 tabular-nums transition-colors group-hover:text-gold-soft"
                        : "text-[13px] font-normal leading-[18px] tracking-[0.04em] text-white/55 tabular-nums transition-colors group-hover:text-gold-soft"
                    }
                  >
                    {item.num}
                  </span>
                  <span className="text-[13.5px] font-normal leading-[18px] tracking-[0.01em] text-white/85 transition-colors group-hover:text-white">
                    <span className="block">{item.line1}</span>
                    <span className="block">{item.line2}</span>
                  </span>
                </a>

                {"dividerAfter" in item && item.dividerAfter && (
                  <span
                    aria-hidden="true"
                    className="my-0.5 block h-px w-3 bg-white/30"
                  />
                )}
              </React.Fragment>
            ))}
          </aside>
        </div>

        {/* Bottom-Left 3-Stat Strip anchored cleanly inside the viewport */}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4 sm:flex-nowrap sm:gap-x-10 lg:mt-0 lg:gap-x-12">
          <div className="flex flex-col gap-1 border-r border-white/15 pr-6 sm:pr-10 lg:pr-12">
            <span className="whitespace-nowrap text-[22px] font-semibold leading-[28px] tracking-[-0.2px] text-white tabular-nums sm:text-[26px] sm:leading-[32px]">
              71,830+
            </span>
            <span className="whitespace-nowrap text-[13px] leading-[18px] text-lavender/80 sm:text-[14px]">
              New Companies
            </span>
          </div>
          <div className="flex flex-col gap-1 border-r border-white/15 pr-6 sm:pr-10 lg:pr-12">
            <span className="whitespace-nowrap text-[22px] font-semibold leading-[28px] tracking-[-0.2px] text-white tabular-nums sm:text-[26px] sm:leading-[32px]">
              100%
            </span>
            <span className="whitespace-nowrap text-[13px] leading-[18px] text-lavender/80 sm:text-[14px]">
              Foreign Ownership
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="whitespace-nowrap text-[22px] font-semibold leading-[28px] tracking-[-0.2px] text-white tabular-nums sm:text-[26px] sm:leading-[32px]">
              3–5 Days
            </span>
            <span className="whitespace-nowrap text-[13px] leading-[18px] text-lavender/80 sm:text-[14px]">
              Setup Timeline
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
