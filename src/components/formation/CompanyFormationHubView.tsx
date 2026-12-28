import React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import type { ServiceData } from "@/data/service-types";
import { COMPANY } from "@/data/company";
import { PAGE_IMAGES } from "@/data/page-images";
import { ConsultationForm } from "@/components/forms/ConsultationForm";
import { FormationCinematicHero } from "./FormationCinematicHero";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "./FormationMotion";

interface CompanyFormationHubViewProps {
  jurisdictions: ServiceData[];
  licenses: ServiceData[];
}

const HUB_HERO_STATS = [
  { label: "UAE Coverage", value: "65+ Jurisdictions" },
  { label: "Foreign Ownership", value: "Up to 100%" },
  { label: "Client Entities", value: "5,000+ Formed" },
  { label: "Advisory Model", value: "Itemized & Upfront" },
] as const;

const JURISDICTION_MEDIA: Record<
  string,
  {
    image: string;
    position: string;
    tag: string;
    startingNote: string;
    ctaLabel: string;
  }
> = {
  mainland: {
    image: PAGE_IMAGES.mainlandCard,
    position: "object-center",
    tag: "01 · Dubai DET Mainland",
    startingNote: "Direct UAE domestic & government access",
    ctaLabel: "Explore Mainland Setup",
  },
  freezone: {
    image: PAGE_IMAGES.freezoneCard,
    position: "object-center",
    tag: "02 · 65+ UAE Free Zones",
    startingNote: "100% ownership & flexible desk/office options",
    ctaLabel: "Explore Freezone Setup",
  },
  offshore: {
    image: PAGE_IMAGES.offshoreCard,
    position: "object-center",
    tag: "03 · JAFZA & RAK ICC",
    startingNote: "Asset, IP & international holding vehicle",
    ctaLabel: "Explore Offshore Setup",
  },
};

const HUB_COMPARISON_ROWS = [
  {
    criterion: "Foreign Ownership",
    mainland: "Up to 100% on eligible activities",
    freezone: "100% Foreign Ownership",
    offshore: "100% Foreign Ownership",
  },
  {
    criterion: "UAE Local Market Trading",
    mainland: "Unrestricted across all 7 Emirates",
    freezone: "Within Free Zone / via local distributor",
    offshore: "International operations only",
  },
  {
    criterion: "Office Requirement",
    mainland: "Registered Ejari premises",
    freezone: "Flexi-desk, smart desk, or office",
    offshore: "Registered agent address only",
  },
  {
    criterion: "UAE Residence Visas",
    mainland: "Yes — scales with office space",
    freezone: "Yes — package dependent",
    offshore: "Not eligible for visas",
  },
  {
    criterion: "Best Suited For",
    mainland: "Retail, B2B UAE contracts & tenders",
    freezone: "Global services, SaaS, e-commerce & trade",
    offshore: "Holding shares, IP & Dubai property (JAFZA)",
  },
] as const;

