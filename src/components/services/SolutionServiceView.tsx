import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BadgeCheck,
  Building2,
  Check,
  CheckCircle2,
  FileCheck2,
  Landmark,
  Layers,
  Plus,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { getServicesByPaths, type ServiceData } from "@/data/services";
import { PAGE_IMAGES } from "@/data/page-images";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

interface SolutionServiceViewProps {
  service: ServiceData;
  defaultConsultationOption: string;
}

const SOLUTION_PHOTOS: Record<string, { hero: string; feature: string }> = {
  "bank-account-opening": {
    hero: PAGE_IMAGES.bankingHero,
    feature: PAGE_IMAGES.bankingCard,
  },
  "trademark-registration": {
    hero: PAGE_IMAGES.trademarkHero,
    feature: PAGE_IMAGES.trademarkCard,
  },
  "golden-visa": {
    hero: PAGE_IMAGES.goldenVisaHero,
    feature: PAGE_IMAGES.goldenVisaCard,
  },
};

const SOLUTION_SHADES: { shade: string; icon: LucideIcon }[] = [
  { shade: "card-shade-gold", icon: Award },
  { shade: "card-shade-plum", icon: Landmark },
  { shade: "card-shade-rose", icon: ShieldCheck },
  { shade: "card-shade-sage", icon: BadgeCheck },
];

function splitTitleAccent(title: string) {
  const words = title.split(" ");
  if (words.length <= 2) {
    return { prefix: `${words[0]} `, accent: words[1] ?? "" };
  }
  return {
    prefix: `${words.slice(0, -2).join(" ")} `,
    accent: words.slice(-2).join(" "),
  };
}

