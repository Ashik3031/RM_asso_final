import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { getServicesByPaths } from "@/data/services";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { FinalCtaSection } from "@/components/shared/FinalCtaSection";

export const metadata = buildMetadata({
  title: "Business Solutions in Dubai | Bank Account Opening, Trademark, Golden Visa & Tax Calculator",
  description:
    "Explore RichMan Associate's UAE corporate solutions: corporate bank account opening, trademark registration, 10-year Golden Visas, and interactive UAE Tax Savings Calculator.",
  path: "/business-solutions",
});

export default function BusinessSolutionsHubPage() {
  const solutions = getServicesByPaths([
    "/business-solutions/bank-account-opening",
    "/business-solutions/trademark-registration",
    "/business-solutions/golden-visa",
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Business Solutions", path: "/business-solutions" },
            ])
          ),
        }}
      />

      <section className="bg-gradient-dark-primary pt-28 pb-16 text-white sm:pt-32 sm:pb-20">
        <div className="rma-container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Business Solutions" }]}
            tone="dark"
          />
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">
            EXECUTIVE &amp; CORPORATE SOLUTIONS
          </p>
          <h1 className="mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Banking, Residency &amp; Brand Protection
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-lavender sm:text-lg">
            Essential post-incorporation services supporting founders, investors, and regional headquarters across the United Arab Emirates.
          </p>
        </div>
      </section>

      <section className="bg-surface py-16 sm:py-20">
        <div className="rma-container">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {solutions.map((sol) => (
              <Link
                key={sol.path}
                href={sol.path}
                className="group flex flex-col justify-between rounded-lg border border-soft-grey bg-white p-8 transition-all hover:border-cobalt hover:shadow-md"
              >
                <div>
                  <p className="text-[0.6875rem] font-bold uppercase tracking-wider text-cobalt">
                    {sol.eyebrow}
                  </p>
                  <h2 className="mt-2 font-heading text-2xl font-bold text-navy group-hover:text-cobalt">
                    {sol.title}
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-body">
                    {sol.subtitle}
                  </p>
                </div>
                <div className="mt-6 flex items-center gap-1.5 border-t border-soft-grey pt-4 text-sm font-semibold text-cobalt">
                  <span>Explore {sol.title}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            ))}

            <Link
              href="/tax-calculator"
              className="bg-gradient-purple-secondary group flex flex-col justify-between rounded-lg border border-gold/25 p-8 text-white transition-shadow hover:shadow-xl"
            >
              <div>
                <div className="flex items-center gap-2 text-gold">
                  <Calculator className="h-5 w-5" aria-hidden="true" />
                  <span className="text-[0.6875rem] font-bold uppercase tracking-wider">
                    INTERACTIVE ADVISORY TOOL
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-2xl font-bold text-white">
                  UAE Tax Savings Calculator
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-lavender">
                  Compare 2026 income and corporate taxes across 19+ countries against UAE residency, run a Statutory Residency Check, and model 5-year cumulative savings.
                </p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 border-t border-white/15 pt-4 text-sm font-semibold text-gold-soft">
                <span>Launch Interactive Calculator</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection />
    </>
  );
}
