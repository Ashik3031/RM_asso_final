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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrBI3faadV8iOCZdjUdC3fcTZNUhmTCVGaNVMP5-R1bKje6YL120jwuG5I7b0E-oJVDyYVc5l0R3Znm2n9ZPYBg3QcDdgcg4tN3PW960giyo59pc_2-Lt9N83i1UeldZz9QGweUSTYnOSk-IwcJBF2-I0qBWTF33GZBMPylULaMD8CKAyw-kMfJgKkEf6ImZTzR7WEgPNEeL2sJReFoZsymWF-9caBBckcC4HCx0tsx0yFEWeTrVJqfgwFJUhLRyIg",
    fallbackImage: "/images/formation-freezone.jpg",
    alt: "Modern Dubai Free Zone innovation office overlooking the city skyline",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrDGLDT2rWiUcs_-ZRxy8bEKvkvrO7wpn7QBXgrnaEYwoJTNCJEAwDv0_OAtbjXgYjh0y65fY-tAT-rTU5ppZLuN3l2axZ496xQn-UImhWJJ0mpa9qs61renNZqHoVM4JxQmyWnEch3Em9bDKaLrrDtsu74YE-uFxGk9RJxsDaIkGXfNPn8XUEPCDRJypsCSqmD-UxplZV5LiRlWnjB18YNQPIQ4g6iMDsOsFTPtUGJN0aqJ3y-1Uzxz6TTCkNYcgw",
    fallbackImage: "/images/formation-mainland.jpg",
    alt: "Dubai Mainland executive boardroom with Downtown skyline view",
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
    image:
      "https://lh3.googleusercontent.com/aida/ALJJyrD6Hn6SdVU_A_Z1RQq-lQWozE38GMhQwxHCD0ADe5HhEjgm1j76sBbIqbkJQE--LQfVPm8gGEWayzbFZMmPEUHZ1cbvyFmRoGgQXpQuXgsW6Fx1irZdr6JJTA-AXmf7BlAUYopNoOaHVK0IDk6cg6xtSfFjmQS-24i82rYpDf9qP8gD7oBVSlPeups4suaagW7mN_OC6A8xRLko5UX6uq2jB0tvoUL-Oji5oObj8lMT527cLImN7H3ACSfLHyD0zoU",
    fallbackImage: "/images/formation-offshore.jpg",
    alt: "Luxury global wealth management desk overlooking Dubai Marina",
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
        <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-3 lg:gap-8 xl:gap-10">
          {JURISDICTIONS.map((item) => {
            const PillIcon = item.icon;
            return (
              <article
                key={item.key}
                className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/15 bg-[#120A16]/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/45"
              >
                {/* Tall Top Architectural Image */}
                <div className="relative h-[290px] shrink-0 overflow-hidden bg-[#120A16] sm:h-[320px] lg:h-[350px] xl:h-[385px]">
                  <SafeImage
                    src={item.image}
                    fallbackSrc={item.fallbackImage}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Smooth Bottom Vignette into Dark Card Surface */}
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#120A16] via-[#120A16]/65 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute top-5 left-5 inline-flex items-center rounded-full border border-white/20 bg-black/45 px-4 py-1.5 text-[13px] font-medium leading-[18px] text-white backdrop-blur-md">
                    {item.badge}
                  </span>
                </div>

                {/* Overlapping Dual Pill Row */}
                <div className="relative z-10 -mt-7 flex flex-wrap items-center gap-2.5 px-7 lg:px-8">
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#160C1B]/90 px-4 py-2 text-[13px] font-medium leading-[18px] text-white backdrop-blur-md">
                    <PillIcon
                      className="h-4 w-4 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>{item.pillText}</span>
                  </span>
                  <span className="inline-flex items-center rounded-full border border-white/20 bg-[#160C1B]/90 px-4 py-2 text-[13px] font-medium leading-[18px] text-lavender/95 tabular-nums backdrop-blur-md">
                    {item.pillPrice}
                  </span>
                </div>

                {/* Spacious Card Body */}
                <div className="flex flex-1 flex-col justify-between gap-6 px-7 pt-6 pb-8 lg:px-8 lg:pt-7 lg:pb-9">
                  <div className="flex flex-col gap-3.5">
                    <h3 className="text-[26px] font-semibold leading-[32px] tracking-[-0.02em] text-white lg:text-[30px] lg:leading-[36px]">
                      <span className="block">{item.titleLine1}</span>
                      <span className="block">{item.titleLine2}</span>
                    </h3>
                    <p className="text-pretty text-[15px] leading-[25px] text-lavender/85 lg:text-[16px] lg:leading-[26px]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleSelectJurisdiction(item.key)}
                      className="group/btn inline-flex cursor-pointer items-center gap-2 text-[15px] font-medium leading-[22px] text-gold-soft transition-colors hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold lg:text-[16px]"
                    >
                      <span>{item.cta}</span>
                      <ArrowUpRight
                        className="h-[18px] w-[18px] transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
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