export function SolutionServiceView({
  service,
  defaultConsultationOption,
}: SolutionServiceViewProps) {
  const related = getServicesByPaths(service.relatedPaths);
  const photos = SOLUTION_PHOTOS[service.slug] ?? {
    hero: PAGE_IMAGES.businessSolutionsHubHero,
    feature: PAGE_IMAGES.bankingCard,
  };
  const { prefix, accent } = splitTitleAccent(service.title);

  const heroStats =
    service.heroStats && service.heroStats.length > 0
      ? service.heroStats
      : [
          { label: "Coverage", value: "All UAE Emirates" },
          { label: "Advisory Model", value: "Private Concierge" },
          { label: "Confidentiality", value: "Strict Discretion" },
          { label: "Track Record", value: "5,000+ Clients" },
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
        backgroundImage={photos.hero}
        backgroundAlt={service.title}
        primaryCta={{
          label: service.primaryCtaLabel ?? "Start Private Concierge",
          href: "#consultation-section",
        }}
        secondaryCta={{
          label: "Explore Process",
          href: "#solution-roadmap",
        }}
        stats={heroStats}
      />

      {/* 02. WARM-IVORY EXECUTIVE CONCIERGE OVERVIEW + CHAMPAGNE ELIGIBILITY + PASTEL CARDS */}
      <section className="relative overflow-hidden bg-surface-warm py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-10 flex justify-center overflow-hidden"
        >
          <div className="relative h-[560px] w-[560px] opacity-[0.07]">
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
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <FormationReveal className="flex flex-col gap-4 lg:col-span-7">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Executive Concierge Overview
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
                <div className="mt-2 flex items-start gap-3 rounded-2xl border border-gold/45 bg-[#FBF6EA] p-4.5 text-[13.5px] leading-[1.65] text-ink">
                  <AlertTriangle
                    className="mt-0.5 h-5 w-5 shrink-0 text-gold-dark"
                    aria-hidden="true"
                  />
                  <p>{service.disclaimer}</p>
                </div>
              )}
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-5">
              <div className="group relative aspect-[16/11] w-full overflow-hidden rounded-[24px] border border-plum/12 bg-[#260B36] shadow-[0_24px_56px_rgba(32,8,46,0.2)]">
                <Image
                  src={photos.feature}
                  alt={service.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240A33] via-[#240A33]/65 to-transparent"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-soft">
                    Dedicated Dubai Executive Desk
                  </span>
                  <h3 className="mt-1 text-[21px] font-semibold leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-1 text-[13px] text-lavender/90">
                    End-to-end coordination across UAE banking, immigration, and
                    ministry authorities.
                  </p>
                </div>
              </div>
            </FormationReveal>
          </div>

          {/* Warm Champagne Eligibility Banner */}
          {service.whoIsItFor.length > 0 && (
            <FormationReveal delay={0.08}>
              <div className="rounded-[22px] border border-[#E7DCC4] bg-[linear-gradient(95deg,#FFFFFF_0%,#FBF7EE_48%,#F4EBD7_100%)] p-6 shadow-[0_4px_20px_rgba(25,5,31,0.03)] sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[19px] font-semibold text-plum sm:text-[21px]">
                    {service.whoIsItForTitle}
                  </h3>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    Eligibility &amp; Scope
                  </span>
                </div>
                {service.whoIsItForIntro && (
                  <p className="mt-2.5 max-w-3xl text-[14.5px] leading-[1.68] text-body">
                    {service.whoIsItForIntro}
                  </p>
                )}
                <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
                  {service.whoIsItFor.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[13.5px] leading-[1.58] text-ink/90"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                {service.whoIsItForFooter && (
                  <p className="mt-5 border-t border-[#E7DCC4] pt-4 text-[14px] leading-[1.68] text-body">
                    {service.whoIsItForFooter}
                  </p>
                )}
              </div>
            </FormationReveal>
          )}

          {/* Pastel Advantage Cards */}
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
              service.highlights.length === 4
                ? "lg:grid-cols-4"
                : "lg:grid-cols-3"
            }`}
          >
            {service.highlights.map((h, idx) => {
              const style = SOLUTION_SHADES[idx % SOLUTION_SHADES.length];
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

      {/* 02B. OPTIONAL EDITORIAL & STRUCTURED SECTIONS (THEME-SYNCED) */}
      {service.editorialSections &&
        service.editorialSections.length > 0 &&
        service.editorialSections.map((block, bIdx) => (
          <section
            key={block.title}
            className={`border-b border-border-soft py-20 lg:py-24 ${
              bIdx % 2 === 0 ? "bg-white" : "bg-surface-warm"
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
                  <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
                    {block.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 rounded-[18px] border border-border-soft bg-white p-5 text-[14px] leading-[1.6] text-ink shadow-[0_3px_14px_rgba(25,5,31,0.03)]"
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
                <FormationStagger className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {block.subBlocks.map((sb) => (
                    <FormationStaggerItem key={sb.title} className="h-full">
                      <article className="flex h-full flex-col gap-2.5 rounded-[20px] border border-border-soft bg-white p-6 shadow-[0_4px_18px_rgba(25,5,31,0.03)]">
                        <h3 className="text-[18.5px] font-semibold text-plum">
                          {sb.title}
                        </h3>
                        <p className="whitespace-pre-line text-[14.5px] leading-[1.72] text-body">
                          {sb.body}
                        </p>
                      </article>
                    </FormationStaggerItem>
                  ))}
                </FormationStagger>
              )}

              {block.table && (
                <FormationReveal>
                  <div className="max-w-2xl overflow-x-auto rounded-[22px] border border-border-soft bg-white shadow-[0_12px_36px_rgba(25,5,31,0.05)]">
                    <table className="w-full border-collapse text-left text-[14.5px]">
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
                            <th
                              scope="row"
                              className="px-6 py-4 font-semibold text-plum"
                            >
                              {row[0]}
                            </th>
                            <td className="px-6 py-4 text-right font-semibold text-gold-dark tabular-nums">
                              {row[1]}
                            </td>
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
            </div>
          </section>
        ))}

      {/* 03. FLUTED DARK CONCIERGE EXECUTION ROADMAP */}
      {service.processSteps.length > 0 && (
        <section
          id="solution-roadmap"
          className="bg-fluted-luxury py-20 text-white lg:py-24"
        >
          <div className="rma-container flex flex-col gap-10">
            <FormationReveal className="mx-auto max-w-2xl text-center">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.24em] text-gold-soft">
                Concierge Execution
              </span>
              <h2 className="mt-2.5 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px]">
                {service.processTitle}
              </h2>
              {service.processIntro && (
                <p className="mt-3 text-[15px] leading-[1.7] text-lavender/90">
                  {service.processIntro}
                </p>
              )}
            </FormationReveal>

            <FormationStagger
              className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${
                service.processSteps.length === 4
                  ? "lg:grid-cols-4"
                  : "lg:grid-cols-3"
              }`}
            >
              {service.processSteps.map((st) => (
                <FormationStaggerItem key={st.step} className="h-full">
                  <div className="group flex h-full flex-col justify-between gap-4 rounded-[22px] border border-white/16 bg-[#2B0E3D]/85 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-gold/55 hover:bg-[#35134B]/90">
                    <div>
                      <span className="text-[26px] font-semibold leading-none tracking-[-0.03em] text-gold-soft tabular-nums">
                        {st.step}
                      </span>
                      <h3 className="mt-4 text-[18px] font-semibold text-white">
                        {st.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.65] text-lavender/85">
                        {st.description}
                      </p>
                    </div>
                    <span className="h-[2px] w-10 bg-gold/45 transition-all duration-300 group-hover:w-full group-hover:bg-gold" />
                  </div>
                </FormationStaggerItem>
              ))}
            </FormationStagger>
          </div>
        </section>
      )}

      {/* 04. REQUIREMENTS + CONCIERGE ASSURANCE */}
      <section className="bg-white py-20 lg:py-24">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <FormationReveal className="lg:col-span-7">
              <div className="h-full rounded-[24px] border border-border-soft bg-surface-warm p-7 sm:p-8">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-plum text-gold-soft">
                    <FileCheck2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      Required File
                    </span>
                    <h3 className="text-[20px] font-semibold text-plum">
                      {service.requirementsTitle}
                    </h3>
                  </div>
                </div>
                <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {service.requirements.map((req) => (
                    <li
                      key={req}
                      className="flex items-start gap-2.5 rounded-xl border border-border-soft bg-white p-3.5 text-[13.5px] leading-[1.55] text-ink"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-gold-dark"
                        strokeWidth={2.6}
                        aria-hidden="true"
                      />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-5">
              <div className="card-shade-gold flex h-full flex-col justify-between gap-5 rounded-[24px] border p-7 sm:p-8">
                <div>
                  <div className="flex items-center gap-2 text-gold-dark">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                      Concierge Assurance
                    </span>
                  </div>
                  <h3 className="mt-2 text-[22px] font-semibold text-plum">
                    {service.whyRichManTitle}
                  </h3>
                  {service.whyRichManParagraphs &&
                    service.whyRichManParagraphs.length > 0 && (
                      <div className="mt-4 space-y-3.5 text-[14.5px] leading-[1.7] text-body">
                        {service.whyRichManParagraphs.map((p, idx) => (
                          <p key={idx}>{p}</p>
                        ))}
                      </div>
                    )}
                  {service.whyRichManPoints.length > 0 && (
                    <div className="mt-5 space-y-4">
                      {service.whyRichManPoints.map((pt) => (
                        <div
                          key={pt.title}
                          className="rounded-2xl border border-[#E5D5B2] bg-white/85 p-4.5"
                        >
                          <p className="text-[14.5px] font-semibold text-plum">
                            {pt.title}
                          </p>
                          <p className="mt-1 text-[13.5px] leading-[1.6] text-body">
                            {pt.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                  {service.whyRichManFooterBullets &&
                    service.whyRichManFooterBullets.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-2 border-t border-[#E5D5B2] pt-4">
                        {service.whyRichManFooterBullets.map((item) => (
                          <li
                            key={item}
                            className="rounded-full border border-[#E5D5B2] bg-white/90 px-3.5 py-1 text-[12.5px] font-medium text-plum"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    )}
                </div>
              </div>
            </FormationReveal>
          </div>
        </div>
      </section>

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
                Common Questions
              </span>
              <h2 className="mt-2 text-[28px] font-semibold tracking-[-0.025em] text-plum sm:text-[36px]">
                {service.title} — FAQs
              </h2>
            </div>

            <div className="border-t border-plum/10">
              {service.faqs.map((faq, idx) => (
                <details
                  key={faq.question}
                  name={`sol-faq-${service.slug}`}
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
                Complementary Solutions
              </span>
              <h2 className="text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[34px]">
                Complete Executive Support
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
                heading={`Enquire About ${service.title}`}
                subtitle="Confidential private-client consultation with our Dubai specialists."
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
