import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CheckCircle2,
  Landmark,
  Layers,
  MessageSquare,
  Phone,
  Plus,
  ShieldCheck,
  Store,
  type LucideIcon,
} from "lucide-react";
import { getServicesByPaths, type ServiceData } from "@/data/services";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import {
  LicenseChecklistCard,
  LicenseFilingTimeline,
} from "@/components/licenses/LicenseInteractiveStages";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

interface LicenseServiceViewProps {
  service: ServiceData;
  defaultConsultationOption: string;
}

const LICENSE_ICONS: LucideIcon[] = [BadgeCheck, Store, ShieldCheck, Landmark];

const LICENSE_HERO_IMAGES: Record<string, string> = {
  professional: PAGE_IMAGES.licenseProfessionalHero,
  commercial: PAGE_IMAGES.licenseCommercialHero,
  industrial: PAGE_IMAGES.licenseIndustrialHero,
  ecommerce: PAGE_IMAGES.licenseEcommerceHero,
  "general-trading": PAGE_IMAGES.licenseGeneralTradingHero,
  consultancy: PAGE_IMAGES.licenseConsultancyHero,
  "crypto-trading": PAGE_IMAGES.licenseCryptoHero,
};

const LICENSE_DOSSIER_PHOTOS: Record<string, string> = {
  professional: PAGE_IMAGES.licenseProfessionalCard,
  commercial: PAGE_IMAGES.licenseCommercialCard,
  industrial: PAGE_IMAGES.licenseIndustrialCard,
  ecommerce: PAGE_IMAGES.licenseEcommerceCard,
  "general-trading": PAGE_IMAGES.licenseGeneralTradingCard,
  consultancy: PAGE_IMAGES.licenseConsultancyCard,
  "crypto-trading": PAGE_IMAGES.licenseCryptoCard,
};

const LICENSE_META_SPECS: Record<
  string,
  { authorities: string; ownership: string; timeline: string; renewal: string }
> = {
  professional: {
    authorities: "Dubai DET & 65+ UAE Free Zones",
    ownership: "100% Foreign Ownership",
    timeline: "3–5 Business Days",
    renewal: "Annual Renewal",
  },
  commercial: {
    authorities: "Dubai DET · DMCC · IFZA · JAFZA",
    ownership: "100% Foreign Ownership",
    timeline: "3–5 Business Days",
    renewal: "Annual Renewal",
  },
  industrial: {
    authorities: "DET · Ministry of Industry · Municipality",
    ownership: "Up to 100% (Activity Dependent)",
    timeline: "7–14 Business Days",
    renewal: "Annual + Facility Inspection",
  },
  ecommerce: {
    authorities: "DET · Dubai CommerCity · IFZA",
    ownership: "100% Foreign Ownership",
    timeline: "2–4 Business Days",
    renewal: "Annual Digital Renewal",
  },
  "general-trading": {
    authorities: "Dubai DET · DMCC · Meydan · IFZA",
    ownership: "100% Foreign Ownership",
    timeline: "4–7 Business Days",
    renewal: "Annual Renewal",
  },
  consultancy: {
    authorities: "Dubai DET · DIFC · UAE Free Zones",
    ownership: "100% Foreign Ownership",
    timeline: "3–5 Business Days",
    renewal: "Annual Renewal",
  },
  "crypto-trading": {
    authorities: "DMCC Crypto Centre · VARA · ADGM",
    ownership: "100% (Regulated Approval)",
    timeline: "Authority-Scoped Review",
    renewal: "Annual Regulatory Audit",
  },
};

function splitTitleAccent(title: string) {
  const parts = title.split(" in ");
  if (parts.length === 2) {
    return { prefix: `${parts[0]} in `, accent: parts[1] };
  }
  const words = title.split(" ");
  return {
    prefix: `${words.slice(0, -1).join(" ")} `,
    accent: words[words.length - 1] ?? "",
  };
}

