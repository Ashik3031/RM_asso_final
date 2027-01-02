import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Plus,
  ShieldCheck,
  Store,
  type LucideIcon,
} from "lucide-react";
import type { FreeZonePageData } from "@/data/freezone-types";
import { FREE_ZONES } from "@/data/freezones";
import { PAGE_IMAGES } from "@/data/page-images";
import { breadcrumbSchema, faqSchema, serviceSchema } from "@/lib/schema";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

interface FreeZoneDetailViewProps {
  zone: FreeZonePageData;
}

const BENEFIT_CARD_STYLES: { shade: string; icon: LucideIcon }[] = [
  { shade: "card-shade-plum", icon: BadgeCheck },
  { shade: "card-shade-sage", icon: ShieldCheck },
  { shade: "card-shade-rose", icon: Landmark },
  { shade: "card-shade-pearl", icon: Store },
];

interface FreeZoneVisualSet {
  overviewImage: string;
  overviewCaption: string;
  featurePrimaryImage: string;
  featurePrimaryTitle: string;
  featurePrimaryCaption: string;
  featureSecondaryImage: string;
  featureSecondaryTitle: string;
  featureSecondaryCaption: string;
  advisoryImage: string;
  logo?: string;
}

const DEFAULT_FREEZONE_VISUALS: FreeZoneVisualSet = {
  overviewImage: PAGE_IMAGES.freezoneCard,
  overviewCaption: "UAE Free Zone Business District & Corporate Infrastructure",
  featurePrimaryImage: PAGE_IMAGES.companyFormationHubHero,
  featurePrimaryTitle: "Strategic UAE Connectivity",
  featurePrimaryCaption:
    "Direct access to global aviation corridors, seaports, and regional markets.",
  featureSecondaryImage: PAGE_IMAGES.businessLicensesHubHero,
  featureSecondaryTitle: "Flexible Office & Workspace Options",
  featureSecondaryCaption:
    "Flexi-desks, executive suites, and scalable corporate spaces.",
  advisoryImage: PAGE_IMAGES.aboutApproachCounsel,
};

