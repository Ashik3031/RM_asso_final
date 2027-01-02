import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Layers,
  Plus,
  ShieldCheck,
  Store,
  type LucideIcon,
} from "lucide-react";
import { getServicesByPaths, type ServiceData } from "@/data/services";
import { FREE_ZONES } from "@/data/freezones";
import { PAGE_IMAGES } from "@/data/page-images";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { FormationCinematicHero } from "./FormationCinematicHero";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "./FormationMotion";

interface FormationJurisdictionViewProps {
  service: ServiceData;
}

const HIGHLIGHT_CARD_STYLES: { shade: string; icon: LucideIcon }[] = [
  { shade: "card-shade-plum", icon: Store },
  { shade: "card-shade-sage", icon: BadgeCheck },
  { shade: "card-shade-rose", icon: Landmark },
  { shade: "card-shade-pearl", icon: Building2 },
];

const SLUG_VISUAL_META: Record<
  string,
  {
    indexCode: string;
    heroPhoto: string;
    heroAlt: string;
    photoPosition: string;
    titleLine1: string;
    titleLine2Prefix: string;
    titleLine2Accent: string;
    defaultServiceOption: string;
    highlightedColIndex: number;
    overviewEyebrow: string;
    overviewCardImage: string;
    overviewCardAlt: string;
    overviewCardEyebrow: string;
    overviewCardTitle: string;
    overviewCardCaption: string;
  }
> = {
  mainland: {
    indexCode: "01",
    heroPhoto: PAGE_IMAGES.mainlandHero,
    heroAlt: "Dubai Mainland skyscrapers along Sheikh Zayed Road",
    photoPosition: "object-center",
    titleLine1: "Mainland Company",
    titleLine2Prefix: "Formation in ",
    titleLine2Accent: "Dubai",
    defaultServiceOption: "Mainland Company Formation",
    highlightedColIndex: 1,
    overviewEyebrow: "Unrestricted UAE Access",
    overviewCardImage: PAGE_IMAGES.mainlandOverviewCard,
    overviewCardAlt: "Dubai executive boardroom overlooking Downtown skyline",
    overviewCardEyebrow: "Dubai Economy & Tourism (DET)",
    overviewCardTitle: "Trade Directly Across All Seven Emirates",
    overviewCardCaption:
      "100% foreign ownership on eligible activities with scalable office & visa quotas.",
  },
  freezone: {
    indexCode: "02",
    heroPhoto: PAGE_IMAGES.freezoneHero,
    heroAlt: "UAE Free Zone corporate waterfront skyline at sunset",
    photoPosition: "object-center",
    titleLine1: "Freezone Company",
    titleLine2Prefix: "Formation in ",
    titleLine2Accent: "Dubai",
    defaultServiceOption: "Freezone Company Formation",
    highlightedColIndex: 1,
    overviewEyebrow: "65+ Specialized Free Zones",
    overviewCardImage: PAGE_IMAGES.freezoneCard,
    overviewCardAlt: "Dubai Free Zone corporate skyline towers",
    overviewCardEyebrow: "UAE Free Zone Authorities",
    overviewCardTitle: "100% Ownership & Full Profit Repatriation",
    overviewCardCaption:
      "Streamlined remote setup, flexible desk-to-HQ options, and QFZP tax planning.",
  },
  offshore: {
    indexCode: "03",
    heroPhoto: PAGE_IMAGES.offshoreHero,
    heroAlt: "International yacht horizon representing UAE offshore holding structures",
    photoPosition: "object-center",
    titleLine1: "Offshore Company",
    titleLine2Prefix: "Formation in ",
    titleLine2Accent: "Dubai",
    defaultServiceOption: "Offshore Company Formation",
    highlightedColIndex: 3,
    overviewEyebrow: "Global Wealth & Asset Holding",
    overviewCardImage: PAGE_IMAGES.offshoreCard,
    overviewCardAlt: "Dubai waterfront financial towers for global holding vehicles",
    overviewCardEyebrow: "JAFZA Offshore & RAK ICC",
    overviewCardTitle: "Confidential International Holding Vehicle",
    overviewCardCaption:
      "100% foreign shareholding for cross-border equity, IP, and eligible Dubai assets.",
  },
};

function splitLeadParagraph(paragraph: string): { lead: string; rest: string } {
  const match = paragraph.match(/^([^.!?]+[.!?])\s+([\s\S]+)$/);
  if (!match) return { lead: paragraph, rest: "" };
  return { lead: match[1], rest: match[2] };
}