export function LicenseServiceView({
  service,
  defaultConsultationOption,
}: LicenseServiceViewProps) {
  const related = getServicesByPaths(service.relatedPaths);
  const heroBg =
    LICENSE_HERO_IMAGES[service.slug] ?? PAGE_IMAGES.businessLicensesHubHero;
  const dossierPhoto =
    LICENSE_DOSSIER_PHOTOS[service.slug] ?? PAGE_IMAGES.businessLicensesDeskCard;
  const specs = LICENSE_META_SPECS[service.slug] ?? {
    authorities: "Dubai DET & 65+ Free Zones",
    ownership: "Up to 100% Foreign Equity",
    timeline: "3–5 Business Days",
    renewal: "Annual Renewal",
  };
  const { prefix, accent } = splitTitleAccent(service.title);

  const heroStats =
    service.heroStats && service.heroStats.length > 0
      ? service.heroStats
      : [
        {
          label: "Issuing Authorities",
          value: specs.authorities.split("·")[0].trim(),
        },
        {
          label: "Foreign Ownership",
          value: specs.ownership.replace(" Foreign Ownership", ""),
        },
        { label: "Typical Timeline", value: specs.timeline },
        {
          label: "Filing Stages",
          value: `${service.processSteps.length} Guided Steps`,
        },
      ];

  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      {/* 01. CENTERED FULL-BLEED IMAGE HERO */}
      <CenteredPageHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: service.categoryLabel, href: service.categoryHref },
          { label: service.title },
        ]}
        eyebrow={service.eyebrow}
        titlePrefix={prefix}
        titleAccent={accent}
        subtitle={service.subtitle}
        backgroundImage={heroBg}
        backgroundAlt={service.title}
        primaryCta={{
          label: service.primaryCtaLabel ?? "Apply for This License",
          href: "#consultation-section",
        }}
        secondaryCta={{
          label: "Interactive Filing Roadmap",
          href: "#license-steps",
        }}
        stats={heroStats}
      />

      {/* 02. EDITORIAL REGULATORY BRIEF + STICKY OFFICIAL PERMIT DOSSIER (CRISP WHITE CANVAS) */}
      <section className="border-b border-border-soft bg-white py-20 lg:py-24">
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left 7 Cols: Editorial Scope Narrative + Architectural Hairline Advantage Grid */}
            <div className="flex flex-col gap-10 lg:col-span-7">
              <FormationReveal className="flex flex-col gap-5">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Regulatory Scope &amp; Framework
                </span>
                <h2 className="text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[38px]">
                  {service.overviewTitle}
                </h2>

                <div className="space-y-4">
                  {service.overviewParagraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className={
                        idx === 0
                          ? "border-l-2 border-gold pl-5 text-[16.5px] font-medium leading-[1.72] text-plum/95 sm:text-[17.5px]"
                          : "text-[15.5px] leading-[1.78] text-body"
                      }
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {service.overviewSubsections &&
                  service.overviewSubsections.length > 0 && (
                    <div className="mt-3 space-y-5 border-t border-border-soft pt-6">
                      {service.overviewSubsections.map((sub) => (
                        <div key={sub.title} className="space-y-2.5">
                          <h3 className="text-[22px] font-semibold leading-snug tracking-[-0.02em] text-plum sm:text-[25px]">
                            {sub.title}
                          </h3>
                          <p className="text-[15.5px] leading-[1.78] text-body">
                            {sub.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}

                {service.disclaimer && (
                  <div className="mt-1 flex items-start gap-3.5 rounded-2xl border border-gold/45 bg-[#FBF6EA] p-5 text-[13.5px] leading-[1.68] text-ink">
                    <AlertTriangle
                      className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
                      aria-hidden="true"
                    />
                    <p>{service.disclaimer}</p>
                  </div>
                )}
              </FormationReveal>

              {/* Architectural Hairline Advantage Matrix (Zero Pastel Boxes!) */}
              <div className="border-t border-border-soft pt-8">
                {(service.highlightsTitle || service.highlightsIntro) && (
                  <FormationReveal className="mb-8 flex flex-col gap-2">
                    {service.highlightsTitle && (
                      <h3 className="text-balance text-[24px] font-semibold leading-[1.18] tracking-[-0.02em] text-plum sm:text-[28px]">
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

                <FormationStagger className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2">
                  {service.highlights.map((h, idx) => {
                    const Icon = LICENSE_ICONS[idx % LICENSE_ICONS.length];
                    return (
                      <FormationStaggerItem key={h.title}>
                        <article className="group flex flex-col gap-3">
                          <div className="flex items-center justify-between">
                            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-plum/12 bg-[#FAF7F2] text-plum transition-colors duration-300 group-hover:border-plum group-hover:bg-plum group-hover:text-gold-soft">
                              <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                            </span>
                            <span className="text-[12px] font-semibold text-gold-dark tabular-nums">
                              0{idx + 1}
                            </span>
                          </div>
                          <h3 className="text-[17.5px] font-semibold leading-snug text-plum">
                            {h.title}
                          </h3>
                          {h.description && (
                            <p className="text-[14px] leading-[1.68] text-body">
                              {h.description}
                            </p>
                          )}
                        </article>
                      </FormationStaggerItem>
                    );
                  })}
                </FormationStagger>

                {service.highlightsFooterParagraphs &&
                  service.highlightsFooterParagraphs.length > 0 && (
                    <div className="mt-8 space-y-3.5 border-t border-border-soft pt-6 text-[15px] leading-[1.75] text-body">
                      {service.highlightsFooterParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  )}
              </div>
            </div>

            {/* Right 5 Cols: Sticky Official Permit Summary Dossier */}
            <FormationReveal
              delay={0.1}
              className="lg:sticky lg:top-28 lg:col-span-5"
            >
              <aside className="bg-gradient-plum-section overflow-hidden rounded-[26px] border border-plum-rich text-white shadow-[0_24px_60px_rgba(32,8,46,0.22)]">
                {/* Top Full-Bleed Photograph Header */}
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={dossierPhoto}
                    alt={service.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33] via-[#240A33]/55 to-transparent"
                  />
                  <div className="absolute inset-x-6 bottom-4">
                    <span className="inline-flex rounded-full border border-gold/40 bg-[#260B36]/80 px-3 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft backdrop-blur-md">
                      Official Permit Dossier
                    </span>
                  </div>
                </div>

                {/* Dossier Specifications Table */}
                <div className="flex flex-col gap-6 p-7">
                  <div>
                    <h3 className="text-[22px] font-semibold leading-snug text-white">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-lavender/85">
                      Pre-verified activity codes structured for smooth UAE
                      corporate banking and multi-year renewals.
                    </p>
                  </div>

                  <dl className="divide-y divide-white/10 border-y border-white/10 text-[13.5px]">
                    <div className="flex items-start justify-between gap-4 py-3.5">
                      <dt className="text-lavender/75">Issuing Authorities</dt>
                      <dd className="text-right font-semibold text-white">
                        {specs.authorities}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 py-3.5">
                      <dt className="text-lavender/75">Foreign Ownership</dt>
                      <dd className="text-right font-semibold text-gold-soft">
                        {specs.ownership}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 py-3.5">
                      <dt className="text-lavender/75">Typical Issuance</dt>
                      <dd className="text-right font-semibold text-white">
                        {specs.timeline}
                      </dd>
                    </div>
                    <div className="flex items-start justify-between gap-4 py-3.5">
                      <dt className="text-lavender/75">Compliance Cycle</dt>
                      <dd className="text-right font-semibold text-white">
                        {specs.renewal}
                      </dd>
                    </div>
                    {service.costRangeLabel && (
                      <div className="flex items-start justify-between gap-4 py-3.5">
                        <dt className="text-lavender/75">Estimated Cost</dt>
                        <dd className="text-right font-semibold text-gold-soft">
                          {service.costRangeLabel}
                        </dd>
                      </div>
                    )}
                  </dl>

                  <a
                    href="#consultation-section"
                    className="bg-gradient-gold group inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-[14.5px] font-semibold text-plum-deep shadow-[0_12px_28px_rgba(0,0,0,0.35)] transition-all hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span>Start Permit Application</span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </aside>
            </FormationReveal>
          </div>
        </div>
      </section>

      {/* 03. ELIGIBLE PROFILES & PERMITTED ACTIVITIES (CLEAN 3-COLUMN HOME-SYNCED CARDS) */}
      <section className="bg-surface-warm py-20 lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                Permitted Activity Profiles
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[36px]">
                {service.whoIsItForTitle}
              </h2>
              {service.whoIsItForIntro && (
                <p className="mt-2.5 text-[15px] leading-[1.68] text-body">
                  {service.whoIsItForIntro}
                </p>
              )}
            </div>
            <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E7D8B9] bg-[#FBF6EA] px-4 py-2 text-[12.5px] font-semibold text-gold-dark">
              <CheckCircle2
                className="h-4 w-4 text-gold-dark"
                aria-hidden="true"
              />
              <span>{service.whoIsItFor.length} Qualifying Activity Tracks</span>
            </span>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {service.whoIsItFor.map((item, idx) => {
              const colonIdx = item.indexOf(":");
              const hasSplit = colonIdx > 0 && colonIdx < 50;
              const itemTitle = hasSplit ? item.slice(0, colonIdx).trim() : null;
              const itemBody = hasSplit ? item.slice(colonIdx + 1).trim() : item;
              return (
                <FormationStaggerItem key={item} className="h-full">
                  <article className="group flex h-full flex-col justify-between gap-5 rounded-[22px] border border-border-soft bg-white p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-[0_18px_38px_rgba(25,5,31,0.08)]">
                    <div className="flex flex-col gap-4">
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] ${idx % 2 === 0
                            ? "border-[#E2D2EC] bg-[#F4ECF8] text-plum"
                            : "border-[#E9D5A7] bg-[#FBF3E0] text-gold-dark"
                            }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Eligible Track</span>
                        </span>
                        <span className="text-[12px] font-semibold text-gold-dark tabular-nums">
                          0{idx + 1}
                        </span>
                      </div>

                      {itemTitle ? (
                        <div className="space-y-2">
                          <h3 className="text-[18px] font-semibold leading-snug text-plum">
                            {itemTitle}
                          </h3>
                          <p className="text-[14px] leading-[1.66] text-body">
                            {itemBody}
                          </p>
                        </div>
                      ) : (
                        <p className="text-[16px] font-semibold leading-[1.52] text-plum">
                          {itemBody}
                        </p>
                      )}
                    </div>

                    <span
                      aria-hidden="true"
                      className="h-[2px] w-10 rounded-full bg-gold/40 transition-all duration-300 group-hover:w-20 group-hover:bg-gold"
                    />
                  </article>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>

          {service.whoIsItForFooter && (
            <FormationReveal>
              <p className="max-w-3xl text-[15px] leading-[1.72] text-body">
                {service.whoIsItForFooter}
              </p>
            </FormationReveal>
          )}

          {/* Optional License Cost Overview Strip */}
          {service.costSection && (
            <FormationReveal>
              <div className="flex flex-col justify-between gap-6 rounded-[24px] border border-[#E7DCC4] bg-[linear-gradient(95deg,#FFFFFF_0%,#FBF7EE_55%,#F4EBD7_100%)] p-7 shadow-[0_6px_26px_rgba(25,5,31,0.04)] sm:p-9 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-2">
                  <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    {service.costSection.eyebrow ?? "License Cost Overview"}
                  </span>
                  <h3 className="text-[24px] font-semibold leading-snug tracking-[-0.02em] text-plum sm:text-[28px]">
                    {service.costSection.title}
                  </h3>
                  {service.costSection.intro && (
                    <p className="text-[15px] leading-[1.7] text-body">
                      {service.costSection.intro}
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 flex-col items-start gap-3 lg:items-end">
                  {service.costRangeLabel && (
                    <span className="text-[24px] font-semibold leading-none tracking-[-0.025em] text-plum tabular-nums sm:text-[28px]">
                      {service.costRangeLabel}
                    </span>
                  )}
                  <a
                    href="#consultation-section"
                    className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-plum px-6 py-2.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
                  >
                    <span>{service.primaryCtaLabel ?? "Get A Free Quote"}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-gold-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </FormationReveal>
          )}
        </div>
      </section>

      {/* 03B. OPTIONAL LICENSE TYPES / CATEGORIES SECTION */}
      {service.licenseTypesSection &&
        service.licenseTypesSection.items.length > 0 && (
          <section className="border-b border-border-soft bg-white py-20 lg:py-24">
            <div className="rma-container flex flex-col gap-10">
              <FormationReveal className="max-w-2xl">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  {service.licenseTypesSection.eyebrow ?? "License Categories"}
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[36px]">
                  {service.licenseTypesSection.title}
                </h2>
                {service.licenseTypesSection.subtitle && (
                  <p className="mt-2.5 text-[15px] leading-[1.68] text-body">
                    {service.licenseTypesSection.subtitle}
                  </p>
                )}
              </FormationReveal>

              <FormationStagger className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {service.licenseTypesSection.items.map((lic, idx) => (
                  <FormationStaggerItem key={lic.title} className="h-full">
                    <article className="group flex h-full flex-col justify-between gap-5 rounded-[22px] border border-border-soft bg-[#FAF8F4] p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white hover:shadow-[0_18px_38px_rgba(25,5,31,0.08)]">
                      <div className="flex flex-col gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-plum text-[12px] font-semibold text-gold-soft tabular-nums">
                          0{idx + 1}
                        </span>
                        <h3 className="text-[19px] font-semibold leading-snug text-plum">
                          {lic.title}
                        </h3>
                        <p className="text-[14px] leading-[1.68] text-body">
                          {lic.description}
                        </p>
                      </div>

                      {lic.ctaLabel && (
                        <div className="border-t border-border-soft pt-4">
                          <Link
                            href={lic.href}
                            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-plum transition-colors group-hover:text-gold-dark"
                          >
                            <span>{lic.ctaLabel}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 text-gold-dark transition-transform group-hover:translate-x-0.5"
                              aria-hidden="true"
                            />
                          </Link>
                        </div>
                      )}
                    </article>
                  </FormationStaggerItem>
                ))}
              </FormationStagger>
            </div>
          </section>
        )}

      {/* 03C. OPTIONAL EDITORIAL & STRUCTURED COMPARISON SECTIONS (THEME-SYNCED) */}
      {service.editorialSections &&
        service.editorialSections.length > 0 &&
        service.editorialSections.map((block, bIdx) => (
          <section
            key={block.title}
            className={`border-b border-border-soft py-20 lg:py-24 ${bIdx % 2 === 0 ? "bg-surface-warm" : "bg-white"
              }`}
          >
            <div className="rma-container flex flex-col gap-8">
              <FormationReveal className="max-w-3xl space-y-3">
                {block.eyebrow && (
                  <span className="block text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    {block.eyebrow}
                  </span>
                )}
                <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                  {block.title}
                </h2>
                {block.paragraphs && block.paragraphs.length > 0 && (
                  <div className="space-y-3.5 pt-1 text-[15.5px] leading-[1.76] text-body">
                    {block.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>
                )}
              </FormationReveal>

              {block.bullets && block.bullets.length > 0 && (
                <FormationReveal>
                  <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {block.bullets.map((bullet) => {
                      const cIdx = bullet.indexOf(":");
                      const hasLabel = cIdx > 0 && cIdx < 40;
                      return (
                        <li
                          key={bullet}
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
                                  {bullet.slice(0, cIdx)}:
                                </strong>
                                {bullet.slice(cIdx + 1)}
                              </>
                            ) : (
                              bullet
                            )}
                          </span>
                        </li>
                      );
                    })}
                  </ul>
                </FormationReveal>
              )}

              {block.subBlocks && block.subBlocks.length > 0 && (
                <FormationStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {block.subBlocks.map((sb) => (
                    <FormationStaggerItem key={sb.title} className="h-full">
                      <article className="flex h-full flex-col gap-2.5 rounded-[20px] border border-border-soft bg-white p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)]">
                        <h3 className="text-[18px] font-semibold text-plum">
                          {sb.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.7] text-body">
                          {sb.body}
                        </p>
                      </article>
                    </FormationStaggerItem>
                  ))}
                </FormationStagger>
              )}

              {block.table && (
                <FormationReveal>
                  <div className="overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-[0_12px_36px_rgba(25,5,31,0.05)]">
                    <table className="w-full min-w-[560px] border-collapse text-left text-[14px]">
                      <thead>
                        <tr className="bg-plum text-white">
                          {block.table.headers.map((header, hIdx) => (
                            <th
                              key={`${header}-${hIdx}`}
                              scope="col"
                              className={`px-6 py-4 font-semibold ${hIdx === 1
                                  ? "bg-plum-rich text-gold-soft"
                                  : "text-white/95"
                                }`}
                            >
                              {header}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-soft">
                        {block.table.rows.map((row, rIdx) => (
                          <tr
                            key={rIdx}
                            className="transition-colors hover:bg-surface-warm/60"
                          >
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
                                  className="px-6 py-4 leading-[1.6] text-body"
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

              {block.secondaryTables && block.secondaryTables.length > 0 && (
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  {block.secondaryTables.map((st) => (
                    <FormationReveal key={st.title}>
                      <div className="flex h-full flex-col gap-3">
                        <h3 className="text-[20px] font-semibold text-plum">
                          {st.title}
                        </h3>
                        <div className="overflow-x-auto rounded-[20px] border border-border-soft bg-white shadow-[0_8px_28px_rgba(25,5,31,0.04)]">
                          <table className="w-full border-collapse text-left text-[14px]">
                            <thead>
                              <tr className="bg-plum text-white">
                                {st.headers.map((h, idx) => (
                                  <th
                                    key={`${h}-${idx}`}
                                    scope="col"
                                    className="px-5 py-3.5 font-semibold"
                                  >
                                    {h}
                                  </th>
                                ))}
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border-soft">
                              {st.rows.map((row, rIdx) => (
                                <tr
                                  key={rIdx}
                                  className="transition-colors hover:bg-surface-warm/60"
                                >
                                  <th
                                    scope="row"
                                    className="px-5 py-3.5 font-medium text-plum"
                                  >
                                    {row[0]}
                                  </th>
                                  <td className="px-5 py-3.5 text-right font-semibold text-plum tabular-nums">
                                    {row[1]}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </FormationReveal>
                  ))}
                </div>
              )}

              {block.footerNote && (
                <p className="max-w-3xl text-[14.5px] leading-[1.7] text-body">
                  {block.footerNote}
                </p>
              )}

              {block.cta && (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-[20px] border border-[#E7DCC4] bg-[linear-gradient(95deg,#FFFFFF_0%,#FBF7EE_55%,#F4EBD7_100%)] px-6 py-5">
                  <p className="text-[18px] font-semibold text-plum">
                    {block.cta.heading}
                  </p>
                  <Link
                    href={block.cta.href}
                    className="group inline-flex min-h-[46px] items-center gap-2 rounded-full bg-plum px-6 py-2.5 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
                  >
                    <span>{block.cta.buttonLabel}</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-gold-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              )}
            </div>
          </section>
        ))}

      {/* 04. INTERACTIVE HORIZONTAL MILESTONE EXPLORER (SOLID MATTE PLUM — NO FLUTED GLASS!) */}
      <LicenseFilingTimeline
        title={service.processTitle}
        intro={service.processIntro}
        steps={service.processSteps}
      />

      {/* 05. INTERACTIVE DOCUMENT READINESS CHECKLIST + RICHMAN ASSURANCE RAIL (WHITE) */}
      <section className="border-b border-border-soft bg-white py-20 lg:py-24">
        <div className="rma-container">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            {/* Left 7 Cols: Interactive Toggable Document Readiness Checklist */}
            <FormationReveal className="lg:col-span-7">
              <div className="flex h-full flex-col gap-4">
                <LicenseChecklistCard
                  title={service.requirementsTitle}
                  requirements={service.requirements}
                />
                {service.requirementsFooterNote && (
                  <p className="rounded-2xl border border-border-soft bg-[#FAF8F4] px-5 py-3.5 text-[13.5px] font-medium text-plum">
                    {service.requirementsFooterNote}
                  </p>
                )}
              </div>
            </FormationReveal>

            {/* Right 5 Cols: Vertical Gold-Rail RichMan Licensing Guarantee */}
            <FormationReveal delay={0.1} className="lg:col-span-5">
              <div className="bg-gradient-plum-section flex h-full flex-col justify-between gap-7 rounded-[26px] border border-plum-rich p-7 text-white shadow-[0_22px_54px_rgba(32,8,46,0.2)] sm:p-9">
                <div>
                  <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-soft">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Why RichMan Associate</span>
                  </span>
                  <h2 className="mt-2.5 text-[23px] font-semibold leading-snug text-white sm:text-[26px]">
                    {service.whyRichManTitle}
                  </h2>

                  {service.whyRichManParagraphs &&
                    service.whyRichManParagraphs.length > 0 ? (
                    <div className="mt-6 space-y-4 text-[14.5px] leading-[1.72] text-lavender/90">
                      {service.whyRichManParagraphs.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>
                  ) : (
                    <div className="mt-7 space-y-6 border-l border-gold/35 pl-5">
                      {service.whyRichManPoints.map((pt) => (
                        <div key={pt.title} className="relative">
                          <span
                            aria-hidden="true"
                            className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-[#2A0D3C] bg-gold-soft"
                          />
                          <h3 className="text-[15.5px] font-semibold text-white">
                            {pt.title}
                          </h3>
                          <p className="mt-1 text-[13.5px] leading-[1.65] text-lavender/85">
                            {pt.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {service.whyRichManFooterBullets &&
                    service.whyRichManFooterBullets.length > 0 && (
                      <div className="mt-6 border-t border-white/12 pt-5">
                        <p className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                          Full Lifecycle Support
                        </p>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {service.whyRichManFooterBullets.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[12.5px] font-medium text-white"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                </div>

                <div className="border-t border-white/12 pt-5">
                  <a
                    href={service.whyRichManCta?.href ?? "#consultation-section"}
                    className="bg-gradient-gold inline-flex min-h-[46px] items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-plum-deep transition-all hover:-translate-y-0.5 hover:brightness-105"
                  >
                    <span>
                      {service.whyRichManCta?.buttonLabel ??
                        "Verify Activity Codes Now"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </FormationReveal>
          </div>
        </div>
      </section>

      {/* 06. SPLIT-SCREEN EDITORIAL FAQ (STICKY LEFT INTRO + INDIVIDUAL WHITE CARDS — ZERO WATERMARK!) */}
      {service.faqs.length > 0 && (
        <section className="bg-[#F7F4EE] py-20 lg:py-24">
          <div className="rma-container">
            <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Sticky Left 4 Cols */}
              <FormationReveal className="flex flex-col gap-5 lg:sticky lg:top-28 lg:col-span-4">
                <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Permit Questions Answered
                </span>
                <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[34px]">
                  {service.title} — FAQs
                </h2>
                <p className="text-[14.5px] leading-[1.7] text-body">
                  Straight answers on UAE licensing regulations, external
                  clearances, visa quotas, and annual renewal compliance.
                </p>

                <div className="mt-2 rounded-[20px] border border-plum/10 bg-white p-5 shadow-2xs">
                  <p className="text-[13.5px] font-semibold text-plum">
                    Have a specific activity code question?
                  </p>
                  <p className="mt-1 text-[13px] text-body">
                    Speak directly with a Dubai licensing specialist.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <a
                      href={COMPANY.phoneHref}
                      className="inline-flex items-center gap-1.5 rounded-full bg-plum px-4 py-2 text-[12.5px] font-semibold text-white transition-colors hover:bg-plum-rich"
                    >
                      <Phone
                        className="h-3.5 w-3.5 text-gold-soft"
                        aria-hidden="true"
                      />
                      <span>Call Desk</span>
                    </a>
                    <a
                      href={COMPANY.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-plum/15 bg-surface-warm px-4 py-2 text-[12.5px] font-semibold text-plum transition-colors hover:border-gold hover:text-gold-dark"
                    >
                      <MessageSquare
                        className="h-3.5 w-3.5 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </FormationReveal>

              {/* Right 8 Cols: Crisp Elevated White FAQ Cards */}
              <FormationReveal delay={0.08} className="flex flex-col gap-3.5 lg:col-span-8">
                {service.faqs.map((faq, idx) => (
                  <details
                    key={faq.question}
                    name={`license-faq-${service.slug}`}
                    open={idx === 0}
                    className="rma-details group rounded-[20px] border border-plum/10 bg-white px-6 py-5 shadow-[0_4px_16px_rgba(25,5,31,0.03)] transition-colors open:border-gold/65"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-5 [&::-webkit-details-marker]:hidden">
                      <span className="text-[16px] font-semibold leading-snug text-plum sm:text-[17px]">
                        {faq.question}
                      </span>
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-plum/12 bg-surface-warm text-gold-dark transition-all duration-300 group-open:rotate-45 group-open:border-plum group-open:bg-plum group-open:text-gold-soft">
                        <Plus className="h-4 w-4" aria-hidden="true" />
                      </span>
                    </summary>
                    <p className="mt-3.5 border-t border-plum/8 pt-3.5 pr-6 text-[14.5px] leading-[1.72] text-body">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </FormationReveal>
            </div>
          </div>
        </section>
      )}

      {/* 07. HORIZONTAL RELATED PERMITS STRIP + CONSULTATION STUDIO */}
      <section
        id="consultation-section"
        className="border-t border-border-soft bg-white py-20 lg:py-24"
      >
        <div className="rma-container flex flex-col gap-16">
          {/* Compact Related Permits Horizontal Row */}
          {related.length > 0 && (
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                    Explore Related Paths
                  </span>
                  <h2 className="mt-1 text-[24px] font-semibold tracking-[-0.02em] text-plum sm:text-[28px]">
                    Pair Your Permit With the Right UAE Structure
                  </h2>
                </div>
                <Link
                  href="/business-licenses"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold-dark transition-colors hover:text-plum"
                >
                  <span>View All 7 UAE Licenses</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <FormationStagger className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {related.map((rel) => (
                  <FormationStaggerItem key={rel.path}>
                    <Link
                      href={rel.path}
                      className="group flex h-full items-center justify-between gap-4 rounded-[20px] border border-border-soft bg-[#FAF8F4] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-plum hover:bg-plum hover:text-white hover:shadow-lg"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gold-dark shadow-2xs transition-colors group-hover:bg-gold group-hover:text-plum-deep">
                          {rel.variant === "formation" ? (
                            <Layers className="h-4.5 w-4.5" aria-hidden="true" />
                          ) : (
                            <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
                          )}
                        </span>
                        <div>
                          <p className="text-[15px] font-semibold text-plum transition-colors group-hover:text-white">
                            {rel.title}
                          </p>
                          <p className="text-[12px] text-body transition-colors group-hover:text-lavender/85">
                            {rel.categoryLabel}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-plum/40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-gold-soft"
                        aria-hidden="true"
                      />
                    </Link>
                  </FormationStaggerItem>
                ))}
              </FormationStagger>
            </div>
          )}

          {/* Framed Two-Column Consultation Studio */}
          <div className="grid grid-cols-1 items-start gap-10 rounded-[28px] border border-plum/10 bg-[#FAF6F0] p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
            <FormationReveal className="flex flex-col gap-4 lg:col-span-5">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                License Filing Desk
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[34px]">
                {service.consultationCopy?.heading ??
                  `Ready to Apply for Your ${service.title}?`}
              </h2>
              <p className="text-[15px] leading-[1.72] text-body">
                {service.consultationCopy?.subtitle ??
                  "Share your business activity, desired jurisdiction, and visa count. Our Dubai licensing advisors will prepare verified activity codes and an itemized government fee schedule within one business day."}
              </p>

              <div className="mt-2 space-y-2.5 border-t border-plum/10 pt-5 text-[13.5px] text-ink">
                <p className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>Exact DET &amp; Free Zone activity code verification</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>Transparent government &amp; advisory fee breakdown</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <span>Corporate banking &amp; visa quota alignment included</span>
                </p>
              </div>
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm
                defaultService={defaultConsultationOption}
                heading={`Apply for ${service.title}`}
                subtitle="Get verified activity codes and an itemized government & advisory fee quote."
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
