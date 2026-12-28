import { Suspense } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Landmark,
  Scale,
  ShieldCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { CenteredPageHero } from "@/components/shared/CenteredPageHero";
import { PAGE_IMAGES } from "@/data/page-images";
import { TaxCalculatorClient } from "@/components/calculator/TaxCalculatorClient";
import {
  FormationReveal,
  FormationStagger,
  FormationStaggerItem,
} from "@/components/formation/FormationMotion";

export const metadata = buildMetadata({
  title:
    "UAE Tax Savings Calculator 2026 | Compare Home Tax vs Dubai Residency — RichMan Associate",
  description:
    "Calculate how much tax you could save by moving or incorporating in the UAE. Compare 2026 tax brackets across 19+ countries, check residency tests, and model 5-year savings.",
  path: "/tax-calculator",
  keywords: [
    "UAE tax calculator",
    "Dubai tax savings calculator",
    "UAE corporate tax calculator",
    "Moving to Dubai tax calculator",
  ],
});

const STRUCTURING_PILLARS = [
  {
    step: "01",
    title: "Residency & Day-Count Review",
    description:
      "Validate home-country exit rules, tie-breaker treaties, and UAE Tax Residency Certificate (TRC) eligibility before relocating.",
    icon: ShieldCheck,
  },
  {
    step: "02",
    title: "Entity & QFZP Structuring",
    description:
      "Select Mainland or Free Zone company structures aligned with Qualifying Free Zone Person (QFZP) and Small Business Relief criteria.",
    icon: Scale,
  },
  {
    step: "03",
    title: "EmaraTax & Banking Setup",
    description:
      "Complete mandatory FTA Corporate Tax registration, IFRS Zoho Books setup, and UAE corporate bank onboarding seamlessly.",
    icon: Landmark,
  },
] as const;

export default function TaxCalculatorPage() {
  return (
    <div className="rma-home-theme selection:bg-gold selection:text-plum-deep">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "UAE Tax Calculator", path: "/tax-calculator" },
            ])
          ),
        }}
      />

      {/* 01. CENTERED FULL-BLEED BACKGROUND IMAGE HERO */}
      <CenteredPageHero
        compact
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "UAE Tax Savings Calculator" },
        ]}
        eyebrow="2026 Live Tax Tables · 19+ Countries"
        titlePrefix="UAE Tax Savings & "
        titleAccent="Residency Calculator"
        subtitle="Compare personal income, dividend, and corporate taxes against UAE residency, evaluate day-count tests, and model 5-year cumulative savings."
        backgroundImage={PAGE_IMAGES.taxCalculatorHero}
        backgroundAlt="Dubai skyline at twilight representing UAE tax residency planning"
        stats={[
          { label: "Tax Countries", value: "19+ Jurisdictions" },
          { label: "Personal Income Tax", value: "0% UAE" },
          { label: "Corporate Relief", value: "0% Up to AED 375K" },
          { label: "Projection Window", value: "5-Year Model" },
        ]}
      />

      {/* 02. INTERACTIVE CALCULATOR STUDIO STAGE */}
      <section className="bg-surface-warm py-10 sm:py-14">
        <div className="rma-container">
          <Suspense
            fallback={
              <div className="rounded-[24px] border border-border-soft bg-white p-12 text-center text-body shadow-sm">
                Loading UAE Tax Savings Calculator...
              </div>
            }
          >
            <TaxCalculatorClient />
          </Suspense>
        </div>
      </section>

      {/* 03. WARM-WHITE EDITORIAL STRUCTURING BRIEF (Distinct from Fluted Dark Sections!) */}
      <section className="border-t border-border-soft bg-white py-20 lg:py-24">
        <div className="rma-container flex flex-col gap-10">
          <FormationReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="text-[11.5px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
                From Estimate to Execution
              </span>
              <h2 className="mt-2 text-balance text-[28px] font-semibold leading-[1.15] tracking-[-0.025em] text-plum sm:text-[36px]">
                Turn Your Projection Into a{" "}
                <span className="text-gold-dark">Compliant UAE Structure</span>
              </h2>
            </div>
            <Link
              href="/contact?intent=tax"
              className="group inline-flex min-h-[48px] items-center gap-2 rounded-full bg-plum px-6 py-3 text-[14px] font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-plum-rich"
            >
              <span>Book a Tax Structuring Call</span>
              <ArrowUpRight
                className="h-4 w-4 text-gold-soft transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </Link>
          </FormationReveal>

          <FormationStagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {STRUCTURING_PILLARS.map((item) => {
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