const FREEZONE_VISUALS: Record<string, FreeZoneVisualSet> = {
  adgm: {
    overviewImage: PAGE_IMAGES.bankingHero,
    overviewCaption: "Abu Dhabi Global Market · International Financial Centre",
    featurePrimaryImage: PAGE_IMAGES.businessSolutionsHubHero,
    featurePrimaryTitle: "Common-Law Financial Jurisdiction",
    featurePrimaryCaption:
      "English Common Law framework on Al Maryah & Al Reem Islands for global capital.",
    featureSecondaryImage: PAGE_IMAGES.aboutBoardroom,
    featureSecondaryTitle: "Institutional Governance & SPVs",
    featureSecondaryCaption:
      "Built for holding companies, wealth management, fintech, and regional HQs.",
    advisoryImage: PAGE_IMAGES.aboutApproachCounsel,
  },
  ancfz: {
    overviewImage: PAGE_IMAGES.licenseEcommerceCard,
    overviewCaption: "Ajman NuVentures Centre Free Zone · Digital-First Hub",
    featurePrimaryImage: PAGE_IMAGES.businessLicensesDeskCard,
    featurePrimaryTitle: "Agile Digital Incorporation",
    featurePrimaryCaption:
      "Streamlined remote registration built for startups, agencies, and modern founders.",
    featureSecondaryImage: PAGE_IMAGES.licenseConsultancyCard,
    featureSecondaryTitle: "Cost-Effective Workspace Packages",
    featureSecondaryCaption:
      "Flexible licensing tiers tailored for lean teams and international entrepreneurs.",
    advisoryImage: PAGE_IMAGES.aboutApproachPartner,
  },
  difc: {
    overviewImage: PAGE_IMAGES.businessSolutionsHubHero,
    overviewCaption: "Dubai International Financial Centre · MEASA Financial Hub",
    featurePrimaryImage: PAGE_IMAGES.bankingHero,
    featurePrimaryTitle: "Premier Financial & Legal Ecosystem",
    featurePrimaryCaption:
      "Independent DIFC Courts, DFSA regulation, and access to leading global banks.",
    featureSecondaryImage: PAGE_IMAGES.mainlandOverviewCard,
    featureSecondaryTitle: "Grade-A Corporate Offices",
    featureSecondaryCaption:
      "Prestigious Gate Village & Innovation Hub addresses in the heart of Dubai.",
    advisoryImage: PAGE_IMAGES.aboutApproachCounsel,
    logo: "/images/partners/difc.png",
  },
  dmcc: {
    overviewImage: PAGE_IMAGES.freezoneCard,
    overviewCaption: "DMCC · Jumeirah Lakes Towers Business District, Dubai",
    featurePrimaryImage: PAGE_IMAGES.companyFormationHubHero,
    featurePrimaryTitle: "Global Commodities & Trade Powerhouse",
    featurePrimaryCaption:
      "Home to 25,000+ companies across commodities, Web3, energy, and advisory.",
    featureSecondaryImage: PAGE_IMAGES.licenseGeneralTradingCard,
    featureSecondaryTitle: "Integrated Trade Infrastructure",
    featureSecondaryCaption:
      "Dedicated exchanges, vaults, business centres, and Uptown Dubai towers.",
    advisoryImage: PAGE_IMAGES.aboutApproachGlobal,
    logo: "/images/partners/dmcc.png",
  },
  "dubai-internet-city": {
    overviewImage: PAGE_IMAGES.licenseCryptoHero,
    overviewCaption: "Dubai Internet City · MENA's Flagship Technology Ecosystem",
    featurePrimaryImage: PAGE_IMAGES.businessLicensesHubHero,
    featurePrimaryTitle: "Built for Global Tech & SaaS Leaders",
    featurePrimaryCaption:
      "Campus-style innovation hub connecting Fortune 500 tech firms and scaleups.",
    featureSecondaryImage: PAGE_IMAGES.licenseConsultancyCard,
    featureSecondaryTitle: "Collaborative Engineering Workspaces",
    featureSecondaryCaption:
      "Dedicated offices, R&D labs, and high-speed telecoms infrastructure.",
    advisoryImage: PAGE_IMAGES.aboutApproachPartner,
  },
  "dubai-media-city": {
    overviewImage: PAGE_IMAGES.licenseProfessionalCard,
    overviewCaption: "Dubai Media City · Regional Broadcast & Creative Hub",
    featurePrimaryImage: PAGE_IMAGES.businessLicensesDeskCard,
    featurePrimaryTitle: "Creative, Publishing & Production Ecosystem",
    featurePrimaryCaption:
      "Purpose-built for broadcasters, agencies, production houses, and digital studios.",
    featureSecondaryImage: PAGE_IMAGES.licenseConsultancyHero,
    featureSecondaryTitle: "Studio & Agency Workspaces",
    featureSecondaryCaption:
      "Flexible commercial suites surrounded by MENA's top media talent.",
    advisoryImage: PAGE_IMAGES.aboutApproachPartner,
  },
  ifza: {
    overviewImage: PAGE_IMAGES.freezoneCard,
    overviewCaption: "IFZA Dubai · Modern International Free Zone Community",
    featurePrimaryImage: PAGE_IMAGES.mainlandOverviewCard,
    featurePrimaryTitle: "Fast, Flexible Multi-Activity Licensing",
    featurePrimaryCaption:
      "Combine commercial and professional activities with transparent multi-year packages.",
    featureSecondaryImage: PAGE_IMAGES.businessLicensesDeskCard,
    featureSecondaryTitle: "Dubai Silicon Oasis Business Park",
    featureSecondaryCaption:
      "Flexi-desks, dedicated offices, and full visa scalability in Dubai.",
    advisoryImage: PAGE_IMAGES.aboutApproachCounsel,
    logo: "/images/partners/ifza.png",
  },
  jafza: {
    overviewImage: PAGE_IMAGES.licenseIndustrialHero,
    overviewCaption: "Jebel Ali Free Zone (JAFZA) · Port & Logistics Gateway",
    featurePrimaryImage: PAGE_IMAGES.licenseGeneralTradingCard,
    featurePrimaryTitle: "Direct Jebel Ali Port & Sea-Air Corridor",
    featurePrimaryCaption:
      "Unmatched multimodal connectivity linking global shipping lanes to Al Maktoum Airport.",
    featureSecondaryImage: PAGE_IMAGES.licenseIndustrialCard,
    featureSecondaryTitle: "Warehouses, Industrial Land & Showrooms",
    featureSecondaryCaption:
      "Purpose-built logistics facilities for manufacturing, distribution, and regional trade.",
    advisoryImage: PAGE_IMAGES.aboutApproachGlobal,
    logo: "/images/partners/jafza.png",
  },
  meydan: {
    overviewImage: PAGE_IMAGES.goldenVisaCard,
    overviewCaption: "Meydan Free Zone · Prime Central Dubai Business Address",
    featurePrimaryImage: PAGE_IMAGES.companyFormationHubHero,
    featurePrimaryTitle: "Prestigious Nad Al Sheba Location",
    featurePrimaryCaption:
      "Minutes from Downtown Dubai with 100% digital incorporation and 2,500+ activities.",
    featureSecondaryImage: PAGE_IMAGES.aboutBoardroom,
    featureSecondaryTitle: "Seamless Banking & Licensing",
    featureSecondaryCaption:
      "Ideal for e-commerce, consulting, holding entities, and international traders.",
    advisoryImage: PAGE_IMAGES.aboutApproachCounsel,
    logo: "/images/partners/meydan-fz.png",
  },
  "rak-innovation-city": {
    overviewImage: PAGE_IMAGES.rakInnovationCityHero,
    overviewCaption: "RAK Innovation City · AI, Web3 & Digital Assets Hub",
    featurePrimaryImage: PAGE_IMAGES.licenseCryptoCard,
    featurePrimaryTitle: "Designed for Digital & Emerging Tech",
    featurePrimaryCaption:
      "Purpose-built regulatory ecosystem for AI, blockchain, gaming, and proprietary trading.",
    featureSecondaryImage: PAGE_IMAGES.businessLicensesHubHero,
    featureSecondaryTitle: "Authorized Partner Fast-Track",
    featureSecondaryCaption:
      "Direct setup support through RichMan Associate with transparent tiered packages.",
    advisoryImage: PAGE_IMAGES.aboutApproachPartner,
    logo: "/images/partners/innovation-city.png",
  },
  rakez: {
    overviewImage: PAGE_IMAGES.licenseIndustrialCard,
    overviewCaption: "Ras Al Khaimah Economic Zone · Industrial & SME Hub",
    featurePrimaryImage: PAGE_IMAGES.licenseGeneralTradingCard,
    featurePrimaryTitle: "Six Specialized Economic Zones",
    featurePrimaryCaption:
      "Dedicated zones for manufacturing, warehousing, media, academia, and commercial trade.",
    featureSecondaryImage: PAGE_IMAGES.businessLicensesDeskCard,
    featureSecondaryTitle: "Scalable Flexi-Desks to Industrial Land",
    featureSecondaryCaption:
      "Competitive multi-year licensing with high-capacity logistics and port access.",
    advisoryImage: PAGE_IMAGES.aboutApproachGlobal,
    logo: "/images/partners/rakez.png",
  },
  shams: {
    overviewImage: PAGE_IMAGES.licenseCommercialCard,
    overviewCaption: "Sharjah Media City (SHAMS) · Creative & Digital Free Zone",
    featurePrimaryImage: PAGE_IMAGES.licenseProfessionalCard,
    featurePrimaryTitle: "Creator Studios & Digital Media Hub",
    featurePrimaryCaption:
      "Podcast rooms, filming locations, and cost-effective licensing for creators and agencies.",
    featureSecondaryImage: PAGE_IMAGES.licenseEcommerceCard,
    featureSecondaryTitle: "2,000+ Approved Business Activities",
    featureSecondaryCaption:
      "Fast remote setup with zero NOC requirement and flexible installment options.",
    advisoryImage: PAGE_IMAGES.aboutApproachPartner,
    logo: "/images/partners/shams.png",
  },
};