export function CompanyFormationHubView({
  jurisdictions,
  licenses,
}: CompanyFormationHubViewProps) {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      {/* ========================================================================
          01. MINIMAL AWWWARDS-CALIBER ARCHITECTURAL HERO
         ======================================================================== */}
      <FormationCinematicHero
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Company Formation" },
        ]}
        indexCode="00"
        eyebrow="UAE Business Setup Advisory"
        titleLine1="Company Formation"
        titleLine2Prefix="Across "
        titleLine2Accent="65+ UAE Zones"
        subtitle="Select the optimal corporate vehicle for your UAE market access, 100% ownership structure, residence visa quotas, and banking readiness — guided end to end from our Dubai headquarters."
        backgroundImage={PAGE_IMAGES.companyFormationHubHero}
        backgroundAlt="Architectural portals framing the Dubai skyline for UAE company formation"
        backgroundPosition="object-[68%_50%] lg:object-center"
        primaryCtaLabel="Speak With a Setup Advisor"
        primaryCtaHref="#hub-consultation"
        secondaryCtaLabel="Explore 3 Pathways"
        secondaryCtaHref="#jurisdiction-routes"
        stats={HUB_HERO_STATS}
      />

      {/* ========================================================================
          02. ALTERNATING HORIZONTAL JURISDICTION SHOWCASE STRIPS
          (Distinct from Homepage 3-Column Vertical Cards)
         ======================================================================== */}
      <section
        id="jurisdiction-routes"
        className="bg-surface-warm py-20 lg:py-24"
      >
        <div className="rma-container flex flex-col gap-12">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                Primary Incorporation Jurisdictions
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[38px]">
                Three Pathways to Establish Your{" "}
                <span className="text-gold-dark">UAE Entity</span>
              </h2>
            </div>
            <a
              href="#compare-routes"
              className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-plum transition-colors hover:text-gold-dark"
            >
              <span>Compare all 3 side-by-side</span>
              <ArrowDown className="h-4 w-4 text-gold-dark" aria-hidden="true" />
            </a>
          </FormationReveal>

          <div className="flex flex-col gap-7">
            {jurisdictions.map((j, idx) => {
              const media = JURISDICTION_MEDIA[j.slug] ?? {
                image: j.heroImage,
                position: "object-center",
                tag: `0${idx + 1} · ${j.eyebrow}`,
                startingNote: j.subtitle,
                ctaLabel: `Explore ${j.slug} Setup`,
              };
              const isReversed = idx % 2 === 1;

              return (
                <FormationReveal key={j.path} delay={idx * 0.06}>
                  <article className="group grid grid-cols-1 overflow-hidden rounded-[24px] border border-border-soft bg-white shadow-[0_6px_28px_rgba(25,5,31,0.04)] transition-all duration-300 hover:border-gold/55 hover:shadow-[0_20px_48px_rgba(25,5,31,0.09)] lg:grid-cols-12">
                    {/* Architectural Image Side */}
                    <div
                      className={`relative min-h-[250px] overflow-hidden bg-plum-deep sm:min-h-[300px] lg:col-span-5 lg:min-h-[360px] ${
                        isReversed ? "lg:order-2" : ""
                      }`}
                    >
                      <Image
                        src={media.image}
                        alt={j.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 42vw"
                        className={`object-cover transition-transform duration-500 group-hover:scale-[1.03] ${media.position}`}
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#240A33]/85 to-transparent"
                      />
                      <span className="absolute bottom-4 left-4 inline-flex items-center rounded-full border border-white/20 bg-[#2A0D3B]/80 px-3.5 py-1.5 text-[12px] font-medium text-gold-soft backdrop-blur-md">
                        {media.startingNote}
                      </span>
                    </div>

                    {/* Editorial Content Side */}
                    <div
                      className={`flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7 lg:p-10 ${
                        isReversed ? "lg:order-1" : ""
                      }`}
                    >
                      <div className="flex flex-col gap-3">
                        <span className="text-[11.5px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                          {media.tag}
                        </span>
                        <h3 className="text-[24px] font-semibold leading-tight tracking-[-0.02em] text-plum sm:text-[28px]">
                          {j.title}
                        </h3>
                        <p className="text-pretty text-[15px] leading-[1.68] text-body">
                          {j.subtitle}
                        </p>

                        {/* Structured 2-Column Key Points */}
                        <ul className="mt-3 grid grid-cols-1 gap-3 border-t border-border-soft pt-5 sm:grid-cols-2">
                          {j.highlights.slice(0, 4).map((h) => (
                            <li
                              key={h.title}
                              className="flex items-start gap-2.5 text-[13.5px] leading-[1.5] text-ink"
                            >
                              <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-plum text-gold-soft">
                                <Check
                                  className="h-3 w-3"
                                  strokeWidth={3}
                                  aria-hidden="true"
                                />
                              </span>
                              <span className="font-medium">{h.title}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border-soft pt-5">
                        <Link
                          href={j.path}
                          className="group/btn inline-flex items-center gap-2.5 rounded-full bg-plum px-6 py-3 text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-plum-rich"
                        >
                          <span>{media.ctaLabel}</span>
                          <ArrowUpRight
                            className="h-4 w-4 text-gold-soft transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                        {j.heroStats?.[0] && (
                          <span className="text-[13px] font-medium text-body">
                            {j.heroStats[0].label}:{" "}
                            <strong className="font-semibold text-plum">
                              {j.heroStats[0].value}
                            </strong>
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                </FormationReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================================
          03. DARK-GLASS 3-WAY JURISDICTION COMPARISON MATRIX
         ======================================================================== */}
      <section
        id="compare-routes"
        className="bg-fluted-luxury py-20 text-white lg:py-24"
      >
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center">
            <div className="flex w-full items-center justify-center gap-5">
              <span
                className="hidden h-px w-20 bg-gradient-to-r from-transparent to-white/25 sm:block"
                aria-hidden="true"
              />
              <span className="text-[12px] font-medium uppercase tracking-[0.26em] text-gold-soft">
                Decision Matrix
              </span>
              <span
                className="hidden h-px w-20 bg-gradient-to-l from-transparent to-white/25 sm:block"
                aria-hidden="true"
              />
            </div>
            <h2 className="text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[38px] lg:text-[44px]">
              Mainland vs. Free Zone vs. Offshore
            </h2>
          </FormationReveal>

          <FormationReveal delay={0.08}>
            <div className="overflow-x-auto rounded-[22px] border border-white/16 bg-[#2A0D3B]/85 shadow-[0_24px_60px_rgba(25,5,31,0.38)] backdrop-blur-md">
              <table className="w-full min-w-[700px] border-collapse text-left text-[14px]">
                <thead>
                  <tr className="border-b border-white/12 bg-white/[0.04]">
                    <th
                      scope="col"
                      className="px-6 py-4.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-lavender"
                    >
                      Factor
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4.5 text-[15px] font-semibold text-gold-soft"
                    >
                      Dubai Mainland
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4.5 text-[15px] font-semibold text-white"
                    >
                      UAE Free Zone
                    </th>
                    <th
                      scope="col"
                      className="px-6 py-4.5 text-[15px] font-semibold text-white"
                    >
                      UAE Offshore
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {HUB_COMPARISON_ROWS.map((row) => (
                    <tr
                      key={row.criterion}
                      className="transition-colors hover:bg-white/[0.03]"
                    >
                      <th
                        scope="row"
                        className="px-6 py-4 font-semibold text-white"
                      >
                        {row.criterion}
                      </th>
                      <td className="px-6 py-4 text-lavender/95">
                        {row.mainland}
                      </td>
                      <td className="px-6 py-4 text-lavender/95">
                        {row.freezone}
                      </td>
                      <td className="px-6 py-4 text-lavender/95">
                        {row.offshore}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot>
                  <tr className="border-t border-white/12 bg-white/[0.03]">
                    <td className="px-6 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-lavender/75">
                      Next Step
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href="/company-formation/mainland"
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold-soft hover:text-gold"
                      >
                        <span>Mainland Guide</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href="/company-formation/freezone"
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold-soft hover:text-gold"
                      >
                        <span>Freezone Guide</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                    <td className="px-6 py-4">
                      <Link
                        href="/company-formation/offshore"
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-gold-soft hover:text-gold"
                      >
                        <span>Offshore Guide</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </FormationReveal>
        </div>
      </section>

      {/* ========================================================================
          04. REFINED 2-COLUMN UAE BUSINESS LICENSES DIRECTORY
         ======================================================================== */}
      <section className="bg-white py-20 lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                License Classifications
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                UAE Business Licenses &amp; Specialized Activities
              </h2>
              <p className="mt-2 text-[15px] leading-[1.65] text-body">
                Match your commercial operations to the exact DET or Free Zone
                license category.
              </p>
            </div>
            <Link
              href="/business-licenses"
              className="group inline-flex items-center gap-2 text-[14px] font-semibold text-plum transition-colors hover:text-gold-dark"
            >
              <span>Full Licenses Directory</span>
              <ArrowRight
                className="h-4 w-4 text-gold-dark transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-x-10 border-t border-border-soft md:grid-cols-2">
            {licenses.map((lic, idx) => (
              <FormationStaggerItem key={lic.path}>
                <Link
                  href={lic.path}
                  className="group flex items-start justify-between gap-5 border-b border-border-soft py-6 transition-colors hover:border-gold/60"
                >
                  <div className="flex items-start gap-4">
                    <span className="mt-1 text-[12px] font-semibold text-gold-dark tabular-nums">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="flex flex-col gap-1.5">
                      <span className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-body/80">
                        {lic.eyebrow}
                      </span>
                      <h3 className="text-[19px] font-semibold leading-snug text-plum transition-colors group-hover:text-gold-dark">
                        {lic.title}
                      </h3>
                      <p className="text-[14px] leading-[1.6] text-body">
                        {lic.subtitle}
                      </p>
                    </div>
                  </div>
                  <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border-soft bg-surface-warm text-plum transition-all duration-200 group-hover:border-plum group-hover:bg-plum group-hover:text-gold-soft">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </FormationStaggerItem>
            ))}
          </FormationStagger>
        </div>
      </section>

      {/* ========================================================================
          05. FORMATION ADVISORY DESK & CONSULTATION FORM
         ======================================================================== */}
      <section
        id="hub-consultation"
        className="border-t border-border-soft bg-surface-warm py-20 lg:py-24"
      >
        <div className="rma-container">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            <FormationReveal className="flex flex-col gap-6 lg:col-span-5">
              <div>
                <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                  Tailored Setup Plan
                </span>
                <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                  Unsure Which UAE Jurisdiction Fits Best?
                </h2>
                <p className="mt-3 text-[15px] leading-[1.7] text-body">
                  Share your business activity, visa needs, and target market.
                  Our Dubai formation advisors will send a transparent,
                  itemized side-by-side comparison.
                </p>
              </div>

              <div className="rounded-[22px] bg-plum p-6 text-white shadow-[0_18px_45px_rgba(25,5,31,0.16)] sm:p-7">
                <div className="flex items-start gap-3.5">
                  <span className="bg-gradient-gold flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-plum-deep">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-soft">
                      Dubai Formation Desk
                    </span>
                    <p className="mt-1 text-[15px] font-semibold text-white">
                      {COMPANY.shortAddress}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-3 border-t border-white/12 pt-5">
                  <a
                    href={COMPANY.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white tabular-nums transition-colors hover:border-gold-soft hover:text-gold-soft"
                  >
                    <Phone
                      className="h-3.5 w-3.5 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>{COMPANY.phone}</span>
                  </a>
                  <a
                    href={COMPANY.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.06] px-4 py-2 text-[13px] font-semibold text-white transition-colors hover:border-gold-soft hover:text-gold-soft"
                  >
                    <MessageSquare
                      className="h-3.5 w-3.5 text-gold-soft"
                      aria-hidden="true"
                    />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </FormationReveal>

            <FormationReveal delay={0.1} className="lg:col-span-7">
              <ConsultationForm
                defaultService="Freezone Company Formation"
                heading="Request Your UAE Formation Comparison"
                subtitle="Receive an itemized government & advisory fee quote tailored to your exact activity and visa count."
              />
            </FormationReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
