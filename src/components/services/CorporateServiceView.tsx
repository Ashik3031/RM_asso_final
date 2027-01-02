import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Building2,
  Calculator,
  Check,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Layers,
  Plus,
  Scale,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { getServicesByPaths, type ServiceData } from "@/data/services";
import { PAGE_IMAGES } from "@/data/page-images";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { AccountingMatrixTable } from "@/components/services/AccountingMatrixTable";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

interface CorporateServiceViewProps {
  service: ServiceData;
  defaultConsultationOption: string;
}

const DELIVERABLE_STYLES: { shade: string; icon: LucideIcon }[] = [
  { shade: "card-shade-plum", icon: BarChart3 },
  { shade: "card-shade-gold", icon: Scale },
  { shade: "card-shade-sage", icon: ShieldCheck },
  { shade: "card-shade-pearl", icon: BadgeCheck },
];

const CORPORATE_HERO_PHOTOS: Record<string, string> = {
  accounting: PAGE_IMAGES.accountingHero,
  bookkeeping: PAGE_IMAGES.bookkeepingHero,
  auditing: PAGE_IMAGES.auditingHero,
  "corporate-tax": PAGE_IMAGES.corporateTaxHero,
  "vat-registration": PAGE_IMAGES.vatRegistrationHero,
  "aml-compliance": PAGE_IMAGES.amlComplianceHero,
  "rak-innovation-city": PAGE_IMAGES.rakInnovationCityHero,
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

export function CorporateServiceView({
  service,
  defaultConsultationOption,
}: CorporateServiceViewProps) {
  const related = getServicesByPaths(service.relatedPaths);
  const { prefix, accent } = splitTitleAccent(service.title);
  const heroBg =
    CORPORATE_HERO_PHOTOS[service.slug] ?? PAGE_IMAGES.corporateServicesHubHero;

  const stats =
    service.heroStats && service.heroStats.length > 0
      ? service.heroStats
      : service.variant === "accounting"
        ? [
            { label: "Packages From", value: "AED 500 / mo" },
            { label: "Standard", value: "Full IFRS" },
            { label: "Cloud Stack", value: "Zoho Books" },
            { label: "Compliance", value: "FTA Audit Ready" },
          ]
        : [
            { label: "Authority", value: "UAE FTA / EmaraTax" },
            { label: "Tax Regime", value: "0% / 9% & 5% VAT" },
            { label: "Focus", value: "Zero Penalty Risk" },
            { label: "Advisory", value: "Senior Specialist" },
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
          label: service.primaryCtaLabel ?? "Request Tailored Proposal",
          href: "#consultation-section",
        }}
        secondaryCta={
          service.variant === "tax"
            ? { label: "Launch Tax Calculator", href: "/tax-calculator" }
            : { label: "Explore Deliverables", href: "#corporate-overview" }
        }
        stats={stats}
      />

      {/* 02. EXECUTIVE BRIEF + DARK MANDATE CARD + 4 PASTEL DELIVERABLE CARDS */}
      <section
        id="corporate-overview"
        className="relative overflow-hidden bg-surface-warm py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 flex justify-center overflow-hidden"
        >
          <div className="relative h-[560px] w-[560px] opacity-[0.065]">
            <Image
              src="/images/crowned-lion-watermark.png"
              alt=""
              fill
              sizes="560px"
              className="object-contain"
            />
          </div>
        </div>

        <div className="rma-container relative z-10 flex flex-col gap-12">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left 7 Cols: Executive Narrative */}
            <FormationReveal className="flex flex-col gap-5 lg:col-span-7">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Financial &amp; Regulatory Brief
              </span>
              <h2 className="text-balance text-[28px] font-semibold leading-[1.14] tracking-[-0.025em] text-plum sm:text-[38px]">
                {service.overviewTitle}
              </h2>
              <div className="space-y-4 text-[15.5px] leading-[1.76] text-body">
                {service.overviewParagraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>

              {service.overviewSubsections &&
                service.overviewSubsections.length > 0 && (
                  <div className="mt-2 space-y-4 border-t border-border-soft pt-5">
                    {service.overviewSubsections.map((sub) => (
                      <div key={sub.title} className="space-y-2">
                        <h3 className="text-[21px] font-semibold leading-snug tracking-[-0.02em] text-plum sm:text-[24px]">
                          {sub.title}
                        </h3>
                        <p className="text-[15px] leading-[1.74] text-body">
                          {sub.body}
                        </p>
                      </div>
                    ))}
                  </div>
                )}

              {service.disclaimer && (
                <div className="mt-1 flex items-start gap-3 rounded-2xl border border-gold/45 bg-[#FBF6EA] p-4.5 text-[13.5px] leading-[1.65] text-ink">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <p>{service.disclaimer}</p>
                </div>
              )}

              {service.variant === "tax" && (
                <div className="pt-1">
                  <Link
                    href="/tax-calculator"
                    className="group inline-flex items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-plum-rich"
                  >
                    <Calculator
                      className="h-4 w-4 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>Model Your UAE Tax Savings</span>
                    <ArrowUpRight className="h-4 w-4 text-gold-soft" aria-hidden="true" />
                  </Link>
                </div>
              )}
            </FormationReveal>

            {/* Right 5 Cols: Dark-Plum Mandate & Client Scope Dossier */}
            <FormationReveal delay={0.1} className="lg:col-span-5">
              <div className="bg-gradient-plum-section relative overflow-hidden rounded-[24px] border border-plum-rich p-7 text-white shadow-[0_24px_60px_rgba(25,5,31,0.18)] sm:p-8">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent"
                />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                  Client Mandate
                </span>
                <h3 className="mt-2 text-[22px] font-semibold leading-snug text-white">
                  {service.whoIsItForTitle}
                </h3>
                <ul className="mt-5 divide-y divide-white/12">
                  {service.whoIsItFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 py-3.5 text-[14px] leading-[1.6] text-lavender/95 first:pt-0 last:pb-0"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-soft"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FormationReveal>
          </div>

          {/* Pastel Shade Core Deliverables */}
          {(service.highlightsTitle || service.highlightsIntro) && (
            <FormationReveal className="max-w-3xl space-y-2 pt-2">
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
            className={`grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 ${
              service.highlights.length === 3 || service.highlights.length >= 5
                ? "lg:grid-cols-3"
                : "lg:grid-cols-4"
            }`}
          >
            {service.highlights.map((h, idx) => {
              const style = DELIVERABLE_STYLES[idx % DELIVERABLE_STYLES.length];
              const Icon = style.icon;
              return (
                <FormationStaggerItem key={h.title} className="h-full">
                  <article
                    className={`${style.shade} flex h-full flex-col gap-3.5 rounded-[22px] border p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_38px_rgba(25,5,31,0.08)]`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-plum text-gold-soft">
                      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                    </span>
                    <h3 className="text-[17.5px] font-semibold leading-snug text-plum">
                      {h.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.65] text-body">
                      {h.description}
                    </p>
                  </article>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>
        </div>
      </section>

      {/* 03. ACCOUNTING MATRIX / OPTIONS / COMPARISON / EDITORIAL SECTIONS */}
      {service.slug === "accounting" && (
        <section className="border-y border-border-soft bg-white py-20 lg:py-24">
          <div className="rma-container">
            <AccountingMatrixTable />
          </div>
        </section>
      )}

      {service.editorialSections &&
        service.editorialSections.length > 0 &&
        service.editorialSections.map((block, bIdx) => (
          <section
            key={block.title}
            className={`border-b border-border-soft py-20 lg:py-24 ${
              bIdx % 2 === 0 ? "bg-surface-warm" : "bg-white"
            }`}
          >
            <div className="rma-container flex flex-col gap-8">
              <FormationReveal className="max-w-3xl space-y-3">
                {block.eyebrow && (
                  <span className="block text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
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
                  <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
                    {block.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 rounded-[18px] border border-border-soft bg-white p-5 text-[14px] font-medium leading-[1.58] text-plum shadow-[0_3px_14px_rgba(25,5,31,0.03)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </FormationReveal>
              )}

              {block.subBlocks && block.subBlocks.length > 0 && (
                <FormationStagger
                  className={`grid grid-cols-1 gap-5 ${
                    block.subBlocks.length === 3
                      ? "md:grid-cols-3"
                      : block.subBlocks.length === 1
                        ? "max-w-4xl"
                        : "md:grid-cols-2"
                  }`}
                >
                  {block.subBlocks.map((sb) => (
                    <FormationStaggerItem key={sb.title} className="h-full">
                      <article className="flex h-full flex-col gap-2.5 rounded-[20px] border border-border-soft bg-white p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)]">
                        <h3 className="text-[18.5px] font-semibold text-plum">
                          {sb.title}
                        </h3>
                        <p className="text-[14.5px] leading-[1.72] text-body">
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
                    <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
                      <thead>
                        <tr className="bg-plum text-white">
                          {block.table.headers.map((header, hIdx) => (
                            <th
                              key={`${header}-${hIdx}`}
                              scope="col"
                              className="px-6 py-4 font-semibold"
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
                            className="transition-colors hover:bg-surface-warm/50"
                          >
                            {row.map((cell, cIdx) =>
                              cIdx === 0 ? (
                                <th
                                  key={cIdx}
                                  scope="row"
                                  className="w-[30%] px-6 py-4 font-semibold text-plum"
                                >
                                  {cell}
                                </th>
                              ) : (
                                <td
                                  key={cIdx}
                                  className="px-6 py-4 leading-[1.65] text-body"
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

              {block.footerNote && (
                <p className="max-w-3xl text-[15px] leading-[1.72] text-body">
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

      {service.options && service.options.length > 0 && (
        <section className="bg-fluted-luxury py-20 text-white lg:py-24">
          <div className="rma-container flex flex-col gap-10">
            <FormationReveal className="mx-auto max-w-2xl text-center">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.22em] text-gold-soft">
                Structured Pathways
              </span>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.02em] text-white sm:text-[38px]">
                {service.optionsTitle || "Available Options"}
              </h2>
            </FormationReveal>
            <FormationStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {service.options.map((opt, idx) => (
                <FormationStaggerItem key={opt.title} className="h-full">
                  <div className="flex h-full flex-col gap-3 rounded-[22px] border border-white/16 bg-[#2B0E3D]/85 p-7 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-[#35134B]/90">
                    <div className="flex items-center justify-between">
                      <span className="text-[12px] font-semibold text-gold-soft tabular-nums">
                        0{idx + 1}
                      </span>
                      {opt.badge && (
                        <span className="rounded-full border border-gold/40 bg-gold/12 px-2.5 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-gold-soft">
                          {opt.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="text-[20px] font-semibold text-white">
                      {opt.title}
                    </h3>
                    <p className="text-[14px] leading-[1.68] text-lavender/90">
                      {opt.description}
                    </p>
                  </div>
                </FormationStaggerItem>
              ))}
            </FormationStagger>
          </div>
        </section>
      )}

      {service.comparison && (
        <section className="border-b border-border-soft bg-white py-20 lg:py-24">
          <div className="rma-container flex flex-col gap-8">
            <FormationReveal>
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Comparison Matrix
              </span>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-plum sm:text-[36px]">
                {service.comparison.title}
              </h2>
              <p className="mt-2 text-[15px] text-body">
                {service.comparison.subtitle}
              </p>
            </FormationReveal>
            <FormationReveal delay={0.08}>
              <div className="overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-xs">
                <table className="w-full min-w-[600px] border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="bg-plum text-white">
                      {service.comparison.headers.map((header) => (
                        <th key={header} scope="col" className="px-6 py-4 font-semibold">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-soft">
                    {service.comparison.rows.map((row) => (
                      <tr key={row.criterion} className="hover:bg-surface-warm/50">
                        <th scope="row" className="px-6 py-4 font-semibold text-plum">
                          {row.criterion}
                        </th>
                        <td className="px-6 py-4 text-ink">{row.colA}</td>
                        <td className="px-6 py-4 text-body">{row.colB}</td>
                        {row.colC !== undefined && (
                          <td className="px-6 py-4 text-body">{row.colC}</td>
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

      {/* 04. STEP-BY-STEP WORKFLOW + STICKY CHECKLIST & RICHMAN ADVANTAGE */}
      {(service.processSteps.length > 0 ||
        service.requirements.length > 0 ||
        service.whyRichManPoints.length > 0 ||
        (service.whyRichManParagraphs &&
          service.whyRichManParagraphs.length > 0)) && (
        <section className="bg-surface-warm py-20 lg:py-24">
          <div className="rma-container">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
              {service.processSteps.length > 0 && (
                <div className="lg:col-span-7">
                  <FormationReveal>
                    <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                      Advisory Workflow
                    </span>
                    <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                      {service.processTitle}
                    </h2>
                    {service.processIntro && (
                      <p className="mt-2.5 max-w-xl text-[15px] leading-[1.68] text-body">
                        {service.processIntro}
                      </p>
                    )}
                  </FormationReveal>

                  <FormationStagger className="mt-8 space-y-4">
                    {service.processSteps.map((st) => (
                      <FormationStaggerItem key={st.step}>
                        <div className="group flex items-start gap-5 rounded-[20px] border border-border-soft bg-white p-6 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:border-gold/60 hover:shadow-md">
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-plum text-[13px] font-semibold text-gold-soft tabular-nums transition-transform duration-300 group-hover:scale-105">
                            {st.step}
                          </span>
                          <div>
                            <h3 className="text-[17.5px] font-semibold text-plum">
                              {st.title}
                            </h3>
                            <p className="mt-1.5 text-[14px] leading-[1.65] text-body">
                              {st.description}
                            </p>
                          </div>
                        </div>
                      </FormationStaggerItem>
                    ))}
                  </FormationStagger>
                </div>
              )}

              <div
                className={`flex flex-col gap-6 ${
                  service.processSteps.length > 0
                    ? "lg:sticky lg:top-28 lg:col-span-5"
                    : "lg:col-span-12 lg:grid lg:grid-cols-2"
                }`}
              >
                {service.requirements.length > 0 && (
                  <FormationReveal>
                    <div className="rounded-[24px] border border-border-soft bg-white p-7 shadow-xs">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-plum text-gold-soft">
                          <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <div>
                          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                            Overview
                          </span>
                          <h2 className="text-[20px] font-semibold text-plum">
                            {service.requirementsTitle}
                          </h2>
                        </div>
                      </div>
                      <ul className="mt-5 divide-y divide-border-soft">
                        {service.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-3 py-3 text-[14px] leading-[1.6] text-ink first:pt-0 last:pb-0"
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                              strokeWidth={2.8}
                              aria-hidden="true"
                            />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </FormationReveal>
                )}

                <FormationReveal delay={0.1}>
                  <div className="rounded-[24px] bg-plum p-7 text-white shadow-lg">
                    <div className="flex items-center gap-2 text-gold-soft">
                      <Landmark className="h-4.5 w-4.5" aria-hidden="true" />
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                        The RichMan Standard
                      </span>
                    </div>
                    <h3 className="mt-2 text-[20px] font-semibold text-white">
                      {service.whyRichManTitle}
                    </h3>
                    {service.whyRichManParagraphs &&
                      service.whyRichManParagraphs.length > 0 && (
                        <div className="mt-4 space-y-3 text-[14px] leading-[1.68] text-lavender/90">
                          {service.whyRichManParagraphs.map((p, idx) => (
                            <p key={idx}>{p}</p>
                          ))}
                        </div>
                      )}
                    {service.whyRichManPoints.length > 0 && (
                      <div className="mt-4 space-y-4">
                        {service.whyRichManPoints.map((pt) => (
                          <div
                            key={pt.title}
                            className="border-l-2 border-gold/55 pl-4"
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
                    {service.whyRichManFooterBullets &&
                      service.whyRichManFooterBullets.length > 0 && (
                        <ul className="mt-5 flex flex-wrap gap-2 border-t border-white/15 pt-4">
                          {service.whyRichManFooterBullets.map((item) => (
                            <li
                              key={item}
                              className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1 text-[12.5px] font-medium text-white"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      )}
                    {service.whyRichManCta && (
                      <div className="mt-6 border-t border-white/15 pt-5">
                        <Link
                          href={service.whyRichManCta.href}
                          className="bg-gradient-gold inline-flex min-h-[44px] items-center gap-2 rounded-full px-6 py-2 text-[13.5px] font-semibold text-plum-deep transition-all hover:-translate-y-0.5 hover:brightness-105"
                        >
                          <span>{service.whyRichManCta.buttonLabel}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Link>
                      </div>
                    )}
                  </div>
                </FormationReveal>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 05. WATERMARK FAQ */}
      {service.faqs.length > 0 && (
        <section className="relative overflow-hidden border-t border-border-soft bg-[#FAF6F0] px-6 py-20 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <div className="relative h-[520px] w-[520px] opacity-[0.07]">
              <Image
                src="/images/crowned-lion-watermark.png"
                alt=""
                fill
                sizes="520px"
                className="object-contain"
              />
            </div>
          </div>

          <FormationReveal className="relative z-10 mx-auto flex max-w-[900px] flex-col gap-8">
            <div>
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Compliance Q&amp;A
              </span>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-plum sm:text-[36px]">
                {service.title} — FAQs
              </h2>
            </div>
            <div className="border-t border-plum/10">
              {service.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  name={`corp-faq-${service.slug}`}
                  open={idx === 0}
                  className="rma-details group border-b border-plum/10 py-6"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 [&::-webkit-details-marker]:hidden">
                    <span className="text-[16px] font-semibold text-plum sm:text-[17.5px]">
                      {faq.question}
                    </span>
                    <Plus
                      className="h-4.5 w-4.5 shrink-0 text-gold-dark transition-transform duration-300 group-open:rotate-45"
                      aria-hidden="true"
                    />
                  </summary>
                  <p className="pt-3.5 pr-8 text-[15px] leading-[1.68] text-body">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </FormationReveal>
        </section>
      )}

      {/* 06. RELATED & CONSULTATION */}
      <section
        id="consultation-section"
        className="border-t border-border-soft bg-white py-20 lg:py-24"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            <FormationReveal className="flex flex-col gap-5 lg:col-span-5">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Complementary Governance
              </span>
              <h2 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[34px]">
                Integrated Corporate Services
              </h2>
              <div className="mt-2 flex flex-col gap-3">
                {related.map((rel) => (
                  <Link
                    key={rel.path}
                    href={rel.path}
                    className="group flex items-center justify-between gap-4 rounded-2xl border border-border-soft bg-surface-warm/70 p-4.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-gold/60 hover:bg-white hover:shadow-md"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-gold-dark transition-colors group-hover:bg-plum group-hover:text-gold-soft">
                        {rel.variant === "formation" ? (
                          <Layers className="h-4.5 w-4.5" aria-hidden="true" />
                        ) : (
                          <Building2 className="h-4.5 w-4.5" aria-hidden="true" />
                        )}
                      </span>
                      <div>
                        <p className="text-[14.5px] font-semibold text-plum group-hover:text-gold-dark">
                          {rel.title}
                        </p>
                        <p className="text-[12px] text-body">{rel.categoryLabel}</p>
                      </div>
                    </div>
                    <ArrowRight
                      className="h-4 w-4 text-plum/45 transition-transform group-hover:translate-x-0.5 group-hover:text-gold-dark"
                      aria-hidden="true"
                    />
                  </Link>
                ))}
              </div>
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm
                defaultService={defaultConsultationOption}
                heading={
                  service.consultationCopy?.heading ??
                  `Enquire About ${service.title}`
                }
                subtitle={
                  service.consultationCopy?.subtitle ??
                  "Speak directly with our Dubai accounting, audit, and FTA tax specialists."
                }
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