export function FreeZoneDetailView({ zone }: FreeZoneDetailViewProps) {
  const otherZones = FREE_ZONES.filter((z) => z.slug !== zone.slug);
  const visuals = FREEZONE_VISUALS[zone.slug] ?? DEFAULT_FREEZONE_VISUALS;

  const jsonLd = [
    breadcrumbSchema([
      { name: "Home", path: "/" },
      { name: "Company Formation", path: "/company-formation" },
      { name: "Freezone", path: "/company-formation/freezone" },
      { name: zone.shortName, path: zone.path },
    ]),
    serviceSchema({
      name: zone.name,
      description: zone.seoDescription,
      path: zone.path,
      serviceType: "Freezone Company Formation",
    }),
    ...(zone.faqs.length ? [faqSchema(zone.faqs)] : []),
  ];

  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 01. CENTERED FULL-BLEED HERO */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company Formation", href: "/company-formation" },
          { label: "Freezone", href: "/company-formation/freezone" },
          { label: zone.shortName },
        ]}
        eyebrow={zone.eyebrow}
        titlePrefix={zone.titlePrefix}
        titleAccent={zone.titleAccent}
        subtitle={zone.subtitle}
        backgroundImage={zone.heroImage}
        backgroundAlt={zone.name}
        primaryCta={{
          label: "Get A Free Quote",
          href: "#consultation-section",
        }}
        secondaryCta={
          zone.steps
            ? { label: "Setup Process", href: "#freezone-steps" }
            : { label: "Explore Overview", href: "#freezone-overview" }
        }
        stats={zone.heroStats}
      />

      {/* 02. OVERVIEW + OPTIONAL AT-A-GLANCE DOSSIER + OPTIONAL HERO HIGHLIGHTS + BENEFITS */}
      <section
        id="freezone-overview"
        className="relative overflow-hidden bg-surface-warm py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-8 flex justify-center overflow-hidden"
        >
          <div className="relative h-[540px] w-[540px] opacity-[0.07]">
            <Image
              src="/images/crowned-lion-watermark.png"
              alt=""
              fill
              sizes="540px"
              className="object-contain object-center"
            />
          </div>
        </div>

        <div className="rma-container relative z-10 flex flex-col gap-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <FormationReveal className="flex flex-col gap-5 lg:col-span-7">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {zone.overview.eyebrow ?? `${zone.emirate} Free Zone`}
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[38px]">
                {zone.overview.title}
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.76] text-body">
                {zone.overview.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0
                        ? "border-l-2 border-gold pl-5 text-[16.5px] font-medium leading-[1.72] text-plum/95"
                        : undefined
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>

              {zone.overview.subsections &&
                zone.overview.subsections.length > 0 && (
                  <div className="mt-2 space-y-6 border-t border-border-soft pt-6">
                    {zone.overview.subsections.map((sub) => (
                      <div key={sub.title} className="space-y-3">
                        <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-plum sm:text-[25px]">
                          {sub.title}
                        </h3>
                        {sub.paragraphs.map((p, idx) => (
                          <p
                            key={idx}
                            className="text-[15px] leading-[1.74] text-body"
                          >
                            {p}
                          </p>
                        ))}
                        {sub.bullets && sub.bullets.length > 0 && (
                          <ul className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
                            {sub.bullets.map((b) => (
                              <li
                                key={b}
                                className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-ink"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                                  aria-hidden="true"
                                />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                )}
            </FormationReveal>

            <FormationReveal
              delay={0.08}
              className="flex flex-col gap-6 lg:sticky lg:top-28 lg:col-span-5"
            >
              {/* Zone Editorial Showcase Image */}
              <figure className="group relative overflow-hidden rounded-[24px] border border-border-soft bg-plum-deep shadow-[0_20px_50px_rgba(32,8,46,0.14)]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={visuals.overviewImage}
                    alt={`${zone.shortName} — ${visuals.overviewCaption}`}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#19051F]/85 via-[#19051F]/20 to-transparent"
                  />
                  {visuals.logo && (
                    <div className="absolute top-4 left-4 flex h-11 items-center rounded-xl bg-white/95 px-3 py-1.5 shadow-md backdrop-blur-sm">
                      <Image
                        src={visuals.logo}
                        alt={`${zone.shortName} logo`}
                        width={92}
                        height={32}
                        className="h-7 w-auto object-contain"
                      />
                    </div>
                  )}
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                    <span className="block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                      {zone.emirate}
                    </span>
                    <p className="mt-0.5 text-[14px] font-medium leading-snug text-white">
                      {visuals.overviewCaption}
                    </p>
                  </figcaption>
                </div>
              </figure>

              {(zone.atAGlance || zone.heroHighlights?.length) && (
                <aside className="bg-gradient-plum-section overflow-hidden rounded-[26px] border border-plum-rich p-7 text-white shadow-[0_24px_60px_rgba(32,8,46,0.22)] sm:p-8">
                  <span className="inline-flex rounded-full border border-gold/40 bg-white/[0.06] px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    {zone.emirate} · Quick Summary
                  </span>
                  <h3 className="mt-3 text-[22px] font-semibold leading-snug text-white">
                    {zone.atAGlance?.title ?? `${zone.shortName} Highlights`}
                  </h3>
                  {zone.atAGlance?.intro && (
                    <p className="mt-2 text-[13.5px] leading-[1.6] text-lavender/85">
                      {zone.atAGlance.intro}
                    </p>
                  )}

                  {zone.atAGlance && zone.atAGlance.items.length > 0 && (
                    <dl className="mt-5 divide-y divide-white/12 border-y border-white/12 text-[13.5px]">
                      {zone.atAGlance.items.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-start justify-between gap-4 py-3"
                        >
                          <dt className="text-lavender/75">{item.label}</dt>
                          <dd className="text-right font-semibold text-white">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  )}

                  {zone.heroHighlights && zone.heroHighlights.length > 0 && (
                    <ul className="mt-5 space-y-2.5 border-t border-white/12 pt-5">
                      {zone.heroHighlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-white/95"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                            aria-hidden="true"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {zone.atAGlance?.note && (
                    <p className="mt-4 text-[13px] leading-[1.6] text-lavender/85">
                      {zone.atAGlance.note}
                    </p>
                  )}

                  <a
                    href="#consultation-section"
                    className="bg-gradient-gold group mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[14px] font-semibold text-plum-deep transition-all hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span>Get A Free Quote</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </aside>
              )}
            </FormationReveal>
          </div>

          {/* Suitable For Banner (Optional) */}
          {zone.suitableFor && zone.suitableFor.items.length > 0 && (
            <FormationReveal>
              <div className="rounded-[22px] border border-[#E7DCC4] bg-[linear-gradient(95deg,#FFFFFF_0%,#FBF7EE_48%,#F4EBD7_100%)] p-6 shadow-[0_4px_20px_rgba(25,5,31,0.03)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[20px] font-semibold text-plum sm:text-[22px]">
                    {zone.suitableFor.title}
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {zone.suitableFor.eyebrow ?? "Ideal Fit"}
                  </span>
                </div>
                {zone.suitableFor.intro && (
                  <p className="mt-2.5 max-w-3xl text-[14.5px] leading-[1.68] text-body">
                    {zone.suitableFor.intro}
                  </p>
                )}
                <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {zone.suitableFor.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.6] text-ink"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {zone.suitableFor.footer && (
                  <p className="mt-5 border-t border-[#E7DCC4] pt-4 text-[14px] leading-[1.68] text-body">
                    {zone.suitableFor.footer}
                  </p>
                )}
              </div>
            </FormationReveal>
          )}

          {/* Key Advantages / Benefits Pastel Cards (Optional) */}
          {zone.benefits && zone.benefits.items.length > 0 && (
            <div className="flex flex-col gap-7">
              <FormationReveal className="max-w-3xl space-y-2">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  {zone.benefits.eyebrow ?? "Key Advantages"}
                </span>
                <h2 className="text-balance text-[26px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[34px]">
                  {zone.benefits.title}
                </h2>
                {zone.benefits.intro && (
                  <p className="text-[15px] leading-[1.7] text-body">
                    {zone.benefits.intro}
                  </p>
                )}
              </FormationReveal>

              <FormationStagger
                className={`grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 ${
                  zone.benefits.items.length === 4
                    ? "lg:grid-cols-4"
                    : "lg:grid-cols-3"
                }`}
              >
                {zone.benefits.items.map((b, idx) => {
                  const style =
                    BENEFIT_CARD_STYLES[idx % BENEFIT_CARD_STYLES.length];
                  const Icon = style.icon;
                  return (
                    <FormationStaggerItem key={b.title} className="h-full">
                      <article
                        className={`${style.shade} flex h-full flex-col gap-3 rounded-[20px] border p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(25,5,31,0.08)]`}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-plum text-gold-soft">
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        <h3 className="text-[17px] font-semibold leading-snug text-plum">
                          {b.title}
                        </h3>
                        {b.description && (
                          <p className="text-[14px] leading-[1.65] text-body">
                            {b.description}
                          </p>
                        )}
                      </article>
                    </FormationStaggerItem>
                  );
                })}
              </FormationStagger>

              {zone.benefits.footerParagraphs &&
                zone.benefits.footerParagraphs.length > 0 && (
                  <div className="max-w-3xl space-y-2.5 text-[14.5px] leading-[1.72] text-body">
                    {zone.benefits.footerParagraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}
            </div>
          )}
        </div>
      </section>

      {/* 03. LICENSE TYPES & LEGAL STRUCTURES (FLUTED DARK LUXURY) */}
      {(zone.licenseTypes || zone.structures) && (
        <section className="bg-fluted-luxury py-20 text-white lg:py-24">
          <div className="rma-container flex flex-col gap-16">
            {zone.licenseTypes && (
              <div className="flex flex-col gap-8">
                <FormationReveal className="max-w-3xl space-y-2.5">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                    {zone.licenseTypes.eyebrow ?? "License Categories"}
                  </span>
                  <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]">
                    {zone.licenseTypes.title}
                  </h2>
                  {zone.licenseTypes.intro && (
                    <p className="text-[15px] leading-[1.7] text-lavender/90">
                      {zone.licenseTypes.intro}
                    </p>
                  )}
                </FormationReveal>

                {zone.licenseTypes.items &&
                  zone.licenseTypes.items.length > 0 && (
                    <FormationStagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                      {zone.licenseTypes.items.map((lic, idx) => (
                        <FormationStaggerItem key={lic.title} className="h-full">
                          <article className="flex h-full flex-col gap-3.5 rounded-[22px] border border-white/16 bg-[#2B0E3D]/85 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-[#35134B]/92">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-gold/35 bg-[#3D1756] text-[12px] font-semibold text-gold-soft tabular-nums">
                              0{idx + 1}
                            </span>
                            <h3 className="text-[19px] font-semibold leading-snug text-white">
                              {lic.title}
                            </h3>
                            <p className="text-[14px] leading-[1.68] text-lavender/90">
                              {lic.description}
                            </p>
                          </article>
                        </FormationStaggerItem>
                      ))}
                    </FormationStagger>
                  )}

                {zone.licenseTypes.table && (
                  <div className="overflow-x-auto rounded-[22px] border border-white/15 bg-[#230933]/90">
                    <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                      <thead>
                        <tr className="border-b border-white/15 bg-white/[0.06] text-gold-soft">
                          {zone.licenseTypes.table.headers.map((h) => (
                            <th key={h} scope="col" className="px-6 py-4 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {zone.licenseTypes.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/[0.03]">
                            {row.map((cell, cIdx) =>
                              cIdx === 0 ? (
                                <th
                                  key={cIdx}
                                  scope="row"
                                  className="px-6 py-4 font-semibold text-white"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={cIdx}
                                  className="px-6 py-4 leading-[1.65] text-lavender/90"
                                >
                                  {cell}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {zone.licenseTypes.footer && (
                  <p className="max-w-3xl text-[14.5px] leading-[1.7] text-lavender/85">
                    {zone.licenseTypes.footer}
                  </p>
                )}
              </div>
            )}

            {zone.structures && (
              <div
                className={`flex flex-col gap-8 ${
                  zone.licenseTypes ? "border-t border-white/12 pt-14" : ""
                }`}
              >
                <FormationReveal className="max-w-3xl space-y-2.5">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                    {zone.structures.eyebrow ?? "Legal Entity Options"}
                  </span>
                  <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[36px]">
                    {zone.structures.title}
                  </h2>
                  {zone.structures.intro && (
                    <p className="text-[15px] leading-[1.7] text-lavender/90">
                      {zone.structures.intro}
                    </p>
                  )}
                </FormationReveal>

                {zone.structures.items && zone.structures.items.length > 0 && (
                  <FormationStagger className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                    {zone.structures.items.map((st, idx) => (
                      <FormationStaggerItem key={st.title} className="h-full">
                        <article className="flex h-full flex-col gap-3 rounded-[22px] border border-white/16 bg-[#2B0E3D]/85 p-6 backdrop-blur-md">
                          <span className="text-[12px] font-semibold text-gold-soft tabular-nums">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <h3 className="text-[18.5px] font-semibold text-white">
                            {st.title}
                          </h3>
                          {st.description && (
                            <p className="text-[14px] leading-[1.68] text-lavender/90">
                              {st.description}
                            </p>
                          )}
                        </article>
                      </FormationStaggerItem>
                    ))}
                  </FormationStagger>
                )}

                {zone.structures.table && (
                  <div className="overflow-x-auto rounded-[22px] border border-white/15 bg-[#230933]/90">
                    <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                      <thead>
                        <tr className="border-b border-white/15 bg-white/[0.06] text-gold-soft">
                          {zone.structures.table.headers.map((h) => (
                            <th key={h} scope="col" className="px-6 py-4 font-semibold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/10">
                        {zone.structures.table.rows.map((row, rIdx) => (
                          <tr key={rIdx} className="hover:bg-white/[0.03]">
                            {row.map((cell, cIdx) =>
                              cIdx === 0 ? (
                                <th
                                  key={cIdx}
                                  scope="row"
                                  className="px-6 py-4 font-semibold text-white"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={cIdx}
                                  className="px-6 py-4 leading-[1.65] text-lavender/90"
                                >
                                  {cell}
                                </td>
                              )
                            )}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {zone.structures.footer && (
                  <p className="max-w-3xl text-[14.5px] leading-[1.7] text-lavender/85">
                    {zone.structures.footer}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 03B. VISUAL ENVIRONMENT & WORKSPACE GALLERY STRIP */}
      <section className="border-b border-border-soft bg-white py-14 lg:py-16">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
            <FormationReveal className="lg:col-span-7">
              <figure className="group relative h-full min-h-[260px] overflow-hidden rounded-[24px] border border-border-soft bg-plum-deep shadow-[0_14px_38px_rgba(25,5,31,0.08)] sm:min-h-[320px]">
                <Image
                  src={visuals.featurePrimaryImage}
                  alt={`${zone.shortName} — ${visuals.featurePrimaryTitle}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#19051F]/88 via-[#19051F]/30 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    {zone.shortName} Ecosystem
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-semibold leading-snug text-white sm:text-[23px]">
                    {visuals.featurePrimaryTitle}
                  </h3>
                  <p className="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-lavender/90">
                    {visuals.featurePrimaryCaption}
                  </p>
                </figcaption>
              </figure>
            </FormationReveal>

            <FormationReveal delay={0.08} className="lg:col-span-5">
              <figure className="group relative h-full min-h-[260px] overflow-hidden rounded-[24px] border border-border-soft bg-plum-deep shadow-[0_14px_38px_rgba(25,5,31,0.08)] sm:min-h-[320px]">
                <Image
                  src={visuals.featureSecondaryImage}
                  alt={`${zone.shortName} — ${visuals.featureSecondaryTitle}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#19051F]/88 via-[#19051F]/30 to-transparent"
                />
                <figcaption className="absolute inset-x-0 bottom-0 p-6 sm:p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    Infrastructure & Offices
                  </span>
                  <h3 className="mt-1.5 text-[20px] font-semibold leading-snug text-white sm:text-[22px]">
                    {visuals.featureSecondaryTitle}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-lavender/90">
                    {visuals.featureSecondaryCaption}
                  </p>
                </figcaption>
              </figure>
            </FormationReveal>
          </div>
        </div>
      </section>

      {/* 04. SPECIALIZED ZONES (OPTIONAL — e.g. RAKEZ) */}
      {zone.specializedZones && (
        <section className="border-b border-border-soft bg-white py-20 lg:py-24">
          <div className="rma-container flex flex-col gap-8">
            <FormationReveal className="max-w-3xl space-y-2">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {zone.specializedZones.eyebrow ?? "Purpose-Built Areas"}
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                {zone.specializedZones.title}
              </h2>
              {zone.specializedZones.intro && (
                <p className="text-[15px] leading-[1.7] text-body">
                  {zone.specializedZones.intro}
                </p>
              )}
            </FormationReveal>

            <FormationReveal>
              <div className="overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-[0_12px_36px_rgba(25,5,31,0.05)]">
                <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-plum text-white">
                      {zone.specializedZones.table.headers.map((h) => (
                        <th key={h} scope="col" className="px-6 py-4 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft">
                    {zone.specializedZones.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-surface-warm/50">
                        {row.map((cell, cIdx) =>
                          cIdx === 0 ? (
                            <th
                              key={cIdx}
                              scope="row"
                              className="px-6 py-4 font-semibold text-plum"
                            >
                              {cell}
                            </th>
                          ) : (
                            <td key={cIdx} className="px-6 py-4 text-body">
                              {cell}
                            </td>
                          )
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

      {/* 05. APPROVED ACTIVITIES (OPTIONAL) */}
      {zone.activities && (
        <section className="border-b border-border-soft bg-surface-warm py-20 lg:py-24">
          <div className="rma-container flex flex-col gap-8">
            <FormationReveal className="max-w-3xl space-y-2.5">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {zone.activities.eyebrow ?? "Permitted Sectors"}
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                {zone.activities.title}
              </h2>
              {zone.activities.intro && (
                <p className="text-[15px] leading-[1.7] text-body">
                  {zone.activities.intro}
                </p>
              )}
            </FormationReveal>

            {zone.activities.items && zone.activities.items.length > 0 && (
              <FormationReveal>
                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {zone.activities.items.map((item) => {
                    const cIdx = item.indexOf(":");
                    const hasLabel = cIdx > 0 && cIdx < 50;
                    return (
                      <li
                        key={item}
                        className="flex items-start gap-3 rounded-[18px] border border-border-soft bg-white p-5 text-[14px] leading-[1.65] text-ink shadow-[0_3px_14px_rgba(25,5,31,0.03)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                          aria-hidden="true"
                        />
                        <span>
                          {hasLabel ? (
                            <>
                              <strong className="font-semibold text-plum">
                                {item.slice(0, cIdx)}:
                              </strong>
                              {item.slice(cIdx + 1)}
                            </>
                          ) : (
                            item
                          )}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </FormationReveal>
            )}

            {zone.activities.table && (
              <FormationReveal>
                <div className="overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-[0_12px_36px_rgba(25,5,31,0.05)]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                    <thead>
                      <tr className="bg-plum text-white">
                        {zone.activities.table.headers.map((h) => (
                          <th key={h} scope="col" className="px-6 py-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-soft">
                      {zone.activities.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-surface-warm/50">
                          {row.map((cell, cIdx) =>
                            cIdx === 0 ? (
                              <th
                                key={cIdx}
                                scope="row"
                                className="px-6 py-4 font-semibold text-plum"
                              >
                                {cell}
                              </th>
                            ) : (
                              <td key={cIdx} className="px-6 py-4 text-body">
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </FormationReveal>
            )}

            {zone.activities.footer && (
              <p className="max-w-3xl text-[14.5px] leading-[1.72] text-body">
                {zone.activities.footer}
              </p>
            )}
          </div>
        </section>
      )}

      {/* 06. PACKAGES & COSTS (OPTIONAL) */}
      {zone.packagesAndCosts && (
        <section className="border-b border-border-soft bg-white py-20 lg:py-24">
          <div className="rma-container flex flex-col gap-9">
            <FormationReveal className="max-w-3xl space-y-3">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                {zone.packagesAndCosts.eyebrow ?? "Costs & Packages"}
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                {zone.packagesAndCosts.title}
              </h2>
              {zone.packagesAndCosts.intro && (
                <p className="text-[15.5px] leading-[1.74] text-body">
                  {zone.packagesAndCosts.intro}
                </p>
              )}
              {zone.packagesAndCosts.paragraphs &&
                zone.packagesAndCosts.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-[15px] leading-[1.74] text-body"
                  >
                    {p}
                  </p>
                ))}
            </FormationReveal>

            {zone.packagesAndCosts.packages &&
              zone.packagesAndCosts.packages.length > 0 && (
                <FormationStagger
                  className={`grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 ${
                    zone.packagesAndCosts.packages.length === 4
                      ? "lg:grid-cols-4"
                      : zone.packagesAndCosts.packages.length === 2
                        ? "lg:grid-cols-2"
                        : "lg:grid-cols-3"
                  }`}
                >
                  {zone.packagesAndCosts.packages.map((pkg) => (
                    <FormationStaggerItem key={pkg.name} className="h-full">
                      <article
                        className={`flex h-full flex-col justify-between gap-6 rounded-[24px] border p-7 transition-all duration-300 hover:-translate-y-1 ${
                          pkg.featured
                            ? "border-gold/70 bg-plum text-white shadow-[0_22px_50px_rgba(25,5,31,0.2)]"
                            : "border-border-soft bg-surface-warm text-plum shadow-[0_6px_24px_rgba(25,5,31,0.04)] hover:border-gold/55"
                        }`}
                      >
                        <div>
                          <h3
                            className={`text-[20px] font-semibold leading-snug ${
                              pkg.featured ? "text-white" : "text-plum"
                            }`}
                          >
                            {pkg.name}
                          </h3>
                          {pkg.price && (
                            <p
                              className={`mt-3 text-[26px] font-semibold leading-tight tracking-[-0.025em] tabular-nums ${
                                pkg.featured ? "text-gold-soft" : "text-gold-dark"
                              }`}
                            >
                              {pkg.price}
                            </p>
                          )}
                          {pkg.description && (
                            <p
                              className={`mt-3 text-[14px] leading-[1.65] ${
                                pkg.featured ? "text-lavender/90" : "text-body"
                              }`}
                            >
                              {pkg.description}
                            </p>
                          )}
                          {pkg.features && pkg.features.length > 0 && (
                            <ul
                              className={`mt-5 space-y-2.5 border-t pt-5 ${
                                pkg.featured
                                  ? "border-white/15"
                                  : "border-border-soft"
                              }`}
                            >
                              {pkg.features.map((feat) => (
                                <li
                                  key={feat}
                                  className={`flex items-start gap-2 text-[13.5px] leading-[1.55] ${
                                    pkg.featured
                                      ? "text-lavender/95"
                                      : "text-ink"
                                  }`}
                                >
                                  <CheckCircle2
                                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                                      pkg.featured
                                        ? "text-gold-soft"
                                        : "text-gold-dark"
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>

                        <a
                          href="#consultation-section"
                          className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-semibold uppercase tracking-[0.1em] transition-all ${
                            pkg.featured
                              ? "bg-gradient-gold text-plum-deep hover:brightness-105"
                              : "bg-plum text-white hover:bg-plum-rich"
                          }`}
                        >
                          <span>Get Quote</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </article>
                    </FormationStaggerItem>
                  ))}
                </FormationStagger>
              )}

            {zone.packagesAndCosts.table && (
              <FormationReveal>
                <div className="overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-[0_12px_36px_rgba(25,5,31,0.05)]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                    <thead>
                      <tr className="bg-plum text-white">
                        {zone.packagesAndCosts.table.headers.map((h) => (
                          <th key={h} scope="col" className="px-6 py-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-soft">
                      {zone.packagesAndCosts.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-surface-warm/50">
                          {row.map((cell, cIdx) =>
                            cIdx === 0 ? (
                              <th
                                key={cIdx}
                                scope="row"
                                className="px-6 py-4 font-semibold text-plum"
                              >
                                {cell}
                              </th>
                            ) : (
                              <td
                                key={cIdx}
                                className="px-6 py-4 text-body tabular-nums"
                              >
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </FormationReveal>
            )}

            {zone.packagesAndCosts.notes &&
              zone.packagesAndCosts.notes.length > 0 && (
                <div className="max-w-3xl space-y-2 text-[14px] leading-[1.7] text-body">
                  {zone.packagesAndCosts.notes.map((n, idx) => (
                    <p key={idx}>{n}</p>
                  ))}
                </div>
              )}
          </div>
        </section>
      )}

      {/* 07. EXTRA ZONE-SPECIFIC SECTIONS (FACILITIES, COMPLIANCE, TAX, REGULATORY UPDATES) */}
      {zone.extraSections &&
        zone.extraSections.length > 0 &&
        zone.extraSections.map((sec, idx) => (
          <section
            key={sec.title}
            className={`border-b border-border-soft py-20 lg:py-24 ${
              idx % 2 === 0 ? "bg-surface-warm" : "bg-white"
            }`}
          >
            <div className="rma-container flex flex-col gap-8">
              <FormationReveal className="max-w-3xl space-y-3">
                {sec.eyebrow && (
                  <span className="block text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {sec.eyebrow}
                  </span>
                )}
                <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                  {sec.title}
                </h2>
                {sec.paragraphs &&
                  sec.paragraphs.map((p, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[15.5px] leading-[1.76] text-body"
                    >
                      {p}
                    </p>
                  ))}
              </FormationReveal>

              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                  {sec.bullets.map((b) => (
                    <li
                      key={b}
                      className="flex items-start gap-3 rounded-[18px] border border-border-soft bg-white p-5 text-[14px] leading-[1.65] text-ink shadow-[0_3px_14px_rgba(25,5,31,0.03)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.subBlocks && sec.subBlocks.length > 0 && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {sec.subBlocks.map((sb) => (
                    <article
                      key={sb.title}
                      className="flex h-full flex-col gap-2.5 rounded-[20px] border border-border-soft bg-white p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)]"
                    >
                      <h3 className="text-[18px] font-semibold text-plum">
                        {sb.title}
                      </h3>
                      <p className="text-[14.5px] leading-[1.7] text-body">
                        {sb.body}
                      </p>
                    </article>
                  ))}
                </div>
              )}

              {sec.table && (
                <div className="overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-[0_12px_36px_rgba(25,5,31,0.05)]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[14px]">
                    <thead>
                      <tr className="bg-plum text-white">
                        {sec.table.headers.map((h) => (
                          <th key={h} scope="col" className="px-6 py-4 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-soft">
                      {sec.table.rows.map((row, rIdx) => (
                        <tr key={rIdx} className="hover:bg-surface-warm/50">
                          {row.map((cell, cIdx) =>
                            cIdx === 0 ? (
                              <th
                                key={cIdx}
                                scope="row"
                                className="px-6 py-4 font-semibold text-plum"
                              >
                                {cell}
                              </th>
                            ) : (
                              <td key={cIdx} className="px-6 py-4 text-body">
                                {cell}
                              </td>
                            )
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {sec.footer && (
                <p className="max-w-3xl text-[14.5px] leading-[1.72] text-body">
                  {sec.footer}
                </p>
              )}
            </div>
          </section>
        ))}

      {/* 08. STEP-BY-STEP PROCESS + DOCUMENTS + WHY RICHMAN */}
      {(zone.steps || zone.documents || zone.whyRichMan) && (
        <section id="freezone-steps" className="bg-white py-20 lg:py-24">
          <div className="rma-container">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {zone.steps && zone.steps.items.length > 0 && (
                <div className="lg:col-span-7">
                  <FormationReveal>
                    <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Step-by-Step Roadmap
                    </span>
                    <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                      {zone.steps.title}
                    </h2>
                    {zone.steps.intro && (
                      <p className="mt-2.5 max-w-xl text-[15px] leading-[1.68] text-body">
                        {zone.steps.intro}
                      </p>
                    )}
                  </FormationReveal>

                  <FormationStagger className="relative mt-10 flex flex-col">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-5 bottom-8 left-[21px] w-px bg-gradient-to-b from-gold via-gold/45 to-border-soft"
                    />

                    {zone.steps.items.map((st, idx) => (
                      <FormationStaggerItem
                        key={`${st.step}-${st.title}`}
                        className="group relative flex gap-5 pb-7 last:pb-0 sm:gap-6"
                      >
                        <div className="relative z-10 flex h-[43px] w-[43px] shrink-0 items-center justify-center rounded-full border-2 border-gold/60 bg-white text-[13px] font-semibold text-plum tabular-nums transition-all duration-300 group-hover:border-plum group-hover:bg-plum group-hover:text-gold-soft">
                          {st.step}
                        </div>
                        <div className="-mt-1 flex-1 rounded-[18px] border border-transparent px-4 py-3 transition-all duration-300 group-hover:border-border-soft group-hover:bg-surface-warm/80">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                            Step {idx + 1} of {zone.steps!.items.length}
                          </span>
                          <h3 className="mt-1 text-[18px] font-semibold leading-snug text-plum">
                            {st.title}
                          </h3>
                          {st.description && (
                            <p className="mt-1.5 text-[14.5px] leading-[1.65] text-body">
                              {st.description}
                            </p>
                          )}
                        </div>
                      </FormationStaggerItem>
                    ))}
                  </FormationStagger>

                  {zone.steps.footer && (
                    <p className="mt-6 text-[14.5px] leading-[1.7] text-body">
                      {zone.steps.footer}
                    </p>
                  )}
                </div>
              )}

              <div
                className={`flex flex-col gap-6 ${
                  zone.steps?.items.length
                    ? "lg:sticky lg:top-28 lg:col-span-5"
                    : "lg:col-span-12 lg:grid lg:grid-cols-2"
                }`}
              >
                {zone.documents && (
                  <FormationReveal>
                    <div className="rounded-[24px] border border-border-soft bg-surface-warm p-6 sm:p-8">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-plum text-gold-soft">
                          <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                            Required Paperwork
                          </span>
                          <h2 className="text-[20px] font-semibold leading-tight text-plum">
                            {zone.documents.title}
                          </h2>
                        </div>
                      </div>

                      {zone.documents.intro && (
                        <p className="mt-4 text-[14px] leading-[1.65] text-body">
                          {zone.documents.intro}
                        </p>
                      )}

                      {zone.documents.items && zone.documents.items.length > 0 && (
                        <ul className="mt-5 divide-y divide-border-soft">
                          {zone.documents.items.map((doc) => (
                            <li
                              key={doc}
                              className="flex items-start gap-3 py-3 text-[14px] leading-[1.58] text-ink first:pt-0 last:pb-0"
                            >
                              <span className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-dark">
                                <Check
                                  className="h-3 w-3"
                                  strokeWidth={3}
                                  aria-hidden="true"
                                />
                              </span>
                              <span>{doc}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {zone.documents.groups &&
                        zone.documents.groups.length > 0 && (
                          <div className="mt-5 space-y-6">
                            {zone.documents.groups.map((grp) => (
                              <div key={grp.heading}>
                                <h3 className="text-[14px] font-semibold uppercase tracking-[0.12em] text-gold-dark">
                                  {grp.heading}
                                </h3>
                                <ul className="mt-3 divide-y divide-border-soft border-t border-border-soft">
                                  {grp.items.map((doc) => (
                                    <li
                                      key={doc}
                                      className="flex items-start gap-2.5 py-2.5 text-[13.5px] leading-[1.55] text-ink"
                                    >
                                      <Check
                                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-dark"
                                        strokeWidth={2.8}
                                        aria-hidden="true"
                                      />
                                      <span>{doc}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}

                      {zone.documents.footer && (
                        <p className="mt-4 border-t border-border-soft pt-4 text-[13.5px] leading-[1.6] text-body">
                          {zone.documents.footer}
                        </p>
                      )}
                    </div>
                  </FormationReveal>
                )}

                {zone.whyRichMan && (
                  <FormationReveal delay={0.08}>
                    <div className="overflow-hidden rounded-[24px] border border-plum-rich bg-plum text-white shadow-[0_18px_45px_rgba(25,5,31,0.16)]">
                      <div className="relative aspect-[16/8.5] w-full overflow-hidden">
                        <Image
                          src={visuals.advisoryImage}
                          alt={`RichMan Associate business setup advisory for ${zone.shortName}`}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          className="object-cover object-center"
                        />
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-plum via-plum/45 to-transparent"
                        />
                      </div>

                      <div className="p-6 pt-3 sm:p-7 sm:pt-4">
                        <div className="flex items-center gap-2.5">
                          <ShieldCheck
                            className="h-4.5 w-4.5 text-gold-soft"
                            aria-hidden="true"
                          />
                          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                            RichMan Associate Support
                          </span>
                        </div>
                        <h3 className="mt-2 text-[20px] font-semibold leading-snug text-white">
                          {zone.whyRichMan.title}
                        </h3>

                        {zone.whyRichMan.paragraphs &&
                          zone.whyRichMan.paragraphs.length > 0 && (
                            <div className="mt-4 space-y-3 text-[14px] leading-[1.68] text-lavender/90">
                              {zone.whyRichMan.paragraphs.map((p, idx) => (
                                <p key={idx}>{p}</p>
                              ))}
                            </div>
                          )}

                        {zone.whyRichMan.points &&
                          zone.whyRichMan.points.length > 0 && (
                            <div className="mt-5 space-y-4">
                              {zone.whyRichMan.points.map((pt) => (
                                <div
                                  key={pt.title}
                                  className="border-l-2 border-gold/60 pl-4"
                                >
                                  <p className="text-[14.5px] font-semibold text-gold-soft">
                                    {pt.title}
                                  </p>
                                  {pt.description && (
                                    <p className="mt-0.5 text-[13.5px] leading-[1.6] text-lavender/90">
                                      {pt.description}
                                    </p>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}

                        {zone.whyRichMan.servicesList &&
                          zone.whyRichMan.servicesList.length > 0 && (
                            <ul className="mt-5 space-y-2 border-t border-white/15 pt-4">
                              {zone.whyRichMan.servicesList.map((s) => (
                                <li
                                  key={s}
                                  className="flex items-start gap-2 text-[13.5px] leading-[1.55] text-white/90"
                                >
                                  <CheckCircle2
                                    className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                                    aria-hidden="true"
                                  />
                                  <span>{s}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                      </div>
                    </div>
                  </FormationReveal>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 09. OPTIONAL CONCLUSION BAND */}
      {zone.conclusion && (
        <section className="border-t border-border-soft bg-surface-warm py-16">
          <FormationReveal className="rma-container max-w-4xl space-y-3 text-center">
            <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
              Summary
            </span>
            <h2 className="text-[26px] font-semibold text-plum sm:text-[32px]">
              {zone.conclusion.title}
            </h2>
            {zone.conclusion.paragraphs.map((p, idx) => (
              <p
                key={idx}
                className="text-[15.5px] leading-[1.76] text-body"
              >
                {p}
              </p>
            ))}
          </FormationReveal>
        </section>
      )}

      {/* 10. WARM CREAM WATERMARK FAQS */}
      {zone.faqs.length > 0 && (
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
                {zone.shortName} — Frequently Asked Questions
              </h2>
            </div>

            <div className="border-t border-plum/10">
              {zone.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  name={`fz-faq-${zone.slug}`}
                  open={idx === 0}
                  className="rma-details group border-b border-plum/10 py-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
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

      {/* 11. CONSULTATION & OTHER UAE FREE ZONES DIRECTORY */}
      <section
        id="consultation-section"
        className="border-t border-border-soft bg-surface-warm py-20 lg:py-24"
      >
        <div className="rma-container flex flex-col gap-16">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <FormationReveal className="flex flex-col gap-6 lg:col-span-5">
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Explore Other UAE Free Zones
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[34px]">
                  Compare UAE Free Zone Authorities
                </h2>
                <Link
                  href="/company-formation/freezone"
                  className="mt-3 inline-flex items-center gap-2 text-[14px] font-semibold text-gold-dark hover:text-plum"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Freezone Company Formation</span>
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {otherZones.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={rel.path}
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-border-soft bg-white px-4 py-3.5 shadow-[0_2px_10px_rgba(25,5,31,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-surface-warm text-gold-dark transition-colors group-hover:bg-plum group-hover:text-gold-soft">
                        <Building2 className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="flex flex-col">
                        <span className="text-[14px] font-semibold text-plum group-hover:text-gold-dark">
                          {rel.shortName}
                        </span>
                        <span className="text-[11.5px] text-body">
                          {rel.emirate}
                        </span>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-plum/45 transition-transform group-hover:translate-x-0.5 group-hover:text-gold-dark"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm
                defaultService="Freezone Company Formation"
                heading={
                  zone.whyRichMan?.ctaHeading ??
                  `Enquire About ${zone.shortName} Setup`
                }
                subtitle={
                  zone.whyRichMan?.ctaText ??
                  `Speak with our Dubai business setup advisors for a tailored ${zone.shortName} quote, activity matching, and timeline.`
                }
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
