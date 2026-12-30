import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { PAGE_IMAGES } from "@/data/page-images";
import { SetupCostCalculatorSection } from "@/components/home/SetupCostCalculatorSection";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

export const metadata = buildMetadata({
  title:
    "Dubai Business Setup Cost Calculator 2026 | Free Zone, Mainland & Offshore — RichMan Associate",
  description:
    "Calculate your exact Dubai & UAE company formation cost in 30 seconds. Compare Mainland (DET), 65+ Free Zones, and Offshore licensing, visa, and office fees with zero hidden charges.",
  path: "/cost-calculator",
  keywords: [
    "Dubai business setup cost calculator",
    "UAE company formation cost calculator",
    "Dubai free zone license cost",
    "Dubai mainland setup cost",
  ],
});

const QUOTE_PILLARS = [
  {
    step: "01",
    title: "Exact Authority & License Fees",
    description:
      "Itemized government fee schedules across Dubai DET Mainland and 65+ UAE Free Zones so you know every dirham before filing.",
    icon: FileCheck2,
  },
  {
    step: "02",
    title: "Visa, Establishment & Workspace",
    description:
      "Accurate sizing for investor and employee residence visas, Emirates ID, medical clearances, and flexi-desk or Ejari offices.",
    icon: Building2,
  },
  {
    step: "03",
    title: "Banking & Tax Alignment",
    description:
      "Activity codes and corporate structures pre-checked for Tier-1 UAE bank onboarding, VAT thresholds, and 0% / 9% Corporate Tax rules.",
    icon: ShieldCheck,
  },
] as const;

export default function CostCalculatorPage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Business Setup Cost Calculator", path: "/cost-calculator" },
            ])
          ),
        }}
      />

      {/* 01. CENTERED FULL-BLEED BACKGROUND IMAGE HERO (Matching Tax Calculator Page) */}
      <CenteredPageHero
        compact
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Business Setup Cost Calculator" },
        ]}
        eyebrow="30-Second Dubai Fee Estimator · 65+ UAE Zones"
        titlePrefix="Dubai Business Setup "
        titleAccent="Cost Calculator"
        subtitle="Estimate your UAE company formation investment across Dubai Mainland, Free Zones, and Offshore — covering trade license, visas, shareholders, and workspace."
        backgroundImage={PAGE_IMAGES.costCalculatorHero}
        backgroundAlt="Dubai corporate skyline towers representing UAE company formation cost planning"
        stats={[
          { label: "UAE Jurisdictions", value: "65+ Authorities" },
          { label: "Estimate Speed", value: "30 Seconds" },
          { label: "Fee Policy", value: "Zero Hidden Fees" },
          { label: "Covers", value: "License, Visas & Office" },
        ]}
      />

      {/* 02. INTERACTIVE SETUP COST CALCULATOR (Exact Same Style & Working as Home Page) */}
      <SetupCostCalculatorSection />

      {/* 03. WARM-WHITE EDITORIAL BREAKDOWN BRIEF (Matching Tax Calculator Page) */}
      <section className="border-t border-border-soft bg-white py-20 lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                From Estimate to Launch
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                What Your Official RichMan{" "}
                <span className="text-gold-dark">Setup Proposal Covers</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/tax-calculator"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-border-soft bg-surface-warm px-5 py-3 text-[13.5px] font-semibold text-plum transition-colors hover:border-gold hover:text-gold-dark"
              >
                <span>Compare UAE Tax Savings</span>
              </Link>
              <Link
                href="/contact?intent=setup"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-plum px-6 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
              >
                <span>Request Official Fee Sheet</span>
                <ArrowUpRight
                  className="h-4 w-4 text-gold-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {QUOTE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <FormationStaggerItem key={item.step} className="h-full">
                  <div className="group flex h-full flex-col justify-between gap-4 rounded-[22px] border border-border-soft bg-surface-warm/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:bg-white hover:shadow-[0_16px_38px_rgba(25,5,31,0.07)]">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-plum text-gold-soft">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <span className="text-[12px] font-semibold text-gold-dark tabular-nums">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="mt-5 text-[19px] font-semibold text-plum">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.68] text-body">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FormationStaggerItem>
              );
            })}
          </FormationStagger>
        </div>
      </section>
    </div>
  );
}
