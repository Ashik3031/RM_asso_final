"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Check,
  Cpu,
  Globe,
  ShoppingBag,
} from "lucide-react";
import { PAGE_IMAGES } from "@/data/page-images";

export interface LicenseCardSummary {
  slug: string;
  path: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  highlights: string[];
}

interface LicenseHubExplorerProps {
  licenses: LicenseCardSummary[];
}

type LicenseFilter = "all" | "services" | "trading" | "specialized";

const FILTER_TABS: { id: LicenseFilter; label: string; slugs: string[] }[] = [
  { id: "all", label: "All 7 Permits", slugs: [] },
  {
    id: "services",
    label: "Services & Advisory",
    slugs: ["professional", "consultancy"],
  },
  {
    id: "trading",
    label: "Trading & Commerce",
    slugs: ["commercial", "general-trading", "ecommerce"],
  },
  {
    id: "specialized",
    label: "Industrial & Digital",
    slugs: ["industrial", "crypto-trading"],
  },
];

const LICENSE_MEDIA: Record<
  string,
  { image: string; authority: string; timeline: string; tag: string }
> = {
  professional: {
    image: PAGE_IMAGES.licenseProfessionalCard,
    authority: "DET · Free Zones",
    timeline: "3–5 Business Days",
    tag: "Services & Expertise",
  },
  commercial: {
    image: PAGE_IMAGES.licenseCommercialCard,
    authority: "DET · UAE Free Zones",
    timeline: "3–5 Business Days",
    tag: "Goods & Trading",
  },
  industrial: {
    image: PAGE_IMAGES.licenseIndustrialCard,
    authority: "DET · Ministry of Industry",
    timeline: "7–14 Business Days",
    tag: "Manufacturing & Assembly",
  },
  ecommerce: {
    image: PAGE_IMAGES.licenseEcommerceCard,
    authority: "DET · CommerCity · IFZA",
    timeline: "2–4 Business Days",
    tag: "Digital Retail & D2C",
  },
  "general-trading": {
    image: PAGE_IMAGES.licenseGeneralTradingCard,
    authority: "DET · DMCC · Meydan",
    timeline: "4–7 Business Days",
    tag: "Multi-Sector Import/Export",
  },
  consultancy: {
    image: PAGE_IMAGES.licenseConsultancyCard,
    authority: "DET · DIFC · Free Zones",
    timeline: "3–5 Business Days",
    tag: "Management & Strategy",
  },
  "crypto-trading": {
    image: PAGE_IMAGES.licenseCryptoCard,
    authority: "DMCC · VARA · ADGM",
    timeline: "Regulated Review",
    tag: "Web3 & Virtual Assets",
  },
};

