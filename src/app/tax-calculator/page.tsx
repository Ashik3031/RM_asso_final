import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { TaxCalculatorClient } from "@/components/calculator/TaxCalculatorClient";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export const metadata = buildMetadata({
  title: "UAE Tax Savings Calculator 2026 | Compare Home Tax vs Dubai Residency — RichMan Associate",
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

export default function TaxCalculatorPage() {
  return (
    <>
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

      <section className="bg-gradient-dark-primary pt-28 pb-14 text-white sm:pt-32 sm:pb-16">
        <div className="rma-container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "UAE Tax Savings Calculator" }]}
            tone="dark"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            INTERACTIVE ADVISORY TOOL · 2026 TAX TABLES
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            UAE Tax Savings &amp; Residency Calculator
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            Compare your current income, dividend, and corporate tax burden against UAE residency, evaluate statutory residency day-count rules, and model 5-year cumulative impact.
          </p>
        </div>
      </section>

      <section className="bg-surface py-12 sm:py-16">
        <div className="rma-container">
          <Suspense fallback={<div className="rounded-xl bg-white p-10 text-center">Loading calculator...</div>}>
            <TaxCalculatorClient />
          </Suspense>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
