"use client";

import React from "react";
import { ArrowUpRight, Building2, Layers, ShieldCheck } from "lucide-react";
import { SafeImage } from "@/components/shared/SafeImage";

export type JurisdictionType = "freezone" | "mainland" | "offshore";

const JURISDICTIONS = [
  {
    key: "freezone" as JurisdictionType,
    badge: "Business Setup",
    pillText: "100% Foreign Ownership",
    pillPrice: "From AED 12,500",
    titleLine1: "Free Zone Company",
    titleLine2: "Formation",
    description:
      "Full ownership, advanced infrastructure, and tax advantages for Emirates and global operations.",
    cta: "Estimate Free Zone Cost",
    icon: Layers,
    image: "/images/jurisdiction-freezone-card.jpg",
    fallbackImage: "/images/formation-freezone.jpg",
    imagePosition: "object-center",
    alt: "Global financial district skyline towers at dusk",
  },
  {
    key: "mainland" as JurisdictionType,
    badge: "Business Setup",
    pillText: "Local Market Access",
    pillPrice: "From AED 25,999",
    titleLine1: "Mainland Company",
    titleLine2: "Formation",
    description:
      "Direct access to the UAE market with zero trade restrictions, government contracts, and scalable visa quotas.",
    cta: "Estimate Mainland Cost",
    icon: Building2,
    image: "/images/jurisdiction-mainland-card.jpg",
    fallbackImage: "/images/formation-mainland.jpg",
    imagePosition: "object-top",
    alt: "Emirati and international business partners shaking hands in a modern corporate walkway",
  },
  {
    key: "offshore" as JurisdictionType,
    badge: "Business Setup",
    pillText: "Asset Protection",
    pillPrice: "From AED 8,000",
    titleLine1: "Offshore Company",
    titleLine2: "Formation",
    description:
      "Minimal regulatory obligations, strong asset protection, and 100% foreign ownership for global wealth and IP holding.",
    cta: "Estimate Offshore Cost",
    icon: ShieldCheck,
    image: "/images/jurisdiction-offshore-yacht.jpg",
    fallbackImage: "/images/formation-offshore.jpg",
    imagePosition: "object-center",
    alt: "Luxury yacht flying the UAE flag overlooking the Dubai skyline and Burj Khalifa at sunset",
  },
] as const;

export function CompanyFormationSection() {
  const handleSelectJurisdiction = (type: JurisdictionType) => {
    window.dispatchEvent(
      new CustomEvent("rma:select-jurisdiction", { detail: type })
    );
    const calc = document.getElementById("calculator");
    if (calc) {
      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      calc.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
    }
  };

  return (
    <section
      id="jurisdictions"
      className="bg-fluted-luxury py-24 text-white lg:py-32"
    >
      <div className="rma-container flex flex-col gap-14 lg:gap-16">
        {/* Centered Eyebrow with Flanking Rules + 2-Line Headline */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
          <div className="flex w-full items-center justify-center gap-5">
            <span
              className="hidden h-px w-20 bg-gradient-to-r from-transparent to-white/25 sm:block"
              aria-hidden="true"
            />
            <span className="text-[12px] font-medium uppercase leading-[16px] tracking-[0.28em] text-lavender/90 sm:text-[13px]">
              Business Setup in Dubai
            </span>
            <span
              className="hidden h-px w-20 bg-gradient-to-l from-transparent to-white/25 sm:block"
              aria-hidden="true"
            />
          </div>
          <h2 className="text-balance text-[32px] font-semibold leading-[38px] tracking-[-0.02em] text-white sm:text-[42px] sm:leading-[48px] lg:text-[52px] lg:leading-[58px]">
            Choose the Right
            <br />
            Business Setup in Dubai
          </h2>
        </div>

        {/* 3-Column Tall Editorial Card Grid */}
        <div className="grid grid-cols-1 items-stretch gap-5 sm:gap-7 md:grid-cols-3 lg:gap-8 xl:gap-10">
          {JURISDICTIONS.map((item) => {
            const PillIcon = item.icon;
            return (
              <article
                key={item.key}
                className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-white/15 bg-[#120A16]/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/45 sm:rounded-[24px]"
              >
                {/* Tall Top Architectural Image */}
                <div className="relative h-[220px] shrink-0 overflow-hidden bg-[#120A16] sm:h-[320px] lg:h-[350px] xl:h-[385px]">
                  <SafeImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${item.imagePosition}`}
                  />
                  {/* Smooth Bottom Vignette into Dark Card Surface */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#120A16] via-[#120A16]/65 to-transparent sm:h-40"
                    aria-hidden="true"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center rounded-full border border-white/20 bg-black/45 px-3 py-1 text-[12px] font-medium leading-[16px] text-white backdrop-blur-md sm:top-5 sm:left-5 sm:px-4 sm:py-1.5 sm:text-[13px] sm:leading-[18px]">
                    {item.badge}
                  </span>
                </div>

                {/* Overlapping Dual Pill Row */}
                <div className="relative z-10 -mt-5 flex flex-wrap items-center gap-2 px-5 sm:-mt-7 sm:gap-2.5 sm:px-7 lg:px-8">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#160C1B]/90 px-3 py-1.5 text-[12px] font-medium leading-[16px] text-white backdrop-blur-md sm:gap-2 sm:px-4 sm:py-2 sm:text-[13px] sm:leading-[18px]">
                    <PillIcon
                      className="h-3.5 w-3.5 text-gold-soft sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                    <span>{item.pillText}</span>
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-[#160C1B]/90 px-3 py-1.5 text-[12px] font-medium leading-[16px] text-lavender/95 tabular-nums backdrop-blur-md sm:px-4 sm:py-2 sm:text-[13px] sm:leading-[18px]">
                    {item.pillPrice}
                  </span>
                </div>

                {/* Spacious Card Body */}
                <div className="flex flex-1 flex-col justify-between gap-4 px-5 pt-4 pb-6 sm:gap-6 sm:px-7 sm:pt-6 sm:pb-8 lg:px-8 lg:pt-7 lg:pb-9">
                  <div className="flex flex-col gap-2.5 sm:gap-3.5">
                    <h3 className="text-[22px] font-semibold leading-[28px] tracking-[-0.02em] text-white sm:text-[26px] sm:leading-[32px] lg:text-[30px] lg:leading-[36px]">
                      <span className="block">{item.titleLine1}</span>
                      <span className="block">{item.titleLine2}</span>
                    </h3>
                    <p className="text-pretty text-[14px] leading-[22px] text-lavender/85 sm:text-[15px] sm:leading-[25px] lg:text-[16px] lg:leading-[26px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-1 sm:pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectJurisdiction(item.key)}
                      className="group/btn inline-flex cursor-pointer items-center gap-2 text-[14px] font-medium leading-[20px] text-gold-soft transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-[15px] sm:leading-[22px] lg:text-[16px]"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 sm:h-[18px] sm:w-[18px]"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default CompanyFormationSection;