const ACTIVITY_MATCHES = [
  {
    id: "advisory",
    label: "Consultants, Agencies & Specialists",
    hint: "Advisory, software, design, marketing, legal or technical services",
    icon: Briefcase,
    recommendedTitle: "Professional or Consultancy License",
    recommendedHref: "/business-licenses/professional",
    secondaryHref: "/business-licenses/consultancy",
    secondaryLabel: "View Consultancy License",
    authority: "Dubai DET & 65+ UAE Free Zones",
    ownership: "100% Foreign Ownership",
    timeline: "3–5 Business Days",
    summary:
      "Ideal when your revenue comes from intellectual capital, advisory retainers, agency services, or technical expertise rather than inventory.",
    keyChecks: [
      "Zero physical warehouse or retail shop required",
      "Clean alignment for international B2B invoicing and UAE banking",
      "Scalable employee & investor residence visa eligibility",
    ],
  },
  {
    id: "trading",
    label: "Importers, Wholesalers & Multi-Line Traders",
    hint: "Buying, selling, importing, exporting, or distributing physical goods",
    icon: Globe,
    recommendedTitle: "Commercial or General Trading License",
    recommendedHref: "/business-licenses/commercial",
    secondaryHref: "/business-licenses/general-trading",
    secondaryLabel: "Explore General Trading",
    authority: "Dubai DET · DMCC · JAFZA · IFZA",
    ownership: "100% Foreign Ownership",
    timeline: "3–7 Business Days",
    summary:
      "Choose a Commercial License for specific product lines, or upgrade to General Trading to import and distribute multiple unrelated goods under one umbrella.",
    keyChecks: [
      "Direct UAE Customs importer/exporter code activation",
      "Supports warehousing, port clearance, and GCC distribution",
      "Flexible Mainland onshore trade or Free Zone re-export models",
    ],
  },
  {
    id: "ecommerce",
    label: "Online Brands, Marketplaces & D2C Stores",
    hint: "Selling products online across UAE, GCC, or global storefronts",
    icon: ShoppingBag,
    recommendedTitle: "UAE E-Commerce License",
    recommendedHref: "/business-licenses/ecommerce",
    secondaryHref: "/company-formation/freezone",
    secondaryLabel: "Compare Free Zone Setup",
    authority: "Dubai DET · Dubai CommerCity · IFZA",
    ownership: "100% Foreign Ownership",
    timeline: "2–4 Business Days",
    summary:
      "Built for digital storefronts, Shopify/Amazon sellers, and cross-border retail brands requiring payment gateway approval and 3PL fulfillment.",
    keyChecks: [
      "Compatible with Stripe UAE, Network International & Telr",
      "Pair seamlessly with third-party logistics & fulfillment hubs",
      "Cost-effective desk packages with fast digital issuance",
    ],
  },
  {
    id: "regulated",
    label: "Manufacturing, Industrial & Virtual Assets",
    hint: "Production facilities, assembly lines, or regulated Web3 / crypto desks",
    icon: Cpu,
    recommendedTitle: "Industrial or Crypto Trading License",
    recommendedHref: "/business-licenses/industrial",
    secondaryHref: "/business-licenses/crypto-trading",
    secondaryLabel: "Explore Crypto Licensing",
    authority: "DET · Ministry of Industry · DMCC · VARA",
    ownership: "Up to 100% (Subject to Activity)",
    timeline: "Authority-Scoped Review",
    summary:
      "Specialized frameworks with external regulatory pre-approvals, facility or compliance audits, and dedicated licensing liaison from RichMan Associate.",
    keyChecks: [
      "Pre-submission compliance mapping before paying authority fees",
      "Direct coordination with Dubai Municipality, VARA, or DMCC",
      "Structured corporate banking documentation for regulated sectors",
    ],
  },
] as const;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function LicenseHubExplorer({ licenses }: LicenseHubExplorerProps) {
  const prefersReduced = useReducedMotion();
  const [activeFilter, setActiveFilter] = useState<LicenseFilter>("all");
  const [selectedMatchId, setSelectedMatchId] = useState<string>(
    ACTIVITY_MATCHES[0].id
  );

  const activeTab =
    FILTER_TABS.find((t) => t.id === activeFilter) ?? FILTER_TABS[0];
  const visibleLicenses =
    activeFilter === "all"
      ? licenses
      : licenses.filter((l) => activeTab.slugs.includes(l.slug));

  const activeMatch =
    ACTIVITY_MATCHES.find((m) => m.id === selectedMatchId) ??
    ACTIVITY_MATCHES[0];

  return (
    <>
      {/* SECTION A: INTERACTIVE PHOTOGRAPHIC PERMIT GALLERY (CRISP WHITE EDITORIAL CANVAS) */}
      <section
        id="license-directory"
        className="border-b border-border-soft bg-white py-20 lg:py-24"
      >
        <div className="rma-container flex flex-col gap-10">
          {/* Header + Filter Bar */}
          <div className="flex flex-col justify-between gap-6 border-b border-border-soft pb-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                UAE Permit Catalogue
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[38px]">
                Explore All 7 Dubai &amp; UAE{" "}
                <span className="text-gold-dark">Trade Licenses</span>
              </h2>
            </div>

            {/* Interactive Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter UAE business licenses"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveFilter(tab.id)}
                    className={`relative cursor-pointer rounded-full px-4 py-2 text-[13px] font-semibold transition-colors ${
                      isSelected
                        ? "text-white"
                        : "border border-border-soft bg-surface-warm text-plum hover:border-gold/60 hover:text-gold-dark"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="license-hub-filter-pill"
                        transition={
                          prefersReduced
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 360, damping: 30 }
                        }
                        className="absolute inset-0 rounded-full bg-plum shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editorial Asymmetric Photographic Bento Grid */}
          <motion.div
            layout={!prefersReduced}
            className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12"
          >
            <AnimatePresence mode="popLayout">
              {visibleLicenses.map((lic, idx) => {
                const media = LICENSE_MEDIA[lic.slug] ?? {
                  image: PAGE_IMAGES.businessLicensesHubHero,
                  authority: "DET & Free Zones",
                  timeline: "3–5 Business Days",
                  tag: "UAE Trade Permit",
                };

                // Asymmetric magazine spans when viewing all 7 permits
                let colSpan = "lg:col-span-4";
                let aspectClass = "aspect-[16/10]";
                if (activeFilter === "all") {
                  if (idx === 0) {
                    colSpan = "lg:col-span-7";
                    aspectClass = "aspect-[16/9]";
                  } else if (idx === 1) {
                    colSpan = "lg:col-span-5";
                    aspectClass = "aspect-[16/10] lg:aspect-[16/11]";
                  } else if (idx >= 5) {
                    colSpan = "lg:col-span-6";
                    aspectClass = "aspect-[16/9]";
                  }
                } else if (visibleLicenses.length === 2) {
                  colSpan = "lg:col-span-6";
                  aspectClass = "aspect-[16/9]";
                }

                return (
                  <motion.div
                    key={lic.path}
                    layout={!prefersReduced}
                    initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.42, ease: EASE }}
                    className={`${colSpan} h-full`}
                  >
                    <Link
                      href={lic.path}
                      className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-border-soft bg-white shadow-[0_6px_26px_rgba(25,5,31,0.04)] transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/70 hover:shadow-[0_24px_54px_rgba(25,5,31,0.12)]"
                    >
                      {/* Top Architectural Photograph Frame */}
                      <div
                        className={`relative w-full overflow-hidden bg-plum-deep ${aspectClass}`}
                      >
                        <Image
                          src={media.image}
                          alt={lic.title}
                          fill
                          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 45vw"
                          className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33]/90 via-[#240A33]/30 to-transparent"
                        />

                        {/* Top Permit Stamp + Index */}
                        <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                          <span className="rounded-full border border-white/20 bg-[#280C38]/75 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-soft backdrop-blur-md">
                            {media.tag}
                          </span>
                          <span className="rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-md tabular-nums">
                            0{idx + 1}
                          </span>
                        </div>

                        {/* Bottom Image Overlay Metadata */}
                        <div className="absolute inset-x-5 bottom-4 flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium text-lavender/95">
                          <span className="inline-flex items-center gap-1.5">
                            <Building2
                              className="h-3.5 w-3.5 text-gold-soft"
                              aria-hidden="true"
                            />
                            {media.authority}
                          </span>
                          <span className="text-gold-soft">{media.timeline}</span>
                        </div>
                      </div>

                      {/* Clean White Editorial Body */}
                      <div className="flex flex-1 flex-col justify-between gap-5 p-6 sm:p-7">
                        <div className="flex flex-col gap-2.5">
                          <h3 className="text-[21px] font-semibold leading-snug tracking-[-0.015em] text-plum transition-colors group-hover:text-gold-dark sm:text-[23px]">
                            {lic.title}
                          </h3>
                          <p className="line-clamp-3 text-[14.5px] leading-[1.68] text-body">
                            {lic.subtitle}
                          </p>

                          {/* Crisp Tag Highlights */}
                          <div className="mt-2 flex flex-wrap gap-2">
                            {lic.highlights.slice(0, 2).map((h) => (
                              <span
                                key={h}
                                className="inline-flex items-center gap-1.5 rounded-full border border-border-soft bg-surface-warm px-3 py-1 text-[12px] font-medium text-ink"
                              >
                                <BadgeCheck
                                  className="h-3.5 w-3.5 shrink-0 text-gold-dark"
                                  aria-hidden="true"
                                />
                                <span>{h}</span>
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-border-soft pt-4">
                          <span className="text-[13.5px] font-semibold text-plum transition-colors group-hover:text-gold-dark">
                            Inspect Requirements &amp; Filing Steps
                          </span>
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-warm text-plum transition-all duration-300 group-hover:bg-plum group-hover:text-gold-soft">
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* SECTION B: INTERACTIVE ACTIVITY-TO-LICENSE FINDER (WARM ALABASTER SPLIT STUDIO) */}
      <section className="bg-[#F5F1E9] py-20 lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <div className="max-w-2xl">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              Interactive Activity Matcher
            </span>
            <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[38px]">
              Not Sure Which UAE License Fits{" "}
              <span className="text-gold-dark">Your Revenue Model?</span>
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.68] text-body">
              Select your core business model on the left to inspect the exact
              permit track, issuing authority, and compliance profile.
            </p>
          </div>

          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            {/* Left 6 Cols: Compact 2x2 Archetype Selector Cards (Synced with Home Page Card Proportions) */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
              {ACTIVITY_MATCHES.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeMatch.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedMatchId(item.id)}
                    aria-pressed={isActive}
                    className={`group flex h-full w-full cursor-pointer flex-col justify-between gap-4 rounded-[22px] border p-5 text-left transition-all duration-300 ${
                      isActive
                        ? "border-gold bg-white shadow-[0_14px_34px_rgba(36,10,51,0.1)]"
                        : "border-border-soft bg-white/85 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                          isActive
                            ? "bg-plum text-gold-soft"
                            : "bg-[#F4ECF8] text-plum group-hover:bg-plum group-hover:text-gold-soft"
                        }`}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 transition-transform ${
                          isActive
                            ? "translate-x-0.5 text-gold-dark"
                            : "text-plum/30 group-hover:text-plum"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div>
                      <p className="text-[16px] font-semibold leading-snug text-plum">
                        {item.label}
                      </p>
                      <p className="mt-1.5 text-[13px] leading-[1.58] text-body">
                        {item.hint}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right 6 Cols: Live Royal-Plum Recommended Permit Dossier */}
            <div className="lg:sticky lg:top-28 lg:col-span-6">
              <div className="bg-gradient-plum-section relative overflow-hidden rounded-[26px] border border-gold/30 p-7 text-white shadow-[0_24px_60px_rgba(32,8,46,0.24)] sm:p-9">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
                />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeMatch.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: EASE }}
                    className="relative z-10 flex flex-col gap-6"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/12 pb-5">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                        Recommended Permit Track
                      </span>
                      <span className="rounded-full border border-gold/35 bg-gold/12 px-3 py-1 text-[11px] font-semibold text-gold-soft">
                        {activeMatch.timeline}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-[24px] font-semibold leading-snug tracking-[-0.02em] text-white sm:text-[28px]">
                        {activeMatch.recommendedTitle}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.7] text-lavender/90">
                        {activeMatch.summary}
                      </p>
                    </div>

                    {/* Two-Column Spec Hairline Box */}
                    <div className="grid grid-cols-1 gap-3 rounded-2xl border border-white/12 bg-white/[0.04] p-4 sm:grid-cols-2">
                      <div>
                        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-soft/85">
                          Issuing Authorities
                        </span>
                        <span className="mt-0.5 block text-[13.5px] font-semibold text-white">
                          {activeMatch.authority}
                        </span>
                      </div>
                      <div>
                        <span className="block text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gold-soft/85">
                          Equity Structure
                        </span>
                        <span className="mt-0.5 block text-[13.5px] font-semibold text-white">
                          {activeMatch.ownership}
                        </span>
                      </div>
                    </div>

                    {/* Key Regulatory Checks */}
                    <ul className="space-y-2.5">
                      {activeMatch.keyChecks.map((check) => (
                        <li
                          key={check}
                          className="flex items-start gap-2.5 text-[13.5px] leading-[1.6] text-white/90"
                        >
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                            strokeWidth={2.6}
                            aria-hidden="true"
                          />
                          <span>{check}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Actions */}
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <Link
                        href={activeMatch.recommendedHref}
                        className="bg-gradient-gold group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-plum-deep transition-all hover:-translate-y-0.5 hover:brightness-105"
                      >
                        <span>Explore Recommended License</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                      <Link
                        href={activeMatch.secondaryHref}
                        className="inline-flex min-h-[48px] items-center justify-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-[13.5px] font-medium text-white/90 transition-colors hover:border-gold-soft hover:text-gold-soft"
                      >
                        <span>{activeMatch.secondaryLabel}</span>
                      </Link>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