export function FormationJurisdictionView({
  service,
}: FormationJurisdictionViewProps) {
  const related = getServicesByPaths(service.relatedPaths);
  const meta = SLUG_VISUAL_META[service.slug] ?? {
    indexCode: "01",
    heroPhoto: service.heroImage,
    heroAlt: service.title,
    photoPosition: "object-center",
    titleLine1: service.title,
    titleLine2Prefix: "",
    titleLine2Accent: "",
    defaultServiceOption: "Mainland Company Formation",
    highlightedColIndex: 1,
    overviewEyebrow: "Jurisdiction Overview",
    overviewCardImage: service.heroImage,
    overviewCardAlt: service.title,
    overviewCardEyebrow: service.eyebrow,
    overviewCardTitle: service.overviewTitle,
    overviewCardCaption: service.subtitle,
  };

  const firstParagraphParts = splitLeadParagraph(
    service.overviewParagraphs[0] ?? ""
  );
  const bodyParagraphs = [
    ...(firstParagraphParts.rest ? [firstParagraphParts.rest] : []),
    ...service.overviewParagraphs.slice(1),
  ];

  const jsonLd = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: service.categoryLabel, path: service.categoryHref },
      { name: service.title, path: service.path },
    ]),
    serviceSchema({
      name: service.title,
      description: service.seoDescription,
      path: service.path,
      serviceType: service.categoryLabel,
    }),
    ...(service.faqs.length ? [faqSchema(service.faqs)] : []),
  ];

  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ========================================================================
          01. MINIMAL AWWWARDS-CALIBER ARCHITECTURAL HERO
         ======================================================================== */}
      <FormationCinematicHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: service.categoryLabel, href: service.categoryHref },
          { label: service.slug.charAt(0).toUpperCase() + service.slug.slice(1) },
        ]}
        indexCode={meta.indexCode}
        eyebrow={service.eyebrow}
        titleLine1={meta.titleLine1}
        titleLine2Prefix={meta.titleLine2Prefix}
        titleLine2Accent={meta.titleLine2Accent}
        subtitle={service.subtitle}
        backgroundImage={meta.heroPhoto}
        backgroundAlt={meta.heroAlt}
        backgroundPosition={meta.photoPosition}
        primaryCtaLabel={service.primaryCtaLabel ?? "Get A Free Quote"}
        primaryCtaHref="#consultation-section"
        secondaryCtaLabel="Explore Setup Process"
        secondaryCtaHref="#formation-process"
        stats={service.heroStats ?? []}
      />

      {/* ========================================================================
          02. JURISDICTION OVERVIEW + FRAMED VISUAL CARD + WARM PROFILE BANNER + 4 PASTEL BENEFIT CARDS
         ======================================================================== */}
      <section className="relative overflow-hidden bg-surface-warm py-20 lg:py-24">
        {/* Subtle Centered Crowned-Lion Brand Watermark */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-6 flex justify-center overflow-hidden"
        >
          <div className="relative h-[540px] w-[540px] opacity-[0.075] sm:h-[640px] sm:w-[640px]">
            <Image
              src="/images/crowned-lion-watermark.png"
              alt=""
              fill
              sizes="640px"
              className="object-contain object-center"
            />
          </div>
        </div>

        <div className="rma-container relative z-10 flex flex-col gap-10 lg:gap-12">
          {/* Row 1: Editorial Overview Left + Dark-Overlay Architectural Showcase Card Right */}
          <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Cols: Editorial Heading, Lead Sentence & Supporting Copy */}
            <FormationReveal className="flex flex-col gap-4 lg:col-span-7">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {meta.overviewEyebrow}
              </span>
              <h2 className="max-w-xl text-balance text-[30px] font-semibold leading-[1.13] tracking-[-0.025em] text-plum sm:text-[38px] lg:text-[42px]">
                {service.overviewTitle}
              </h2>

              {firstParagraphParts.lead && (
                <p className="mt-1 text-pretty text-[16.5px] font-normal leading-[1.6] text-plum/90 sm:text-[18px]">
                  {firstParagraphParts.lead}
                </p>
              )}

              {bodyParagraphs.length > 0 && (
                <div className="space-y-3.5 text-[14.5px] leading-[1.72] text-body sm:text-[15px]">
                  {bodyParagraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              )}

              {service.disclaimer && (
                <div className="mt-2 flex items-start gap-3.5 rounded-2xl border border-gold/45 bg-[#FBF6EA] p-4.5 text-[13.5px] leading-[1.65] text-ink">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <p>{service.disclaimer}</p>
                </div>
              )}
            </FormationReveal>

            {/* Right 5 Cols: Dark Architectural Image Card with Bottom Plum Vignette */}
            <FormationReveal delay={0.1} className="lg:col-span-5">
              <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-[22px] border border-plum/12 bg-[#260B36] shadow-[0_24px_56px_rgba(32,8,46,0.2)]">
                <Image
                  src={meta.overviewCardImage}
                  alt={meta.overviewCardAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33] via-[#260B36]/70 to-[#260B36]/15"
                />

                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-6 sm:p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    {meta.overviewCardEyebrow}
                  </span>
                  <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.015em] text-white sm:text-[23px]">
                    {meta.overviewCardTitle}
                  </h3>
                  <p className="text-[13.5px] leading-[1.55] text-lavender/90">
                    {meta.overviewCardCaption}
                  </p>
                </div>
              </div>
            </FormationReveal>
          </div>

          {/* Row 2: Full-Width Warm Ivory/Champagne Banner (Optional) */}
          {service.whoIsItFor.length > 0 && (
            <FormationReveal delay={0.08}>
              <div className="rounded-[22px] border border-[#E7DCC4] bg-[linear-gradient(95deg,#FFFFFF_0%,#FBF7EE_48%,#F4EBD7_100%)] p-6 shadow-[0_4px_20px_rgba(25,5,31,0.03)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[19px] font-semibold leading-snug tracking-[-0.015em] text-plum sm:text-[21px]">
                    {service.whoIsItForTitle}
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    Key Advantages
                  </span>
                </div>

                {service.whoIsItForIntro && (
                  <p className="mt-3 max-w-3xl text-[14.5px] leading-[1.68] text-body">
                    {service.whoIsItForIntro}
                  </p>
                )}

                <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                  {service.whoIsItFor.map((item, idx) => (
                    <li
                      key={item}
                      className={`flex items-start gap-2.5 text-[13.5px] leading-[1.58] text-ink/90 ${service.whoIsItFor.length === 5 && idx === 4
                          ? "lg:col-span-2"
                          : ""
                        }`}
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FormationReveal>
          )}

          {/* Row 3: Pastel Shade Benefit Cards */}
          {(service.highlightsTitle || service.highlightsIntro) && (
            <FormationReveal className="flex max-w-3xl flex-col gap-2 pt-2">
              {service.highlightsTitle && (
                <h3 className="text-balance text-[24px] font-semibold leading-[1.18] tracking-[-0.02em] text-plum sm:text-[30px]">
                  {service.highlightsTitle}
                </h3>
              )}
              {service.highlightsIntro && (
                <p className="text-[15px] leading-[1.68] text-body">
                  {service.highlightsIntro}
                </p>
              )}
            </FormationReveal>
          )}

          <FormationStagger
            className={`grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 ${service.highlights.length === 4
                ? "lg:grid-cols-4"
                : "lg:grid-cols-3"
              }`}
          >
            {service.highlights.map((h, idx) => {
              const style =
                HIGHLIGHT_CARD_STYLES[idx % HIGHLIGHT_CARD_STYLES.length];
              const CardIcon = style.icon;
              return (
                <FormationStaggerItem key={h.title} className="h-full">
                  <article
                    className={`${style.shade} flex h-full flex-col gap-3.5 rounded-[20px] border p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(25,5,31,0.08)]`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plum text-gold-soft shadow-xs">
                      <CardIcon
                        className="h-[18px] w-[18px]"
                        strokeWidth={1.9}
                        aria-hidden="true"
                      />
                    </span>

                    <div className="flex flex-col gap-2">
                      <h3 className="text-[17px] font-semibold leading-snug tracking-[-0.015em] text-plum">
                        {h.title}
                      </h3>
                      <p className="text-[13.5px] leading-[1.62] text-body">
                        {h.description}
                      </p>
                    </div>
                  </article>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>
        </div>
      </section>

      {/* ========================================================================
          03. STRUCTURES / POPULAR ZONES — FLUTED DARK LUXURY EDITORIAL STRIPS
         ======================================================================== */}
      {service.options && service.options.length > 0 && (
        <section className="bg-fluted-luxury py-20 text-white lg:py-24">
          <div className="rma-container flex flex-col gap-10 lg:gap-12">
            <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="text-[12px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                  Available Options
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
                  {service.optionsTitle || "Available Structures & Options"}
                </h2>
                {service.optionsSubtitle && (
                  <p className="mt-3 text-[15px] leading-[1.68] text-lavender/90">
                    {service.optionsSubtitle}
                  </p>
                )}
              </div>
              <a
                href="#consultation-section"
                className="group inline-flex items-center gap-2 text-[14px] font-medium text-gold-soft transition-colors hover:text-gold"
              >
                <span>Need help choosing? Ask an advisor</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </FormationReveal>

            <FormationStagger
              className={`grid grid-cols-1 gap-5 ${service.options.length === 2
                  ? "md:grid-cols-2"
                  : "md:grid-cols-2 lg:grid-cols-3"
                }`}
            >
              {service.options.map((opt, idx) => (
                <FormationStaggerItem key={opt.title} className="h-full">
                  <article className="group relative flex h-full flex-col justify-between gap-5 rounded-[22px] border border-white/16 bg-[#2B0E3D]/85 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-[#35134B]/92 sm:p-7">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/35 bg-[#3D1756] text-[13px] font-semibold text-gold-soft tabular-nums transition-transform duration-300 group-hover:scale-105">
                          0{idx + 1}
                        </span>
                        {opt.badge && (
                          <span className="inline-flex w-fit items-center rounded-full border border-gold/40 bg-gold/12 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-gold-soft">
                            {opt.badge}
                          </span>
                        )}
                      </div>

                      <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.015em] text-white sm:text-[21px]">
                        {opt.title}
                      </h3>

                      <p className="text-pretty text-[14.5px] leading-[1.68] text-lavender/90">
                        {opt.description}
                      </p>
                    </div>
                  </article>
                </FormationStaggerItem>
              ))}
            </FormationStagger>
          </div>
        </section>
      )}

      {/* ========================================================================
          03B. TYPES OF LICENSES (When Present)
         ======================================================================== */}
      {service.licenseTypesSection &&
        service.licenseTypesSection.items.length > 0 && (
          <section className="border-b border-border-soft bg-white py-20 lg:py-24">
            <div className="rma-container flex flex-col gap-10">
              <FormationReveal className="max-w-2xl">
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {service.licenseTypesSection.eyebrow ?? "License Categories"}
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                  {service.licenseTypesSection.title}
                </h2>
                {service.licenseTypesSection.subtitle && (
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-body">
                    {service.licenseTypesSection.subtitle}
                  </p>
                )}
              </FormationReveal>

              <FormationStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {service.licenseTypesSection.items.map((lic, idx) => (
                  <FormationStaggerItem key={lic.title} className="h-full">
                    <article className="group flex h-full flex-col justify-between gap-6 rounded-[22px] border border-border-soft bg-surface-warm p-6 shadow-[0_4px_20px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white hover:shadow-[0_18px_40px_rgba(25,5,31,0.08)] sm:p-7">
                      <div className="flex flex-col gap-3.5">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-plum text-[13px] font-semibold text-gold-soft tabular-nums">
                          0{idx + 1}
                        </span>
                        <h3 className="text-[20px] font-semibold leading-snug tracking-[-0.015em] text-plum">
                          {lic.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.68] text-body">
                          {lic.description}
                        </p>
                      </div>

                      <div className="border-t border-border-soft pt-4">
                        <Link
                          href={lic.href}
                          className="inline-flex items-center gap-2 text-[14px] font-semibold text-plum transition-colors group-hover:text-gold-dark"
                        >
                          <span>{lic.ctaLabel ?? "Read more"}</span>
                          <ArrowRight
                            className="h-4 w-4 text-gold-dark transition-transform duration-200 group-hover:translate-x-1"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  </FormationStaggerItem>
                ))}
              </FormationStagger>
            </div>
          </section>
        )}

      {/* ========================================================================
          03C. SECONDARY OPTIONS / FREE ZONES / PACKAGES (When Present)
         ======================================================================== */}
      {service.secondaryOptionsSection &&
        service.secondaryOptionsSection.items.length > 0 && (
          <section className="border-b border-border-soft bg-surface-warm py-20 lg:py-24">
            <div className="rma-container flex flex-col gap-10">
              <FormationReveal className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                <div className="max-w-3xl">
                  <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {service.secondaryOptionsSection.eyebrow ?? "Options & Packages"}
                  </span>
                  <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                    {service.secondaryOptionsSection.title}
                  </h2>
                  {service.secondaryOptionsSection.intro && (
                    <p className="mt-3 text-[15px] leading-[1.7] text-body">
                      {service.secondaryOptionsSection.intro}
                    </p>
                  )}
                </div>

                {service.secondaryOptionsSection.ctaLabel && (
                  <a
                    href={
                      service.secondaryOptionsSection.ctaHref ??
                      "#consultation-section"
                    }
                    className="group inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-full bg-plum px-6 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_rgba(25,5,31,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-plum-rich"
                  >
                    <span>{service.secondaryOptionsSection.ctaLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-gold-soft transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                )}
              </FormationReveal>

              <FormationStagger
                className={`grid grid-cols-1 gap-5 sm:grid-cols-2 ${service.secondaryOptionsSection.items.length === 4
                    ? "lg:grid-cols-2"
                    : "lg:grid-cols-3"
                  }`}
              >
                {service.secondaryOptionsSection.items.map((item, idx) => (
                  <FormationStaggerItem key={item.title} className="h-full">
                    <article className="flex h-full flex-col gap-3 rounded-[20px] border border-border-soft bg-white p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:shadow-[0_16px_34px_rgba(25,5,31,0.08)]">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[12px] font-semibold text-gold-dark tabular-nums">
                          0{idx + 1}
                        </span>
                        {item.badge && (
                          <span className="rounded-full border border-[#E9D5A7] bg-[#FBF3E0] px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-gold-dark">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <h3 className="text-[18px] font-semibold leading-snug text-plum">
                        {item.title}
                      </h3>
                      <p className="text-[14px] leading-[1.65] text-body">
                        {item.description}
                      </p>
                    </article>
                  </FormationStaggerItem>
                ))}
              </FormationStagger>

              {service.slug === "freezone" && (
                <div className="mt-4 flex flex-col gap-6 border-t border-border-soft pt-10">
                  <FormationReveal className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                        Dedicated Jurisdiction Guides
                      </span>
                      <h3 className="mt-1.5 text-[24px] font-semibold tracking-[-0.02em] text-plum sm:text-[28px]">
                        Explore All 12 UAE Free Zones
                      </h3>
                    </div>
                  </FormationReveal>

                  <FormationStagger className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {FREE_ZONES.map((fz, fIdx) => (
                      <FormationStaggerItem key={fz.slug} className="h-full">
                        <Link
                          href={fz.path}
                          className="group flex h-full flex-col justify-between gap-3 rounded-[20px] border border-border-soft bg-white p-5 shadow-[0_3px_14px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/65 hover:shadow-[0_14px_32px_rgba(25,5,31,0.08)]"
                        >
                          <div className="flex flex-col gap-2">
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[11.5px] font-semibold text-gold-dark tabular-nums">
                                {String(fIdx + 1).padStart(2, "0")}
                              </span>
                              <span className="rounded-full bg-surface-warm px-2.5 py-0.5 text-[11px] font-medium text-plum/80">
                                {fz.emirate}
                              </span>
                            </div>
                            <h4 className="text-[17px] font-semibold leading-snug text-plum transition-colors group-hover:text-gold-dark">
                              {fz.shortName}
                            </h4>
                            <p className="line-clamp-2 text-[13.5px] leading-[1.6] text-body">
                              {fz.subtitle}
                            </p>
                          </div>
                          <span className="inline-flex items-center gap-1.5 pt-2 text-[13px] font-semibold text-plum transition-colors group-hover:text-gold-dark">
                            <span>Explore {fz.shortName}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-gold-dark transition-transform group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </span>
                        </Link>
                      </FormationStaggerItem>
                    ))}
                  </FormationStagger>
                </div>
              )}
            </div>
          </section>
        )}

      {/* ========================================================================
          04. HIGHLIGHTED JURISDICTION COMPARISON MATRIX (When Present)
         ======================================================================== */}
      {service.comparison && (
        <section className="border-b border-border-soft bg-surface-warm py-20 lg:py-24">
          <div className="rma-container flex flex-col gap-8">
            <FormationReveal className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Side-by-Side Comparison
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                {service.comparison.title}
              </h2>
              <p className="mt-2 text-[15px] leading-[1.65] text-body">
                {service.comparison.subtitle}
              </p>
            </FormationReveal>

            <FormationReveal delay={0.08}>
              <div className="overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-[0_12px_36px_rgba(25,5,31,0.05)]">
                <table className="w-full min-w-[640px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-plum text-white">
                      {service.comparison.headers.map((header, idx) => {
                        const isActiveCol = idx === meta.highlightedColIndex;
                        return (
                          <th
                            key={header}
                            scope="col"
                            className={`px-6 py-4.5 font-semibold ${isActiveCol
                              ? "bg-plum-rich text-gold-soft"
                              : "text-white/95"
                              }`}
                          >
                            <span className="inline-flex items-center gap-2">
                              <span>{header}</span>
                              {isActiveCol && (
                                <span className="rounded-full bg-gold/20 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-gold-soft">
                                  Current
                                </span>
                              )}
                            </span>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft">
                    {service.comparison.rows.map((row) => (
                      <tr
                        key={row.criterion}
                        className="transition-colors hover:bg-surface-warm/60"
                      >
                        <th
                          scope="row"
                          className="px-6 py-4.5 font-semibold text-plum"
                        >
                          {row.criterion}
                        </th>
                        <td
                          className={`px-6 py-4.5 ${meta.highlightedColIndex === 1
                            ? "bg-[#FCF8EE] font-medium text-plum"
                            : "text-body"
                            }`}
                        >
                          {row.colA}
                        </td>
                        <td
                          className={`px-6 py-4.5 ${meta.highlightedColIndex === 2
                            ? "bg-[#FCF8EE] font-medium text-plum"
                            : "text-body"
                            }`}
                        >
                          {row.colB}
                        </td>
                        {row.colC !== undefined && (
                          <td
                            className={`px-6 py-4.5 ${meta.highlightedColIndex === 3
                              ? "bg-[#FCF8EE] font-medium text-plum"
                              : "text-body"
                              }`}
                          >
                            {row.colC}
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </FormationReveal>
          </div>
        </section>
      )}

      {/* ========================================================================
          05. CONNECTED VERTICAL TIMELINE + STICKY REQUIREMENTS & WHY RICHMAN DOSSIER
         ======================================================================== */}
      <section
        id="formation-process"
        className="bg-white py-20 lg:py-24"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left 7 Cols: Connected Vertical Gold-Rail Step Timeline */}
            <div className="lg:col-span-7">
              <FormationReveal>
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Step-by-Step Roadmap
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                  {service.processTitle}
                </h2>
                <p className="mt-2.5 max-w-xl text-[15px] leading-[1.65] text-body">
                  {service.processIntro ??
                    "Every filing, clearance, and registration managed sequentially by your dedicated RichMan Associate advisor."}
                </p>
              </FormationReveal>

              <FormationStagger className="relative mt-10 flex flex-col">
                {/* Continuous Vertical Gold Timeline Rail */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-5 bottom-8 left-[21px] w-px bg-gradient-to-b from-gold via-gold/45 to-border-soft"
                />

                {service.processSteps.map((st, idx) => (
                  <FormationStaggerItem
                    key={st.step}
                    className="group relative flex gap-5 pb-8 last:pb-0 sm:gap-6"
                  >
                    <div className="relative z-10 flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full border-2 border-gold/60 bg-white text-[13px] font-semibold text-plum shadow-xs tabular-nums transition-all duration-300 group-hover:border-plum group-hover:bg-plum group-hover:text-gold-soft">
                      {st.step}
                    </div>

                    <div className="flex-1 rounded-[18px] border border-transparent px-4 py-3 -mt-1 transition-all duration-300 group-hover:border-border-soft group-hover:bg-surface-warm/80">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                        Stage {idx + 1} of {service.processSteps.length}
                      </span>
                      <h3 className="mt-1 text-[18px] font-semibold leading-snug text-plum sm:text-[19px]">
                        {st.title}
                      </h3>
                      <p className="mt-1.5 text-[14.5px] leading-[1.65] text-body">
                        {st.description}
                      </p>
                    </div>
                  </FormationStaggerItem>
                ))}
              </FormationStagger>
            </div>

            {/* Right 5 Cols: Sticky Documents Checklist + Why RichMan Accent Card */}
            <div className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5">
              {service.requirements.length > 0 && (
                <FormationReveal>
                  <div className="rounded-[24px] border border-border-soft bg-surface-warm p-6 sm:p-8">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-plum text-gold-soft">
                        <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                          Preparation Checklist
                        </span>
                        <h2 className="text-[20px] font-semibold leading-tight text-plum">
                          {service.requirementsTitle}
                        </h2>
                      </div>
                    </div>

                    <ul className="mt-6 divide-y divide-border-soft">
                      {service.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-3 py-3.5 text-[14px] leading-[1.6] text-ink first:pt-0 last:pb-0"
                        >
                          <span className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
                            <Check
                              className="h-3 w-3"
                              strokeWidth={3}
                              aria-hidden="true"
                            />
                          </span>
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </FormationReveal>
              )}

              {/* Why RichMan Associate Accent Panel */}
              <FormationReveal delay={0.1}>
                <div className="rounded-[24px] border border-plum-rich bg-plum p-6 text-white shadow-[0_18px_45px_rgba(25,5,31,0.16)] sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck
                      className="h-4.5 w-4.5 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                      The RichMan Advantage
                    </span>
                  </div>
                  <h3 className="mt-2 text-[20px] font-semibold leading-snug text-white">
                    {service.whyRichManTitle}
                  </h3>
                  {service.whyRichManIntro && (
                    <p className="mt-3 text-[14px] leading-[1.68] text-lavender/90">
                      {service.whyRichManIntro}
                    </p>
                  )}
                  {service.whyRichManPoints.length > 0 && (
                    <div className="mt-5 space-y-4">
                      {service.whyRichManPoints.map((pt) => (
                        <div
                          key={pt.title}
                          className="border-l-2 border-gold/60 pl-4"
                        >
                          <p className="text-[14.5px] font-semibold text-gold-soft">
                            {pt.title}
                          </p>
                          <p className="mt-0.5 text-[13.5px] leading-[1.6] text-lavender/90">
                            {pt.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {service.whyRichManCta && (
                    <div className="mt-6 flex flex-col gap-3 border-t border-white/15 pt-5">
                      <p className="text-[15px] font-semibold text-gold-soft">
                        {service.whyRichManCta.heading}
                      </p>
                      <Link
                        href={service.whyRichManCta.href}
                        className="group inline-flex min-h-[46px] w-fit items-center gap-2 rounded-full bg-gradient-to-r from-[#CFA54F] via-[#DFBC6F] to-[#E6C982] px-6 py-2.5 text-[14px] font-semibold text-plum-deep transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105"
                      >
                        <span>{service.whyRichManCta.buttonLabel}</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  )}
                </div>
              </FormationReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
          05B. COST & SETUP PACKAGES (When Present)
         ======================================================================== */}
      {service.costSection && service.costSection.packages.length > 0 && (
        <section className="border-t border-border-soft bg-surface-warm py-20 lg:py-24">
          <div className="rma-container flex flex-col gap-10">
            <FormationReveal className="max-w-3xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {service.costSection.eyebrow ?? "Transparent Pricing"}
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                {service.costSection.title}
              </h2>
              {service.costSection.intro && (
                <p className="mt-3 text-[15px] leading-[1.7] text-body">
                  {service.costSection.intro}
                </p>
              )}
            </FormationReveal>

            {service.costSection.notes &&
              service.costSection.notes.length > 0 && (
                <FormationStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {service.costSection.notes.map((note) => (
                    <FormationStaggerItem key={note.title}>
                      <div className="h-full rounded-[20px] border border-border-soft bg-white p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)]">
                        <h3 className="text-[18px] font-semibold text-plum">
                          {note.title}
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-[1.68] text-body">
                          {note.description}
                        </p>
                      </div>
                    </FormationStaggerItem>
                  ))}
                </FormationStagger>
              )}

            <FormationStagger
              className={`grid grid-cols-1 items-stretch gap-6 ${service.costSection.packages.length === 1
                  ? "mx-auto w-full max-w-xl"
                  : service.costSection.packages.length === 2
                    ? "md:grid-cols-2"
                    : "md:grid-cols-3"
                }`}
            >
              {service.costSection.packages.map((pkg) => (
                <FormationStaggerItem key={pkg.name} className="h-full">
                  <article
                    className={`flex h-full flex-col justify-between gap-7 rounded-[24px] border p-7 transition-all duration-300 hover:-translate-y-1 sm:p-8 ${pkg.featured
                        ? "border-gold/70 bg-plum text-white shadow-[0_22px_50px_rgba(25,5,31,0.2)]"
                        : "border-border-soft bg-white text-plum shadow-[0_8px_28px_rgba(25,5,31,0.05)] hover:border-gold/55"
                      }`}
                  >
                    <div>
                      <span
                        className={`text-[12px] font-semibold uppercase tracking-[0.18em] ${pkg.featured ? "text-gold-soft" : "text-gold-dark"
                          }`}
                      >
                        Package
                      </span>
                      <h3
                        className={`mt-2 text-[22px] font-semibold leading-snug ${pkg.featured ? "text-white" : "text-plum"
                          }`}
                      >
                        {pkg.name}
                      </h3>
                      <p
                        className={`mt-4 text-[32px] font-semibold leading-none tracking-[-0.03em] tabular-nums sm:text-[36px] ${pkg.featured ? "text-gold-soft" : "text-plum"
                          }`}
                      >
                        {pkg.price}
                      </p>

                      <ul
                        className={`mt-6 space-y-3 border-t pt-6 ${pkg.featured
                            ? "border-white/15"
                            : "border-border-soft"
                          }`}
                      >
                        {pkg.features.map((feat) => (
                          <li
                            key={feat}
                            className={`flex items-start gap-2.5 text-[14.5px] leading-[1.55] ${pkg.featured ? "text-lavender/95" : "text-ink"
                              }`}
                          >
                            <CheckCircle2
                              className={`mt-0.5 h-4 w-4 shrink-0 ${pkg.featured
                                  ? "text-gold-soft"
                                  : "text-gold-dark"
                                }`}
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#consultation-section"
                      className={`group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[13.5px] font-semibold uppercase tracking-[0.12em] transition-all duration-200 ${pkg.featured
                          ? "bg-gradient-to-r from-[#CFA54F] via-[#DFBC6F] to-[#E6C982] text-plum-deep hover:brightness-105"
                          : "bg-plum text-white hover:bg-plum-rich"
                        }`}
                    >
                      <span>{pkg.ctaLabel ?? "GET QUOTE"}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </article>
                </FormationStaggerItem>
              ))}
            </FormationStagger>

            {service.costSection.footerNote && (
              <p className="max-w-3xl text-[14px] leading-[1.68] text-body">
                {service.costSection.footerNote}
              </p>
            )}
          </div>
        </section>
      )}

      {/* ========================================================================
          06. KNOWLEDGE BASE — WARM CREAM WATERMARK FAQ ACCORDION
         ======================================================================== */}
      {service.faqs.length > 0 && (
        <section className="relative overflow-hidden border-t border-border-soft bg-[#FAF6F0] px-6 py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <div className="relative h-[560px] w-[560px] opacity-[0.07] sm:h-[700px] sm:w-[700px]">
              <Image
                src="/images/crowned-lion-watermark.png"
                alt=""
                fill
                sizes="700px"
                className="object-contain object-center"
              />
            </div>
          </div>

          <FormationReveal className="relative z-10 mx-auto flex max-w-[900px] flex-col gap-8">
            <div className="flex flex-col gap-2">
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                Common Questions
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                {service.title} — FAQs
              </h2>
            </div>

            <div className="border-t border-plum/10">
              {service.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  name={`faq-${service.slug}`}
                  open={idx === 0}
                  className="rma-details group border-b border-plum/10 py-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark [&::-webkit-details-marker]:hidden">
                    <span className="text-[16px] font-semibold leading-[24px] tracking-[-0.01em] text-plum sm:text-[17.5px]">
                      {faq.question}
                    </span>
                    <Plus
                      className="h-[18px] w-[18px] shrink-0 text-gold-dark transition-transform duration-300 ease-in-out group-open:rotate-45"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="pt-3.5 pr-8 sm:pr-12">
                    <p className="text-[15px] leading-[1.68] text-body">
                      {faq.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </FormationReveal>
        </section>
      )}

      {/* ========================================================================
          07. RELATED ROUTES & TAILORED CONSULTATION DESK
         ======================================================================== */}
      <section
        id="consultation-section"
        className="border-t border-border-soft bg-surface-warm py-20 lg:py-24"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left 5 Cols: Explore Complementary Jurisdictions & Services */}
            <FormationReveal className="flex flex-col gap-6 lg:col-span-5">
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Continue Exploring
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[34px]">
                  Related UAE Formation &amp; Advisory Routes
                </h2>
                <p className="mt-3 text-[15px] leading-[1.68] text-body">
                  Pair {service.title.toLowerCase()} with complementary
                  licensing, corporate banking, or ongoing UAE tax governance.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                {related.map((rel) => (
                  <Link
                    key={rel.path}
                    href={rel.path}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border-soft bg-white p-4.5 shadow-[0_2px_10px_rgba(25,5,31,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-[0_12px_28px_rgba(25,5,31,0.07)]"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-warm text-gold-dark transition-colors group-hover:bg-plum group-hover:text-gold-soft">
                        {rel.variant === "formation" ? (
                          <Layers className="h-4.5 w-4.5" aria-hidden="true" />
                        ) : (
                          <Building2
                            className="h-4.5 w-4.5"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[14.5px] font-semibold text-plum transition-colors group-hover:text-gold-dark">
                          {rel.title}
                        </span>
                        <span className="text-[12px] text-body">
                          {rel.categoryLabel}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-plum/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-gold-dark"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </FormationReveal>

            {/* Right 7 Cols: Tailored Consultation Form */}
            <FormationReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm
                defaultService={meta.defaultServiceOption}
                heading={`Enquire About ${service.title}`}
                subtitle="Request an itemized government & advisory fee breakdown from a dedicated RichMan Associate specialist."
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
